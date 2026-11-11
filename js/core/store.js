/* Repaso — persistence and profiles.
   Everything lives in this browser's localStorage: a small index of profiles, and one
   versioned JSON document of progress per profile. Nothing is sent to a server, so a
   profile exists only on the device where it was created (Settings can save and restore
   a backup file to move it). */
(function (RP) {
  'use strict';
  const LEGACY = 'repaso.v1';          // single-user data from before profiles existed
  const PKEY = 'repaso.profiles';
  const DATA = id => 'repaso.v1.' + id;
  const LOG_CAP = 4000, MISTAKE_CAP = 400;

  function fresh() {
    return {
      v: 1,
      created: Date.now(),
      xp: 0,
      settings: {
        theme: 'system',      // system | light | dark
        sound: true,
        tts: true,
        voice: '',
        rate: 1,
        strictAccents: false,
        vosotros: true,
        length: 'normal',     // short | normal | long
        motion: true
      },
      items: {},      // learnable id -> SRS record
      units: {},      // unit uid -> { level, lesson, legend, plays, best }
      chapters: {},   // chapter id -> { testBest, testPassed, reviews }
      mistakes: [],   // { lid, t, given, correct, prompt, fixed }
      log: [],        // every answer: { t, lid, ok, v, tier, ms }
      days: {},       // 'YYYY-MM-DD' -> daily totals
      streak: { cur: 0, best: 0, last: '' },
      ach: {},        // achievement id -> timestamp
      quests: null,   // { day, list }
      bests: {},      // personal bests
      counters: {},   // lifetime counters used by achievements
      writing: [],    // saved writing answers
      arcade: {},     // last scope picked per arcade mode
      map: {},        // South America map: per-country right / wrong counts
      mapScope: 'all',
      last: null      // last unit studied
    };
  }

  const mem = {};
  const ls = {
    get(k) { try { return window.localStorage.getItem(k); } catch (e) { return mem[k] || null; } },
    set(k, v) { try { window.localStorage.setItem(k, v); } catch (e) { mem[k] = v; } },
    del(k) { try { window.localStorage.removeItem(k); } catch (e) { delete mem[k]; } }
  };

  function merge(base, saved) {
    const out = base;
    Object.keys(saved || {}).forEach(function (k) {
      if (k === 'settings') out.settings = Object.assign({}, base.settings, saved.settings);
      else if (k === 'streak') out.streak = Object.assign({}, base.streak, saved.streak);
      else out[k] = saved[k];
    });
    return out;
  }
  const levelOf = function (xp) { let n = 1; while (60 * (n + 1) * n <= xp) n++; return n; };
  // The PIN only keeps other people who share this computer out of a profile. It is a
  // convenience lock, not real security: the data sits unencrypted in this browser.
  const pinHash = (salt, pin) => String(RP.util.hash(salt + ':' + pin + ':repaso'));

  let timer = null;
  const S = RP.store = {
    state: fresh(),
    profiles: { list: [], current: null },

    /* ---------- profiles ---------- */
    loadProfiles() {
      try { const p = JSON.parse(ls.get(PKEY) || 'null'); if (p && Array.isArray(p.list)) S.profiles = { list: p.list, current: p.current || null }; }
      catch (e) { S.profiles = { list: [], current: null }; }
      if (S.profiles.current && !S.profiles.list.some(p => p.id === S.profiles.current)) S.profiles.current = null;
    },
    saveProfiles() { ls.set(PKEY, JSON.stringify(S.profiles)); },
    profile() { return S.profiles.list.find(p => p.id === S.profiles.current) || null; },
    nameTaken(name, exceptId) {
      const k = name.trim().toLowerCase();
      return S.profiles.list.some(p => p.id !== exceptId && p.name.trim().toLowerCase() === k);
    },
    createProfile(name, pin) {
      const id = 'p' + Date.now().toString(36) + Math.floor(Math.random() * 1e6).toString(36);
      const salt = Math.random().toString(36).slice(2, 10);
      const p = { id, name: name.trim().slice(0, 24), pin: pin ? { s: salt, h: pinHash(salt, pin) } : null, created: Date.now(), xp: 0, level: 1, hue: S.profiles.list.length % 6 };
      // the very first profile adopts progress made before profiles existed
      const legacy = ls.get(LEGACY);
      if (legacy && !S.profiles.list.length) { ls.set(DATA(id), legacy); ls.del(LEGACY); }
      S.profiles.list.push(p);
      S.profiles.current = id;
      S.saveProfiles();
      S.load();
      S.save();
      return p;
    },
    checkPin(id, pin) {
      const p = S.profiles.list.find(x => x.id === id);
      return !!p && (!p.pin || p.pin.h === pinHash(p.pin.s, pin || ''));
    },
    signIn(id, pin) {
      if (!S.checkPin(id, pin)) return false;
      S.profiles.current = id;
      S.saveProfiles();
      S.load();
      return true;
    },
    signOut() {
      S.save();
      S.profiles.current = null;
      S.saveProfiles();
      S.state = fresh();
    },
    deleteProfile(id) {
      ls.del(DATA(id));
      S.profiles.list = S.profiles.list.filter(p => p.id !== id);
      if (S.profiles.current === id) { S.profiles.current = null; S.state = fresh(); }
      S.saveProfiles();
    },
    setPin(pin) {
      const p = S.profile();
      if (!p) return;
      const salt = Math.random().toString(36).slice(2, 10);
      p.pin = pin ? { s: salt, h: pinHash(salt, pin) } : null;
      S.saveProfiles();
    },

    /* ---------- progress document ---------- */
    load() {
      S.state = fresh();
      if (!S.profiles.current) return S.state;
      const raw = ls.get(DATA(S.profiles.current));
      if (raw) {
        try { S.state = merge(fresh(), JSON.parse(raw)); }
        catch (e) { S.state = fresh(); }
      }
      return S.state;
    },
    save() {
      if (timer) { clearTimeout(timer); timer = null; }
      const p = S.profile();
      if (!p) return;
      const st = S.state;
      if (st.log.length > LOG_CAP) st.log = st.log.slice(-LOG_CAP);
      if (st.mistakes.length > MISTAKE_CAP) {
        const open = st.mistakes.filter(m => !m.fixed);
        const done = st.mistakes.filter(m => m.fixed);
        st.mistakes = done.slice(-(Math.max(0, MISTAKE_CAP - open.length))).concat(open).slice(-MISTAKE_CAP);
      }
      ls.set(DATA(p.id), JSON.stringify(st));
      if (p.xp !== st.xp) { p.xp = st.xp; p.level = levelOf(st.xp); p.last = Date.now(); S.saveProfiles(); }
    },
    saveSoon() {
      if (timer) return;
      timer = setTimeout(S.save, 400);
    },
    reset() {
      const keep = S.state.settings;
      S.state = fresh();
      S.state.settings = keep;
      const p = S.profile();
      if (p) { p.xp = -1; }
      S.save();
    },
    exportText() { return JSON.stringify(S.state); },
    importText(text) {
      const data = JSON.parse(text);
      if (!data || typeof data !== 'object' || !data.items || !data.settings) throw new Error('Not a Repaso backup file');
      S.state = merge(fresh(), data);
      S.save();
    },
    unit(uid) {
      const u = S.state.units;
      if (!u[uid]) u[uid] = { level: 0, lesson: 0, legend: false, plays: 0 };
      return u[uid];
    },
    chapter(id) {
      const c = S.state.chapters;
      if (!c[id]) c[id] = { testBest: 0, testPassed: false, reviews: 0 };
      return c[id];
    },
    day(key) {
      key = key || RP.util.dayKey();
      const d = S.state.days;
      if (!d[key]) d[key] = { xp: 0, lessons: 0, ok: 0, total: 0, ms: 0, due: 0, fixed: 0, up: 0, ch: [] };
      return d[key];
    },
    count(name, n) {
      const c = S.state.counters;
      c[name] = (c[name] || 0) + (n == null ? 1 : n);
      return c[name];
    },
    best(name, value, lowerIsBetter) {
      const b = S.state.bests;
      const had = b[name];
      const better = had == null || (lowerIsBetter ? value < had : value > had);
      if (better) b[name] = value;
      return better && had != null ? 'beat' : better ? 'first' : '';
    }
  };

  if (typeof window !== 'undefined' && window.addEventListener) {
    window.addEventListener('pagehide', function () { S.save(); });
    document.addEventListener && document.addEventListener('visibilitychange', function () {
      if (document.visibilityState === 'hidden') S.save();
    });
  }
})(window.RP);
