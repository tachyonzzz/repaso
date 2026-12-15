/* Repaso — boot, sign-in gate, navigation shell and hash router. */
(function (RP) {
  'use strict';
  const U = RP.util, h = U.h, UI = RP.ui;
  let unmount = null;
  const NAV = [
    ['learn', 'Learn', 'learn'], ['review', 'Review', 'loop'], ['challenges', 'Challenges', 'bolt'],
    ['final', 'Final', 'flag'], ['progress', 'Progress', 'chart'], ['settings', 'Settings', 'gear']
  ];
  const ALIAS = { unit: 'learn', '': 'learn' };
  const FOCUS = { play: 1, results: 1, arcade: 1, map: 1 };

  /* ---------- what's new: shown once on each device after an update ---------- */
  const NEWS = {
    id: '2026-12-final-max',
    title: 'New for the final',
    items: [
      ['medal', 'Max review', 'Every word and grammar point from all six chapters. Anything you miss keeps coming back until you get it right twice in a row, and your place saves so you can stop and pick it up later.'],
      ['clock', 'Last-minute cram sessions', 'Timed 10-minute, 30-minute, 1-hour, 2-hour and 5-hour sessions in the Final tab. Mistakes and weak spots come first, then every chapter.'],
      ['pin', 'Find the capital', 'A new map test: you get a capital city and tap its dot on the map.'],
      ['flag', 'Map of Central America', 'Guatemala to Panamá, with the same study, find and capital tests as South America.']
    ],
    signoff: 'Good luck studying for the final!'
  };
  const seen = k => { try { return window.localStorage.getItem(k); } catch (e) { return '1'; } };
  const mark = k => { try { window.localStorage.setItem(k, NEWS.id); } catch (e) { /* storage blocked */ } };
  let newsOpen = false;
  function showNews() {
    if (newsOpen || seen('repaso.news') === NEWS.id || !RP.store.profile() || document.body.classList.contains('is-focus') || document.querySelector('.modal-back')) return;
    newsOpen = true;
    const body = h('div.news-wrap', h('ul.news', NEWS.items.map(n => h('li', h('span.news__ic', UI.icon(n[0], 20)), h('div', h('b', n[1]), h('p', n[2]))))),
      NEWS.signoff ? h('p.news__signoff', NEWS.signoff) : null);
    UI.modal({ title: NEWS.title, body, actions: [{ label: 'Later', value: false }, { label: 'Open Final', kind: 'primary', value: true }],
      onclose: function (go) { newsOpen = false; mark('repaso.news'); if (go) RP.go('final'); } });
  }

  RP.go = function (name) {
    if (location.hash === '#/' + name) RP.render();
    else location.hash = '#/' + name;
  };

  RP.applyTheme = function () {
    const set = RP.store.state.settings;
    const dark = set.theme === 'dark' || (set.theme === 'system' && window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches);
    document.documentElement.setAttribute('data-theme', dark ? 'dark' : 'light');
    document.documentElement.classList.toggle('no-motion', !set.motion);
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', dark ? '#26221D' : '#F6F1E7');
  };

  RP.signOut = async function () {
    const S = RP.store, p = S.profile();
    RP.speech.stop();
    if (p && p.cloud) {
      S.save();
      const ok = await RP.cloud.flush();
      if (!ok && RP.cloud.dirty()) {
        const go = await UI.confirm('Your latest progress has not finished saving', 'This device is offline or the server did not answer. If you sign out now, progress since the last save stays on this device and is added to your account the next time you sign in here. Sign out anyway?', 'Sign out anyway', 'bad');
        if (!go) return;
      }
      S.signOut();
      RP.cloud.forget();
      if (ok) S.dropLocal(p.id);   // saved in the account: leave nothing behind on a shared computer
    } else S.signOut();
    RP.applyTheme();
    RP.render();
  };

  function shell(active) {
    const due = RP.progress.dueList().length;
    const lvl = RP.game.level();
    const streak = RP.game.streak();
    const who = RP.store.profile();
    const view = h('main.main', { id: 'view' });
    const side = h('nav.side', { 'aria-label': 'Main' },
      h('a.brand', { href: '#/learn', 'aria-label': 'Repaso home' }, h('span.brand__mark', 'ñ'), h('span', 'Repaso')),
      NAV.map(function (n) {
        return h('a.nav__item' + (n[0] === active ? '.is-on' : ''), { href: '#/' + n[0], 'aria-current': n[0] === active ? 'page' : null },
          UI.icon(n[2], 22), h('span', n[1]), n[0] === 'review' && due ? h('span.nav__count', { title: due + ' due' }, due > 99 ? '99+' : String(due)) : null,
          n[0] === 'final' && active !== 'final' && seen('repaso.news.final') !== NEWS.id ? h('span.nav__new', 'New') : null);
      }),
      h('div.side__foot',
        who ? h('div.side__who', RP.avatar(who), h('b', who.name), h('button.textlink', { type: 'button', onclick: RP.signOut, title: 'Sign out or switch profile' }, who.cloud ? 'Sign out' : 'Switch')) : null,
        who && who.cloud ? h('p.syncstate', { id: 'syncstate', 'data-state': RP.cloud.status }, RP.cloud.label()) : null,
        h('div.side__foot-row', h('b', 'Level ' + lvl.n), h('span', U.fmt(RP.store.state.xp) + ' XP')),
        UI.meter(lvl.pct, 'meter--brand'),
        h('div.side__foot-row', h('span', 'Streak'), h('b', U.plural(streak, 'day')))));
    return { el: h('div.app', side, view), view };
  }

  RP.render = function () {
    const parts = location.hash.replace(/^#\/?/, '').split('/');
    const name = parts[0] || 'learn';
    const arg = decodeURIComponent(parts.slice(1).join('/'));
    if (unmount) { try { unmount(); } catch (e) { console.error(e); } unmount = null; }
    const app = document.getElementById('app');
    U.clear(app);
    const signedIn = !!RP.store.profile();
    const focus = !signedIn || !!FOCUS[name];
    document.body.classList.toggle('is-focus', focus);
    try {
      if (!signedIn) unmount = RP.signin(app) || null;
      else if (focus) {
        const fn = name === 'play' ? RP.play.mount : name === 'results' ? RP.play.results : name === 'map' ? RP.mapScreen : RP.arcade.mount;
        unmount = fn(app, arg) || null;
      } else {
        const screen = RP.screens[name] ? name : 'learn';
        const s = shell(ALIAS[screen] || screen);
        app.appendChild(s.el);
        unmount = RP.screens[screen](s.view, arg) || null;
        if (screen === 'final') mark('repaso.news.final');
        setTimeout(showNews, 600);
      }
    } catch (e) {
      console.error(e);
      U.clear(app);
      app.appendChild(h('div.page', { style: { padding: '48px 16px' } }, h('h1', 'Something went wrong on this screen'),
        h('p.muted', 'Your progress is safe. ' + (e && e.message ? '(' + e.message + ')' : '')), h('div.btnrow', UI.link('Back to Learn', '#/learn', { kind: 'primary' }))));
    }
    window.scrollTo(0, 0);
    if (signedIn) UI.flushPending();
  };

  // fade out the loading screen once fonts are in (never longer than 2.5 s, never a jarring flash)
  function hideSplash() {
    const splash = document.getElementById('splash');
    if (!splash) return;
    const fonts = document.fonts && document.fonts.ready ? document.fonts.ready : Promise.resolve();
    Promise.race([fonts, new Promise(r => setTimeout(r, 2500))]).then(function () {
      const wait = Math.max(0, 700 - (window.performance ? performance.now() : 0));
      setTimeout(function () { splash.classList.add('is-out'); setTimeout(() => splash.remove(), 350); }, wait);
    });
  }

  function boot() {
    hideSplash();
    RP.store.loadProfiles();
    RP.cloud.boot();
    const cur = RP.store.profile();
    if (cur && cur.cloud && (!RP.cloud.session || RP.cloud.session.uid !== cur.cloud.uid)) { RP.store.profiles.current = null; RP.store.saveProfiles(); }   // signed out elsewhere: ask again
    RP.store.load();
    RP.content.finalize();
    RP.speech.init();
    RP.applyTheme();
    if (window.matchMedia) {
      const mq = window.matchMedia('(prefers-color-scheme: dark)');
      const onChange = () => RP.applyTheme();
      if (mq.addEventListener) mq.addEventListener('change', onChange); else if (mq.addListener) mq.addListener(onChange);
    }
    window.addEventListener('hashchange', RP.render);
    if (RP.store.profile()) { RP.game.checkAchievements(); RP.game.pending.ach.length = 0; } // nothing to announce on load
    RP.render();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();
})(window.RP);
