/* Repaso — class control panel (admin.html).
   Signs in with a normal Repaso account, asks the database for every account's progress
   (supabase/admin.sql only answers for accounts on the admins list), and works out each
   student's numbers with the same progress rules the app itself uses. Read-only. */
(function (RP) {
  'use strict';
  const U = RP.util, h = U.h, C = RP.content, P = RP.progress, G = RP.game, S = RP.store;
  const cfg = window.REPASO_CLOUD || {};
  const APP_KEY = 'repaso.cloud', OWN_KEY = 'repaso.admin';
  const root = document.getElementById('admin');
  const DASH = cfg.url ? 'https://supabase.com/dashboard/project/' + new URL(cfg.url).hostname.split('.')[0] : '';

  let session = null, where = null;           // where: 'app' (shared with the app) | 'own' (this tab only)
  let students = [], sortKey = 'active', sortDir = -1, query = '', open = new Set(), loadedAt = 0;

  /* ---------- theme ---------- */
  const dark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)');
  const setTheme = () => document.documentElement.setAttribute('data-theme', dark && dark.matches ? 'dark' : 'light');
  setTheme();
  if (dark && dark.addEventListener) dark.addEventListener('change', setTheme);

  /* ---------- storage ---------- */
  const get = (s, k) => { try { return JSON.parse(s.getItem(k) || 'null'); } catch (e) { return null; } };
  const put = (s, k, v) => { try { if (v) s.setItem(k, JSON.stringify(v)); else s.removeItem(k); } catch (e) { /* storage blocked */ } };
  function loadSession() {
    const own = get(window.sessionStorage, OWN_KEY);
    if (own && own.refresh) { session = own; where = 'own'; return; }
    const app = get(window.localStorage, APP_KEY);
    if (app && app.refresh) { session = app; where = 'app'; }
  }
  function saveSession() {
    if (where === 'app') put(window.localStorage, APP_KEY, session);   // keep the app's copy current: refresh tokens rotate
    else put(window.sessionStorage, OWN_KEY, session);
  }

  /* ---------- HTTP ---------- */
  async function api(path, o) {
    o = o || {};
    let res, json = null;
    try {
      res = await fetch(cfg.url.replace(/\/+$/, '') + path, {
        method: o.method || 'GET',
        headers: { apikey: cfg.key, 'Content-Type': 'application/json', Authorization: 'Bearer ' + (o.token || cfg.key) },
        body: o.body ? JSON.stringify(o.body) : undefined
      });
    } catch (e) { throw new Error('Cannot reach the server. Check your internet connection and try again.'); }
    try { json = await res.json(); } catch (e) { /* empty body */ }
    if (!res.ok) {
      const code = json && (json.error_code || json.code || json.error);
      const err = new Error(message(code, json, res.status));
      err.status = res.status; err.code = code;
      throw err;
    }
    return json;
  }
  function message(code, json, status) {
    const text = json && (json.message || json.msg || json.error_description || '');
    if (code === 'invalid_credentials') return 'That email and password do not match.';
    if (code === 'email_not_confirmed') return 'Confirm this account\'s email first, then sign in.';
    if (code === '42501' || /not_admin/.test(text)) return 'not_admin';
    if (code === 'PGRST202' || /admin_overview/.test(text)) return 'not_installed';
    return text ? String(text) : 'Something went wrong (' + status + '). Try again.';
  }
  function keep(r) {
    session = { access: r.access_token, refresh: r.refresh_token, exp: Date.now() + (r.expires_in || 3600) * 1000, uid: r.user.id, email: (r.user.email || '').toLowerCase() };
    saveSession();
  }
  async function token() {
    if (session.exp - Date.now() > 60000) return session.access;
    keep(await api('/auth/v1/token?grant_type=refresh_token', { method: 'POST', body: { refresh_token: session.refresh } }));
    return session.access;
  }

  /* ---------- one student's numbers ---------- */
  const today = U.dayKey();
  function summarize(row) {
    const out = {
      id: row.user_id, email: row.email || '(no email)', joined: Date.parse(row.created_at) || 0,
      signedIn: row.last_sign_in_at ? Date.parse(row.last_sign_in_at) : 0, synced: row.updated_at ? Date.parse(row.updated_at) : 0,
      has: !!(row.data && row.data.items), lastDay: '', streak: 0, xp: 0, level: 1, week: 0, weekXp: 0, total: 0, ok: 0, minutes: 0,
      progress: 0, learned: 0, mastered: 0, words: 0, finalBest: null, chapters: [], days: [], mistakes: 0, ach: 0, mapBest: null, writing: []
    };
    if (!out.has) return out;
    S.state = S.normalize(JSON.parse(JSON.stringify(row.data)));   // a throwaway copy: the progress rules read RP.store.state
    const st = S.state;
    const keys = Object.keys(st.days).sort();
    const weekFrom = U.shiftDay(today, -6);
    keys.forEach(function (k) {
      const d = st.days[k];
      out.total += d.total || 0; out.ok += d.ok || 0; out.minutes += (d.ms || 0) / 60000;
      if (k >= weekFrom) { out.week += d.total || 0; out.weekXp += d.xp || 0; }
      if ((d.total || 0) > 0 || (d.xp || 0) > 0) out.lastDay = k;
    });
    for (let i = 13; i >= 0; i--) { const k = U.shiftDay(today, -i); out.days.push({ k, n: (st.days[k] && st.days[k].total) || 0 }); }
    out.streak = G.streak();
    out.xp = st.xp; out.level = G.level().n;
    out.chapters = C.chapters.map(function (ch) {
      const s = P.chapterStats(ch);
      return { ch, s, units: ch.units.filter(u => !u.special).map(u => ({ u, s: P.unitStats(u) })) };
    });
    out.progress = out.chapters.length ? U.sum(out.chapters.map(c => c.s.pct)) / out.chapters.length : 0;
    const t = P.totals();
    out.learned = t.learned; out.mastered = t.mastered; out.words = t.words;
    out.finalBest = st.bests.final != null ? st.bests.final : null;
    const maps = Object.keys(st.bests).filter(k => k.indexOf('map:test') === 0).map(k => st.bests[k]);
    out.mapBest = maps.length ? Math.max.apply(null, maps) : null;
    out.mistakes = P.openMistakes().length;
    out.ach = Object.keys(st.ach || {}).length;
    out.writing = (st.writing || []).slice(-3).reverse().map(w => ({ t: w.t, text: w.text, score: w.score, L: C.byId[w.lid] }));
    return out;
  }

  /* ---------- formatting ---------- */
  const pct = x => Math.round(x * 100) + '%';
  function ago(key) {
    if (!key) return 'Never';
    const n = U.dayDiff(key, today);
    return n <= 0 ? 'Today' : n === 1 ? 'Yesterday' : n < 7 ? n + ' days ago' : n < 60 ? Math.round(n / 7) + ' wk ago' : Math.round(n / 30) + ' mo ago';
  }
  const date = t => t ? new Date(t).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }) : 'Never';
  const when = t => t ? new Date(t).toLocaleString('en-US', { month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit' }) : 'Never';
  const meter = (x, mod) => h('div.meter.meter--thin' + (mod ? '.' + mod : ''), { role: 'img', 'aria-label': pct(x) }, h('div.meter__fill', { style: { width: Math.round(x * 100) + '%' } }));
  const name = s => s.email.split('@')[0];

  /* ---------- screens ---------- */
  function brand(sub) {
    return h('div.adm__brand', h('span.adm__mark', { 'aria-hidden': 'true' }, 'ñ'), h('div', h('div.adm__name', 'Repaso'), h('div.eyebrow', sub)));
  }

  function signInScreen(note) {
    U.clear(root);
    const email = h('input.field', { type: 'email', autocomplete: 'username', autocapitalize: 'off', spellcheck: 'false', 'aria-label': 'Email', placeholder: 'you@example.com' });
    const pw = h('input.field', { type: 'password', autocomplete: 'current-password', 'aria-label': 'Password', placeholder: 'Password' });
    const msg = h('p.signin__err', { role: 'alert', hidden: true });
    const btn = h('button.btn.btn--primary.btn--block', { type: 'submit' }, 'Sign in');
    async function submit(e) {
      e.preventDefault();
      if (!email.value.trim() || !pw.value) { msg.hidden = false; msg.textContent = 'Type your email and password.'; return; }
      btn.disabled = true; btn.textContent = 'Signing in…'; msg.hidden = true;
      try {
        where = 'own';
        keep(await api('/auth/v1/token?grant_type=password', { method: 'POST', body: { email: email.value.trim(), password: pw.value } }));
        load();
      } catch (err) {
        msg.hidden = false; msg.textContent = err.message;
        btn.disabled = false; btn.textContent = 'Sign in';
      }
    }
    root.appendChild(h('main.signin', h('div.signin__card',
      brand('Class progress'),
      h('p.muted', note || 'Sign in with your Repaso account to see every student\'s progress. Only accounts on the admins list can open this page.'),
      h('form.signin__form', { onsubmit: submit, novalidate: true },
        h('label.signin__label', h('span', 'Email'), email), h('label.signin__label', h('span', 'Password'), pw), msg, btn),
      h('a.textlink', { href: './' }, 'Back to Repaso'))));
    email.focus();
  }

  function notice(title, body, actions) {
    U.clear(root);
    root.appendChild(h('main.signin', h('div.signin__card', brand('Class progress'), h('h1', title), body, h('div.btnrow', actions))));
  }
  const signOutBtn = () => h('button.btn.btn--sm', { type: 'button', onclick: signOut }, where === 'app' ? 'Use a different account' : 'Sign out');
  function signOut() {
    if (where === 'own') put(window.sessionStorage, OWN_KEY, null);
    session = null; where = null; students = []; open.clear();
    signInScreen();
  }

  async function load() {
    U.clear(root);
    root.appendChild(h('main.adm__loading', h('div.adm__spin', h('i')), h('p.muted', 'Loading every account…')));
    let rows;
    try { rows = await api('/rest/v1/rpc/admin_overview', { method: 'POST', token: await token(), body: {} }); }
    catch (err) {
      if (err.message === 'not_admin') {
        return notice('This account is not an admin', h('p.muted', 'Signed in as ' + session.email + '. To let it in, run this in the Supabase SQL editor with that email:',
          h('code.adm__code', 'insert into public.admins (user_id) select id from auth.users where email = \'' + session.email + '\';')),
          [h('button.btn.btn--sm.btn--primary', { type: 'button', onclick: load }, 'Try again'), signOutBtn()]);
      }
      if (err.message === 'not_installed') {
        return notice('One setup step left', h('p.muted', 'The database does not have the control panel function yet. Open supabase/admin.sql from the project, paste it into the Supabase SQL editor and press Run.'),
          [h('button.btn.btn--sm.btn--primary', { type: 'button', onclick: load }, 'Try again'), signOutBtn()]);
      }
      if (err.status === 400 || err.status === 401 || err.status === 403) {
        if (where === 'own') put(window.sessionStorage, OWN_KEY, null);
        session = null; where = null;
        return signInScreen('Your sign-in ran out. Sign in again to continue.');
      }
      return notice('Could not load the class', h('p.muted', err.message), [h('button.btn.btn--sm.btn--primary', { type: 'button', onclick: load }, 'Try again'), signOutBtn()]);
    }
    students = (rows || []).map(summarize);
    loadedAt = Date.now();
    render();
  }

  /* ---------- the panel ---------- */
  const COLS = [
    { key: 'name', label: 'Student', get: s => name(s).toLowerCase(), asc: true },
    { key: 'active', label: 'Last studied', get: s => s.lastDay || '' },
    { key: 'streak', label: 'Streak', get: s => s.streak },
    { key: 'xp', label: 'Level', get: s => s.xp },
    { key: 'week', label: 'This week', get: s => s.week },
    { key: 'total', label: 'All time', get: s => s.total },
    { key: 'progress', label: 'Course', get: s => s.progress },
    { key: 'learned', label: 'Words', get: s => s.learned },
    { key: 'final', label: 'Final exam', get: s => s.finalBest == null ? -1 : s.finalBest }
  ];

  function sorted() {
    const col = COLS.find(c => c.key === sortKey) || COLS[1];
    const q = query.trim().toLowerCase();
    return students.filter(s => !q || s.email.toLowerCase().indexOf(q) >= 0).sort(function (a, b) {
      const x = col.get(a), y = col.get(b);
      return (x < y ? -1 : x > y ? 1 : 0) * sortDir || a.email.localeCompare(b.email);
    });
  }

  function render() {
    const keepFocus = document.activeElement && document.activeElement.id;
    U.clear(root);
    const active7 = students.filter(s => s.lastDay && U.dayDiff(s.lastDay, today) < 7).length;
    const started = students.filter(s => s.has);
    const avg = started.length ? U.sum(started.map(s => s.progress)) / started.length : 0;

    const search = h('input.field.adm__search', { id: 'adm-search', type: 'search', placeholder: 'Search by email', 'aria-label': 'Search by email', value: query,
      oninput: function () { query = this.value; renderTable(); } });
    const tableWrap = h('div.adm__tablewrap');

    root.appendChild(h('div.adm',
      h('header.adm__top',
        brand('Class progress'),
        h('div.adm__who',
          h('span.muted', 'Signed in as ' + session.email),
          h('button.btn.btn--sm', { type: 'button', onclick: load }, 'Refresh'),
          h('button.btn.btn--sm', { type: 'button', onclick: csv }, 'Download CSV'),
          signOutBtn())),
      h('section.adm__stats',
        stat('Accounts', U.fmt(students.length), U.fmt(students.length - started.length) + ' not started yet'),
        stat('Studied this week', U.fmt(active7), 'of ' + U.plural(students.length, 'account')),
        stat('Questions this week', U.fmt(U.sum(students.map(s => s.week))), U.fmt(U.sum(students.map(s => s.total))) + ' all time'),
        stat('Average course progress', pct(avg), 'among students who have started')),
      h('div.adm__bar', search,
        h('span.muted.adm__stamp', 'Updated ' + new Date(loadedAt).toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' })),
        DASH ? h('a.textlink', { href: DASH + '/auth/users', target: '_blank', rel: 'noopener' }, 'Manage logins in Supabase') : null),
      tableWrap));

    function renderTable() {
      U.clear(tableWrap);
      const list = sorted();
      if (!students.length) { tableWrap.appendChild(h('p.adm__empty.muted', 'No accounts yet. Once students create accounts on the site they show up here.')); return; }
      if (!list.length) { tableWrap.appendChild(h('p.adm__empty.muted', 'No email matches "' + query + '".')); return; }
      const head = h('tr', COLS.map(c => h('th', { scope: 'col', 'aria-sort': c.key === sortKey ? (sortDir > 0 ? 'ascending' : 'descending') : null },
        h('button.adm__sort' + (c.key === sortKey ? '.is-on' : ''), { type: 'button', onclick: function () {
          if (sortKey === c.key) sortDir = -sortDir; else { sortKey = c.key; sortDir = c.asc ? 1 : -1; }
          renderTable();
        } }, c.label, c.key === sortKey ? h('span.adm__arrow', { 'aria-hidden': 'true' }, sortDir > 0 ? ' ↑' : ' ↓') : null))));
      const body = h('tbody');
      list.forEach(function (s) {
        const isOpen = open.has(s.id);
        const toggle = function () { if (open.has(s.id)) open.delete(s.id); else open.add(s.id); renderTable(); };
        body.appendChild(h('tr.adm__row' + (isOpen ? '.is-open' : ''), { onclick: toggle },
          h('td', h('button.adm__who-btn', { type: 'button', 'aria-expanded': isOpen ? 'true' : 'false', onclick: function (e) { e.stopPropagation(); toggle(); } },
            h('span.adm__nm', name(s)), h('span.adm__em', s.email))),
          h('td', s.has ? ago(s.lastDay) : h('span.chip', 'Not started')),
          h('td', s.streak ? U.plural(s.streak, 'day') : h('span.muted', '0')),
          h('td', s.has ? h('span', 'Lv ' + s.level, h('span.muted', ' · ' + U.fmt(s.xp) + ' XP')) : h('span.muted', '-')),
          h('td', U.fmt(s.week)),
          h('td', U.fmt(s.total), s.total ? h('span.muted', ' · ' + U.pct(s.ok, s.total) + '% right') : null),
          h('td.adm__prog', meter(s.progress, 'meter--brand'), h('span', pct(s.progress))),
          h('td', s.has ? h('span', U.fmt(s.learned), h('span.muted', ' / ' + U.fmt(s.words))) : h('span.muted', '-')),
          h('td', s.finalBest == null ? h('span.muted', 'Not taken') : s.finalBest >= 80 ? h('span.chip.chip--good', s.finalBest + '%') : h('span.chip', s.finalBest + '%'))));
        if (isOpen) body.appendChild(h('tr.adm__detailrow', h('td', { colspan: String(COLS.length) }, detail(s))));
      });
      tableWrap.appendChild(h('table.adm__table', h('thead', head), body));
    }
    renderTable();
    if (keepFocus === 'adm-search') { search.focus(); search.setSelectionRange(search.value.length, search.value.length); }
  }

  function stat(label, value, sub) {
    return h('div.adm__stat', h('div.eyebrow', label), h('div.adm__statval', value), h('div.muted.adm__statsub', sub));
  }

  function detail(s) {
    const facts = h('dl.adm__facts',
      fact('Account made', date(s.joined)), fact('Last sign-in', when(s.signedIn)), fact('Last saved', when(s.synced)),
      fact('Time studying', s.minutes >= 1 ? U.plural(Math.round(s.minutes), 'minute') : 'Under a minute'),
      fact('Words mastered', s.has ? U.fmt(s.mastered) + ' of ' + U.fmt(s.words) : '-'),
      fact('Mistakes to fix', U.fmt(s.mistakes)), fact('Achievements', U.fmt(s.ach)),
      fact('Map test best', s.mapBest == null ? 'Not taken' : String(s.mapBest)));
    if (!s.has) return h('div.adm__detail', facts, h('p.muted', 'This account has not saved any progress yet.'));
    const max = Math.max(1, Math.max.apply(null, s.days.map(d => d.n)));
    const days = h('div.adm__days', { role: 'img', 'aria-label': 'Questions answered each day for the last two weeks' },
      s.days.map(d => h('div.adm__day', { title: d.k + ': ' + d.n + ' questions' }, h('i', { style: { height: Math.max(d.n ? 8 : 2, Math.round(60 * d.n / max)) + 'px' } }), h('span', d.k.slice(8)))));
    const chapters = h('div.adm__chs', s.chapters.map(c => h('div.adm__ch',
      h('div.adm__chhead', h('strong', c.ch.title), c.s.testPassed ? h('span.chip.chip--good', 'Test ' + c.s.testBest + '%') : c.s.testBest ? h('span.chip', 'Test ' + c.s.testBest + '%') : h('span.muted', 'No test yet')),
      h('div.adm__line', h('span.muted', 'Progress'), meter(c.s.pct, 'meter--brand'), h('span', pct(c.s.pct))),
      h('div.adm__line', h('span.muted', 'Memory'), meter(c.s.strength, 'meter--ok'), h('span', pct(c.s.strength))),
      h('ul.adm__units', c.units.map(x => h('li', { title: x.u.en || '' }, h('span', x.u.title),
        h('span.adm__lv' + (x.s.level >= 5 ? '.is-done' : x.s.level || x.s.lesson ? '.is-going' : ''), x.s.level >= 5 ? 'Done' : 'Lv ' + x.s.level + '/5')))))));
    const writing = s.writing.length ? h('div.adm__writing', h('h3', 'Latest writing'), s.writing.map(w => h('blockquote.adm__w',
      h('div.adm__wmeta', h('span.muted', (w.L ? w.L.unit.title + ' · ' : '') + when(w.t)), w.score != null ? h('span.chip', 'Score ' + w.score + '%') : null),
      h('p', w.text)))) : null;
    return h('div.adm__detail', facts, h('div.adm__daysbox', h('h3', 'Last 14 days'), days), chapters, writing);
  }
  const fact = (k, v) => h('div', h('dt', k), h('dd', v));

  function csv() {
    const head = ['Email', 'Account made', 'Last studied', 'Streak (days)', 'Level', 'XP', 'Questions this week', 'Questions all time', 'Accuracy %', 'Minutes studied',
      'Course progress %', 'Words learned', 'Words mastered', 'Final exam best %', 'Mistakes to fix'].concat(C.chapters.map(c => c.title + ' progress %'), C.chapters.map(c => c.title + ' test %'));
    const lines = [head].concat(sorted().map(s => [s.email, U.dayKey(new Date(s.joined)), s.lastDay, s.streak, s.level, s.xp, s.week, s.total, s.total ? U.pct(s.ok, s.total) : '',
      Math.round(s.minutes), Math.round(s.progress * 100), s.learned, s.mastered, s.finalBest == null ? '' : s.finalBest, s.mistakes]
      .concat(C.chapters.map((c, i) => s.chapters[i] ? Math.round(s.chapters[i].s.pct * 100) : 0), C.chapters.map((c, i) => s.chapters[i] ? s.chapters[i].s.testBest || '' : ''))));
    const text = lines.map(r => r.map(v => /[",\n]/.test(String(v)) ? '"' + String(v).replace(/"/g, '""') + '"' : String(v)).join(',')).join('\n');
    const a = h('a', { href: URL.createObjectURL(new Blob([text], { type: 'text/csv' })), download: 'repaso-class-' + today + '.csv' });
    document.body.appendChild(a); a.click(); a.remove();
  }

  /* ---------- start ---------- */
  C.finalize();
  if (!cfg.url || !cfg.key) {
    notice('Accounts are not turned on', h('p.muted', 'This copy of Repaso has no Supabase project set in js/config.js, so there are no accounts to show.'), [h('a.btn.btn--sm', { href: './' }, 'Back to Repaso')]);
  } else {
    loadSession();
    if (session) load(); else signInScreen();
  }
})(window.RP);
