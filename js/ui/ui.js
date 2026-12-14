/* Repaso — shared interface pieces: icons, prompts, meters, toasts, dialogs, confetti. */
(function (RP) {
  'use strict';
  const U = RP.util, h = U.h;
  const UI = RP.ui = {};

  RP.motion = function () {
    if (!RP.store.state.settings.motion) return false;
    return !(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  };

  /* ---------- icons: hand-drawn solid glyphs on a 24px grid ---------- */
  const S = 'fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"';
  const ICONS = {
    learn: '<path d="M3 5.5A2.5 2.5 0 0 1 5.5 3H11v17H5.5A2.5 2.5 0 0 0 3 21.5v-16Z"/><path d="M13 3h5.5A2.5 2.5 0 0 1 21 5.5v16a2.5 2.5 0 0 0-2.5-1.5H13V3Z"/>',
    book: '<path d="M3 5.5A2.5 2.5 0 0 1 5.5 3H11v17H5.5A2.5 2.5 0 0 0 3 21.5v-16Z"/><path d="M13 3h5.5A2.5 2.5 0 0 1 21 5.5v16a2.5 2.5 0 0 0-2.5-1.5H13V3Z"/>',
    cards: '<rect x="3" y="7" width="13" height="14" rx="2.5"/><path d="M8 3h10.5A2.5 2.5 0 0 1 21 5.5V17h-3V7.5A2.5 2.5 0 0 0 15.5 5H8V3Z"/>',
    bolt: '<path d="M13.5 2 4 13.5h6L8.5 22 20 9.5h-6.5L13.5 2Z"/>',
    chart: '<rect x="3" y="12" width="4.5" height="9" rx="1.5"/><rect x="9.75" y="3" width="4.5" height="18" rx="1.5"/><rect x="16.5" y="8" width="4.5" height="13" rx="1.5"/>',
    gear: '<path fill-rule="evenodd" d="M10.2 2h3.6l.6 2.6 1.6.9 2.5-.8 1.8 3.1-1.9 1.8v1.8l1.9 1.8-1.8 3.1-2.5-.8-1.6.9-.6 2.6h-3.6l-.6-2.6-1.6-.9-2.5.8-1.8-3.1 1.9-1.8v-1.8L3.7 7.8l1.8-3.1 2.5.8 1.6-.9.6-2.6ZM12 8.5a3.5 3.5 0 1 0 0 7 3.5 3.5 0 0 0 0-7Z"/>',
    flame: '<path d="M12.5 2c.6 3.6 5.5 5.4 5.5 11a6 6 0 0 1-12 0c0-2 .8-3.6 2-4.8.2 1.4.8 2.3 1.7 2.8C9.5 8 10.6 4.6 12.5 2Z"/>',
    star: '<path d="m12 2 3 6.3 6.9.9-5 4.8 1.2 6.9L12 17.6 5.9 20.9l1.2-6.9-5-4.8 6.9-.9L12 2Z"/>',
    check: '<path d="M4.5 12.5 9.5 17.5 19.5 6.5" ' + S + ' stroke-width="3.2"/>',
    x: '<path d="M6 6l12 12M18 6 6 18" ' + S + ' stroke-width="3"/>',
    speaker: '<path d="M3 9.5h3.5L12 5v14l-5.5-4.5H3v-5Z"/><path d="M15.5 8.5a5 5 0 0 1 0 7M18.2 6a8.5 8.5 0 0 1 0 12" ' + S + ' stroke-width="2.2"/>',
    lock: '<rect x="5" y="10" width="14" height="11" rx="2.5"/><path d="M8 10V7.5a4 4 0 0 1 8 0V10" ' + S + ' stroke-width="2.4"/>',
    clock: '<path fill-rule="evenodd" d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20Zm1 5v4.6l3 1.8-1 1.7-4-2.4V7h2Z"/>',
    crown: '<path d="M3 8.5 7.5 12 12 5l4.5 7L21 8.5 19 19H5L3 8.5Z"/>',
    medal: '<path d="M7.5 13.5 6 22l6-3.2 6 3.2-1.5-8.5H7.5Z"/><circle cx="12" cy="9" r="7"/>',
    pin: '<path fill-rule="evenodd" d="M12 2a7.5 7.5 0 0 0-7.5 7.5C4.5 15 12 22 12 22s7.5-7 7.5-12.5A7.5 7.5 0 0 0 12 2Zm0 4.5a3 3 0 1 0 0 6 3 3 0 0 0 0-6Z"/>',
    bell: '<path d="M12 2a6 6 0 0 0-6 6v4.5L4 16v1.5h16V16l-2-3.5V8a6 6 0 0 0-6-6Z"/><path d="M9.5 19.5a2.5 2.5 0 0 0 5 0h-5Z"/>',
    target: '<path fill-rule="evenodd" d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20Zm0 4a6 6 0 1 1 0 12 6 6 0 0 1 0-12Zm0 3.5a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5Z"/>',
    left: '<path d="M11 5 4 12l7 7M4 12h16" ' + S + ' stroke-width="2.8"/>',
    right: '<path d="M13 5l7 7-7 7M20 12H4" ' + S + ' stroke-width="2.8"/>',
    chevron: '<path d="M9 5l7 7-7 7" ' + S + ' stroke-width="3"/>',
    pencil: '<path d="m4 20 1-4.5L16.5 4a2.1 2.1 0 0 1 3 0l.5.5a2.1 2.1 0 0 1 0 3L8.5 19 4 20Z"/>',
    flag: '<path d="M5 2h2.2v20H5zM8.5 3H20l-3 4.5 3 4.5H8.5V3Z"/>',
    loop: '<path d="M12 4a8 8 0 0 1 7.5 5.2L22 9l-1 5.5-5-2.5 2-.9A5.6 5.6 0 0 0 6.4 12H4a8 8 0 0 1 8-8Zm8 8a8 8 0 0 1-15.5 2.8L2 15l1-5.5 5 2.5-2 .9A5.6 5.6 0 0 0 17.6 12H20Z"/>',
    layers: '<path d="m12 2 10 5-10 5L2 7l10-5Z"/><path d="m4.2 11.1 7.8 3.9 7.8-3.9L22 12.2 12 17.2 2 12.2l2.2-1.1Z"/><path d="m4.2 16 7.8 3.9 7.8-3.9L22 17.1 12 22.1 2 17.1 4.2 16Z"/>',
    calendar: '<path fill-rule="evenodd" d="M7 2h2v2h6V2h2v2h1.5A2.5 2.5 0 0 1 21 6.5v12a2.5 2.5 0 0 1-2.5 2.5h-13A2.5 2.5 0 0 1 3 18.5v-12A2.5 2.5 0 0 1 5.5 4H7V2Zm-2 8v8.5c0 .3.2.5.5.5h13c.3 0 .5-.2.5-.5V10H5Z"/>',
    info: '<path fill-rule="evenodd" d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20Zm-1.2 5h2.4v2.4h-2.4V7Zm0 4h2.4v6h-2.4v-6Z"/>',
    slow: '<path d="M4 15a8 8 0 0 1 16 0v2H4v-2Z"/><rect x="2.5" y="17" width="19" height="3" rx="1.5"/><circle cx="18.5" cy="9" r="2.5"/>'
  };
  UI.icon = function (name, size) {
    const span = document.createElement('span');
    span.className = 'ico';
    span.setAttribute('aria-hidden', 'true');
    span.innerHTML = '<svg viewBox="0 0 24 24" width="' + (size || 20) + '" height="' + (size || 20) + '" fill="currentColor">' + (ICONS[name] || '') + '</svg>';
    return span;
  };

  /* ---------- buttons and small parts ---------- */
  UI.btn = function (label, opts) {
    opts = opts || {};
    const b = h('button.btn' + (opts.kind ? '.btn--' + opts.kind : '') + (opts.small ? '.btn--sm' : '') + (opts.block ? '.btn--block' : ''),
      { type: 'button', onclick: opts.onclick, disabled: opts.disabled, 'aria-label': opts.aria, title: opts.title },
      opts.icon ? UI.icon(opts.icon, opts.small ? 16 : 18) : null, label ? h('span', label) : null);
    return b;
  };
  UI.link = function (label, href, opts) {
    opts = opts || {};
    return h('a.btn' + (opts.kind ? '.btn--' + opts.kind : '') + (opts.small ? '.btn--sm' : '') + (opts.block ? '.btn--block' : ''),
      { href }, opts.icon ? UI.icon(opts.icon, opts.small ? 16 : 18) : null, h('span', label));
  };
  UI.meter = function (value, cls) {
    return h('div.meter' + (cls ? '.' + cls : ''), { role: 'progressbar', 'aria-valuenow': Math.round(value * 100), 'aria-valuemin': 0, 'aria-valuemax': 100 },
      h('div.meter__fill', { style: { width: Math.round(U.clamp(value, 0, 1) * 100) + '%' } }));
  };
  // five dots: how many levels of a unit are finished
  UI.pips = function (level, legend) {
    const wrap = h('div.pips', { 'aria-label': 'Level ' + level + ' of 5' });
    for (let i = 1; i <= 5; i++) wrap.appendChild(h('span.pip' + (i <= level ? '.is-on' : '') + (legend ? '.is-legend' : '')));
    return wrap;
  };
  // stacked bar of mastery tiers
  UI.tierBar = function (tiers) {
    const total = U.sum(tiers) || 1;
    const bar = h('div.tierbar', { title: tiers.map((n, i) => RP.srs.TIERS[i] + ': ' + n).join(' · ') });
    tiers.forEach(function (n, i) { if (n) bar.appendChild(h('span.tier-' + i, { style: { flexGrow: n / total } })); });
    return bar;
  };
  UI.tierLegend = function (tiers) {
    return h('ul.legend', tiers.map((n, i) => h('li', h('span.dot.tier-' + i), RP.srs.TIERS[i], h('b', String(n)))));
  };
  UI.ring = function (pct, label, size) {
    size = size || 56;
    const r = (size - 8) / 2, c = 2 * Math.PI * r;
    const el = h('div.ring', { style: { width: size + 'px', height: size + 'px' } });
    el.innerHTML = '<svg viewBox="0 0 ' + size + ' ' + size + '" width="' + size + '" height="' + size + '">' +
      '<circle class="ring__bg" cx="' + size / 2 + '" cy="' + size / 2 + '" r="' + r + '" fill="none" stroke-width="7"/>' +
      '<circle class="ring__fg" cx="' + size / 2 + '" cy="' + size / 2 + '" r="' + r + '" fill="none" stroke-width="7" stroke-linecap="round" ' +
      'stroke-dasharray="' + c + '" stroke-dashoffset="' + c * (1 - U.clamp(pct, 0, 1)) + '" transform="rotate(-90 ' + size / 2 + ' ' + size / 2 + ')"/></svg>';
    el.appendChild(h('span.ring__label', label));
    return el;
  };

  /* ---------- audio button ---------- */
  UI.audio = function (text, opts) {
    opts = opts || {};
    if (!RP.speech.canSpeak() || !text) return null;
    const b = h('button.audio' + (opts.big ? '.audio--big' : ''), { type: 'button', 'aria-label': 'Play audio', title: 'Play audio' }, UI.icon('speaker', opts.big ? 34 : 18));
    b.addEventListener('click', function (e) { e.stopPropagation(); RP.speech.say(text); b.classList.remove('is-playing'); void b.offsetWidth; b.classList.add('is-playing'); });
    if (!opts.big) return b;
    const slow = h('button.audio.audio--slow', { type: 'button', 'aria-label': 'Play slowly', title: 'Play slowly' }, UI.icon('slow', 18));
    slow.addEventListener('click', function () { RP.speech.say(text, { slow: true }); });
    return h('div.audio-row', b, slow);
  };

  /* ---------- analog clock ---------- */
  UI.clock = function (t) {
    const el = h('div.clockface');
    const ha = ((t.h % 12) + t.m / 60) * 30, ma = t.m * 6;
    let ticks = '';
    for (let i = 0; i < 12; i++) ticks += '<line x1="50" y1="8" x2="50" y2="' + (i % 3 === 0 ? 16 : 12) + '" transform="rotate(' + i * 30 + ' 50 50)"/>';
    el.innerHTML = '<svg viewBox="0 0 100 100" width="132" height="132" role="img" aria-label="Clock showing ' + RP.es.digital(t.h, t.m) + '">' +
      '<circle class="clockface__rim" cx="50" cy="50" r="46"/><g class="clockface__ticks">' + ticks + '</g>' +
      '<line class="clockface__hour" x1="50" y1="50" x2="50" y2="27" transform="rotate(' + ha + ' 50 50)"/>' +
      '<line class="clockface__min" x1="50" y1="50" x2="50" y2="14" transform="rotate(' + ma + ' 50 50)"/><circle class="clockface__pin" cx="50" cy="50" r="3.5"/></svg>';
    return el;
  };

  /* ---------- exercise prompt ---------- */
  UI.prompt = function (p) {
    const box = h('div.prompt');
    if (!p) return box;
    if (p.audioOnly) { box.classList.add('prompt--audio'); box.appendChild(UI.audio(p.say, { big: true }) || h('p.muted', 'Audio is off.')); }
    if (p.swatch) box.appendChild(h('div.swatch', { style: { background: p.swatch }, role: 'img', 'aria-label': 'A color swatch' }));
    if (p.clock) box.appendChild(UI.clock(p.clock));
    if (p.text && !p.audioOnly) {
      const line = h('div.prompt__line');
      if (p.say && p.lang === 'es') { const a = UI.audio(p.say); if (a) line.appendChild(a); }
      line.appendChild(h('span.prompt__text' + (p.big ? '.is-big' : '') + (p.clock ? '.is-small' : ''), { lang: p.lang || 'en' }, p.text));
      box.appendChild(line);
    }
    if (p.sub) box.appendChild(h('p.prompt__sub', p.sub));
    return box;
  };

  /* ---------- grammar guide ---------- */
  UI.guide = function (unit) {
    const wrap = h('div.guide');
    (unit.guide || []).forEach(function (b) {
      if (b.p) wrap.appendChild(h('p', b.p));
      if (b.tip) wrap.appendChild(h('p.guide__tip', h('b', 'Tip '), b.tip));
      if (b.ex) wrap.appendChild(h('ul.guide__ex', b.ex.map(e => h('li', UI.audio(e[0]), h('span.es', { lang: 'es' }, e[0]), h('span.en', e[1])))));
      if (b.table) wrap.appendChild(UI.table(b.table.head, b.table.rows));
      if (b.verbs) {
        const E = RP.es;
        const head = ['Subject'].concat(b.verbs).concat(b.en ? ['English'] : []);
        const rows = E.PERSONS.map((p, i) => [p.label].concat(b.verbs.map(v => E.conj(v, i))).concat(b.en ? [b.en[i]] : []));
        wrap.appendChild(UI.table(head, rows));
      }
    });
    return wrap;
  };
  UI.table = function (head, rows) {
    return h('div.tablewrap', h('table.table', h('thead', h('tr', head.map(c => h('th', c)))), h('tbody', rows.map(r => h('tr', r.map(c => h('td', c)))))));
  };

  /* ---------- toasts ---------- */
  let toastHost = null;
  UI.toast = function (text, opts) {
    opts = opts || {};
    if (!toastHost) { toastHost = h('div.toasts', { 'aria-live': 'polite' }); document.body.appendChild(toastHost); }
    const t = h('div.toast' + (opts.kind ? '.toast--' + opts.kind : ''), opts.icon ? UI.icon(opts.icon, 20) : null, h('span', text), opts.xp ? h('b.toast__xp', '+' + opts.xp + ' XP') : null);
    toastHost.appendChild(t);
    setTimeout(function () { t.classList.add('is-out'); setTimeout(() => t.remove(), 260); }, opts.ms || 3200);
  };
  // show anything the game layer queued up (quests done, achievements, level-ups)
  UI.flushPending = function () {
    const p = RP.game.pending;
    p.quests.splice(0).forEach(q => UI.toast('Daily challenge done: ' + q.text, { icon: 'target', xp: q.xp, kind: 'good' }));
    p.ach.splice(0).forEach(a => UI.toast('Achievement: ' + a.name, { icon: a.icon, xp: 20, kind: 'good' }));
    const lv = p.levels.splice(0);
    if (lv.length) { UI.toast('You reached level ' + lv[lv.length - 1], { icon: 'star', kind: 'good', ms: 4200 }); RP.sfx('level'); UI.confetti(); }
  };

  /* ---------- dialogs ---------- */
  UI.modal = function (opts) {
    const prev = document.activeElement;
    const close = function (value) {
      back.remove();
      document.removeEventListener('keydown', onKey, true);
      if (prev && prev.focus) prev.focus();
      if (opts.onclose) opts.onclose(value);
    };
    const onKey = function (e) {
      if (e.key === 'Escape') { e.stopPropagation(); close(null); }
    };
    const actions = h('div.modal__actions', (opts.actions || [{ label: 'OK', kind: 'primary', value: true }]).map(function (a) {
      return UI.btn(a.label, { kind: a.kind, onclick: () => close(a.value) });
    }));
    const box = h('div.modal', { role: 'dialog', 'aria-modal': 'true', 'aria-label': opts.title },
      h('h2.modal__title', opts.title), opts.body ? (typeof opts.body === 'string' ? h('p.modal__body', opts.body) : opts.body) : null, actions);
    const back = h('div.modal-back', { onclick: e => { if (e.target === back) close(null); } }, box);
    document.body.appendChild(back);
    document.addEventListener('keydown', onKey, true);
    const first = actions.querySelector('.btn--primary, .btn--bad') || actions.querySelector('button');
    if (first) first.focus();
    return { close };
  };
  UI.confirm = function (title, body, yes, kind) {
    return new Promise(function (resolve) {
      UI.modal({ title, body, actions: [{ label: 'Cancel', value: false }, { label: yes || 'OK', kind: kind || 'primary', value: true }], onclose: v => resolve(!!v) });
    });
  };

  /* ---------- confetti: paper scraps, in the palette ---------- */
  UI.confetti = function () {
    if (!RP.motion()) return;
    const host = h('div.confetti', { 'aria-hidden': 'true' });
    const colors = ['var(--brand)', 'var(--ok)', 'var(--blue)', 'var(--bad)', 'var(--h-lilac)', 'var(--h-rose)'];
    for (let i = 0; i < 46; i++) {
      host.appendChild(h('i', { style: {
        left: Math.random() * 100 + '%', background: colors[i % colors.length],
        animationDelay: Math.random() * 0.35 + 's', animationDuration: 1.5 + Math.random() * 1.2 + 's',
        width: 6 + Math.random() * 8 + 'px', height: 8 + Math.random() * 10 + 'px',
        '--drift': (Math.random() * 160 - 80) + 'px', '--spin': (Math.random() * 720 - 360) + 'deg'
      } }));
    }
    document.body.appendChild(host);
    setTimeout(() => host.remove(), 3200);
  };

  /* ---------- accent keys under Spanish text inputs ---------- */
  UI.accentBar = function (getInput) {
    const bar = h('div.accents', { role: 'group', 'aria-label': 'Accented letters' });
    ['á', 'é', 'í', 'ó', 'ú', 'ü', 'ñ', '¿', '¡'].forEach(function (ch) {
      bar.appendChild(h('button.accent', { type: 'button', tabindex: '-1', 'aria-label': 'Insert ' + ch,
        onmousedown: e => e.preventDefault(),
        onclick() {
          const input = getInput();
          if (!input || input.readOnly) return;
          const a = input.selectionStart == null ? input.value.length : input.selectionStart;
          const b = input.selectionEnd == null ? a : input.selectionEnd;
          input.value = input.value.slice(0, a) + ch + input.value.slice(b);
          input.focus();
          input.setSelectionRange(a + 1, a + 1);
          input.dispatchEvent(new Event('input', { bubbles: true }));
        } }, ch));
    });
    return bar;
  };

  UI.empty = function (title, body, action) {
    return h('div.empty', h('h3', title), h('p', body), action || null);
  };
  UI.count = function (el, to, ms) {
    if (!RP.motion()) { el.textContent = U.fmt(to); return; }
    const t0 = performance.now(), dur = ms || 700;
    (function step(now) {
      const k = Math.min(1, (now - t0) / dur);
      el.textContent = U.fmt(Math.round(to * (1 - Math.pow(1 - k, 3))));
      if (k < 1) requestAnimationFrame(step);
    })(t0);
  };
})(window.RP);
