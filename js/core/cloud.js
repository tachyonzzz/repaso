/* Repaso — cloud accounts. Talks to a Supabase project over plain fetch (no SDK):
   email + password sign-up and sign-in, and one progress document per account.
   Progress is always saved on the device first; this layer copies it to the account
   a few seconds after every change and merges it back in when someone signs in. */
(function (RP) {
  'use strict';
  const KEY = 'repaso.cloud', DIRTY = 'repaso.cloud.dirty';
  const cfg = () => window.REPASO_CLOUD || {};
  const store = {
    get(k) { try { return window.localStorage.getItem(k); } catch (e) { return null; } },
    set(k, v) { try { window.localStorage.setItem(k, v); } catch (e) { /* storage blocked */ } },
    del(k) { try { window.localStorage.removeItem(k); } catch (e) { /* storage blocked */ } }
  };
  let timer = null, flushing = null, retry = null;

  const C = RP.cloud = {
    session: null,
    status: 'idle',   // idle | saving | saved | offline | expired
    configured() { return !!(cfg().url && cfg().key); },
    loadSession() { try { C.session = JSON.parse(store.get(KEY) || 'null'); } catch (e) { C.session = null; } return C.session; },
    dirty() { return store.get(DIRTY) === '1'; },
    label() {
      return ({ saving: 'Saving to your account…', saved: 'Saved to your account', offline: 'Offline: will save when you are back online',
        expired: 'Session expired: sign out and back in to keep saving', idle: C.dirty() ? 'Waiting to save' : 'Saved to your account' })[C.status];
    },
    setStatus(s) {
      C.status = s;
      const el = document.getElementById('syncstate');
      if (el) { el.textContent = C.label(); el.setAttribute('data-state', s); }
    }
  };

  /* ---------- HTTP ---------- */
  async function api(path, o) {
    o = o || {};
    const headers = { apikey: cfg().key, 'Content-Type': 'application/json', Authorization: 'Bearer ' + (o.token || cfg().key) };
    Object.assign(headers, o.headers || {});
    let res;
    try {
      res = await fetch(cfg().url.replace(/\/+$/, '') + path, { method: o.method || 'GET', headers, body: o.body ? JSON.stringify(o.body) : undefined, keepalive: !!o.keepalive });
    } catch (e) { const err = new Error('Cannot reach the server. Check your internet connection and try again.'); err.offline = true; throw err; }
    let json = null;
    try { json = await res.json(); } catch (e) { /* empty body */ }
    if (!res.ok) {
      const code = json && (json.error_code || json.code || json.error);
      const err = new Error(friendly(code, json, res.status));
      err.status = res.status; err.code = code;
      throw err;
    }
    return json;
  }
  function friendly(code, json, status) {
    const map = {
      invalid_credentials: 'That email and password do not match.',
      email_not_confirmed: 'Confirm your email first: open the message we sent, then sign in.',
      user_already_exists: 'There is already an account with that email. Use Sign in instead.',
      weak_password: 'Choose a stronger password: at least 8 characters.',
      over_request_rate_limit: 'Too many tries. Wait a minute and try again.',
      over_email_send_rate_limit: 'Too many emails sent. Wait a few minutes and try again.',
      email_address_invalid: 'That email address does not look right.',
      validation_failed: 'That email address does not look right.',
      signup_disabled: 'New accounts are turned off for this site.'
    };
    if (map[code]) return map[code];
    const text = json && (json.msg || json.error_description || json.message);
    return text ? String(text) : 'Something went wrong (' + status + '). Try again.';
  }

  /* ---------- sessions ---------- */
  function keep(r) {
    C.session = { access: r.access_token, refresh: r.refresh_token, exp: Date.now() + (r.expires_in || 3600) * 1000, uid: r.user.id, email: (r.user.email || '').toLowerCase() };
    store.set(KEY, JSON.stringify(C.session));
    return C.session;
  }
  C.signUp = async function (email, password) {
    const r = await api('/auth/v1/signup', { method: 'POST', body: { email: email.trim(), password } });
    if (r && r.access_token) { keep(r); return { needsConfirm: false }; }
    return { needsConfirm: true };
  };
  C.signIn = async function (email, password) {
    keep(await api('/auth/v1/token?grant_type=password', { method: 'POST', body: { email: email.trim(), password } }));
  };
  C.forget = function () { C.session = null; store.del(KEY); store.del(DIRTY); C.status = 'idle'; };
  async function token() {
    const s = C.session;
    if (!s) throw new Error('Not signed in');
    if (s.exp - Date.now() > 60000) return s.access;
    try { keep(await api('/auth/v1/token?grant_type=refresh_token', { method: 'POST', body: { refresh_token: s.refresh } })); }
    catch (e) {
      if (e.status === 400 || e.status === 401 || e.status === 403) { C.setStatus('expired'); }
      throw e;
    }
    return C.session.access;
  }

  /* ---------- progress document ---------- */
  C.pull = async function () {
    const rows = await api('/rest/v1/progress?select=data&user_id=eq.' + encodeURIComponent(C.session.uid), { token: await token() });
    return rows && rows[0] ? rows[0].data : null;
  };
  C.push = async function (data, keepalive) {
    await api('/rest/v1/progress?on_conflict=user_id', { method: 'POST', token: await token(), keepalive,
      headers: { Prefer: 'resolution=merge-duplicates,return=minimal' }, body: { user_id: C.session.uid, data, updated_at: new Date().toISOString() } });
  };
  C.pushSoon = function () {
    if (!C.session) return;
    store.set(DIRTY, '1');
    if (C.status !== 'expired') C.setStatus('saving');
    if (timer) return;
    timer = setTimeout(function () { timer = null; C.flush(); }, 4000);
  };
  // Send the latest progress now. Resolves true when the account is up to date.
  C.flush = function () {
    if (timer) { clearTimeout(timer); timer = null; }
    if (!C.session) return Promise.resolve(true);
    if (flushing) return flushing.then(() => (C.dirty() ? C.flush() : true));
    if (!C.dirty()) { if (C.status === 'saving') C.setStatus('saved'); return Promise.resolve(true); }
    C.setStatus('saving');
    flushing = (async function () {
      try {
        store.set(DIRTY, '');                       // anything changed while this runs sets it again
        await C.push(RP.store.cloudPayload());
        if (!C.dirty()) C.setStatus('saved');
        return true;
      } catch (e) {
        store.set(DIRTY, '1');
        if (C.status !== 'expired') C.setStatus('offline');
        scheduleRetry();
        return false;
      } finally { flushing = null; }
    })();
    return flushing;
  };
  function scheduleRetry() {
    if (retry) return;
    retry = setTimeout(function () { retry = null; if (C.session && C.dirty() && C.status !== 'expired') C.flush(); }, 30000);
  }

  // After signing in: bring the account's progress and this device's progress together.
  C.enter = async function () {
    const S = RP.store, s = C.session;
    S.useCloudProfile(s.uid, s.email);
    let remote = null, offline = false;
    try { remote = await C.pull(); } catch (e) { offline = true; }
    const local = S.state;
    const localEmpty = !local.savedAt && !Object.keys(local.items).length;
    if (remote && remote.items) S.state = localEmpty ? S.normalize(remote) : S.mergeStates(local, remote);
    S.save();
    if (!offline) { store.set(DIRTY, '1'); await C.flush(); }
    else { store.set(DIRTY, '1'); C.setStatus('offline'); scheduleRetry(); }
    return !offline;
  };

  C.boot = function () {
    C.loadSession();
    if (C.session && C.dirty()) C.flush();
    window.addEventListener('online', function () { if (C.session && C.dirty()) C.flush(); });
    window.addEventListener('pagehide', function () {
      // best effort: large documents may not fit in a background request, the retry on next open covers that
      if (C.session && C.dirty() && C.session.exp - Date.now() > 5000) { try { C.push(RP.store.cloudPayload(), true).then(() => store.set(DIRTY, '')).catch(() => {}); } catch (e) { /* ignore */ } }
    });
  };
})(window.RP);
