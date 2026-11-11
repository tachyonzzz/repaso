/* Repaso — Challenges: daily challenges and four timed or high-pressure modes.
   Speed Round, Match Rush and Verb Sprint run on a clock here; Survival reuses the lesson player.
   Every answer still feeds the memory schedule, so this is practice, not a side game. */
(function (RP) {
  'use strict';
  const U = RP.util, h = U.h, UI = RP.ui, C = RP.content, R = RP.srs, G = RP.game, S = RP.session, P = RP.progress, E = RP.es;
  const A = RP.arcade = {};
  const st = () => RP.store.state;
  const vosOn = () => !!st().settings.vosotros;

  function scope() {
    const a = st().arcade;
    if (!a.chapters || !a.chapters.length) a.chapters = C.chapters.map(c => c.id);
    a.chapters = a.chapters.filter(id => C.chById[id]);
    return a.chapters;
  }
  const scopeKey = () => scope().slice().sort().join('+');
  const scopeLabel = () => (scope().length === C.chapters.length ? 'All chapters' : 'Ch. ' + scope().map(id => C.chById[id].n).sort().join(', '));

  const MODES = [
    { id: 'speed', name: 'Speed Round', icon: 'bolt', hue: 'sun', blurb: '60 seconds of rapid multiple choice. A miss costs 3 seconds.', unit: 'correct' },
    { id: 'rush', name: 'Match Rush', icon: 'cards', hue: 'sky', blurb: 'Clear three boards of pairs before the clock runs out. A wrong pair costs 2 seconds.', unit: 'seconds left' },
    { id: 'survival', name: 'Survival', icon: 'target', hue: 'coral', blurb: 'Questions get harder as you go. Three misses and the run is over.', unit: 'correct' },
    { id: 'sprint', name: 'Verb Sprint', icon: 'pencil', hue: 'mint', blurb: '90 seconds of typing verb forms. Needs a chapter with verbs (2 to 5).', unit: 'correct' }
  ];

  function verbUnits() {
    const set = new Set(scope());
    const out = [];
    C.chapters.forEach(ch => { if (set.has(ch.id)) ch.units.forEach(u => { if (u.gen === 'conj') out.push(u); }); });
    return out;
  }

  /* ================= hub ================= */
  RP.screens.challenges = function (root) {
    const quests = G.quests();
    const unlocks = G.unlocks();
    const chosen = scope();
    const chipRow = h('div.chips', { role: 'group', 'aria-label': 'Chapters for challenges' }, C.chapters.map(function (c) {
      const b = h('button.chipbtn' + (chosen.indexOf(c.id) >= 0 ? '.is-on' : ''), { type: 'button', 'aria-pressed': chosen.indexOf(c.id) >= 0 ? 'true' : 'false' }, 'Ch. ' + c.n);
      b.addEventListener('click', function () {
        const at = chosen.indexOf(c.id);
        if (at >= 0 && chosen.length === 1) return UI.toast('Keep at least one chapter selected.', { icon: 'info' });
        if (at >= 0) chosen.splice(at, 1); else chosen.push(c.id);
        RP.store.save();
        RP.render();
      });
      return b;
    }));
    const play = function (m) {
      if (m.id === 'survival') return RP.play.start(A.survivalSession(scope()));
      if (m.id === 'sprint' && !verbUnits().length) return UI.toast('Pick a chapter with verb sections (2, 3, 4 or 5).', { icon: 'info' });
      RP.go('arcade/' + m.id);
    };
    root.appendChild(h('div.page',
      h('header.pagehead', h('h1', 'Challenges'), h('p.muted', 'Daily goals and timed modes. Everything you answer here counts toward your memory schedule.')),
      h('section.card', h('div.card__head', h('h2', 'Daily challenges'), h('span.muted', 'New set every day')),
        h('ul.quests', quests.map(q => h('li.quest' + (q.done ? '.is-done' : ''),
          h('div.quest__row', h('span', q.text), h('b', q.done ? 'Done · +' + q.reward + ' XP' : q.prog + ' / ' + q.goal)), UI.meter(q.prog / q.goal, q.done ? 'meter--ok' : 'meter--brand')))),
        h('p.muted.small', 'Each one pays ' + quests[0].reward + ' XP. Finish all three for a 40 XP bonus.')),
      h('section.card', h('h2', 'Timed modes'), h('h3.label', 'Chapters in play'), chipRow,
        h('div.modes', MODES.map(function (m) {
          const lock = unlocks[m.id];
          const best = st().bests[m.id + ':' + scopeKey()];
          return h('div.mode.hue-' + m.hue + (lock.open ? '' : '.is-locked'),
            h('span.mode__icon', UI.icon(lock.open ? m.icon : 'lock', 26)),
            h('span.mode__text', h('b', m.name), h('span.muted', lock.open ? m.blurb : lock.need),
              lock.open ? h('span.mode__best', best != null ? 'Your best (' + scopeLabel() + '): ' + best + ' ' + m.unit : 'No score yet for ' + scopeLabel()) : null),
            lock.open ? UI.btn('Play', { kind: 'primary', small: true, onclick: () => play(m), aria: 'Play ' + m.name }) : h('span.chip', 'Locked'));
        })))));
    return null;
  };

  /* ================= Survival (through the lesson player) ================= */
  A.survivalSession = function (chapterIds) {
    const pool = C.scope(chapterIds).filter(L => (L.type === 'vocab' || L.type === 'cell' || L.type === 'sent' || L.type === 'dialog') && (!L.vos || vosOn()));
    const skills = new Set(['choice', 'spell', 'build', 'type', 'fix'].concat(RP.speech.available() ? ['listen'] : []));
    const plans = U.sample(pool, 160).map((L, i) => ({ L, tier: Math.min(4, 1 + Math.floor(i / 8)), tag: '' }));
    return { kind: 'survival', arcade: 'survival', scopeKey: chapterIds.slice().sort().join('+'), title: 'Survival', sub: '3 misses end the run', plans,
      requeue: false, adapt: false, maxMiss: 2, chapters: chapterIds.slice(), ctx: S.ctx({ skills, noCards: true }) };
  };

  /* ================= timed frame ================= */
  function frame(root, mode, seconds, build) {
    let left = seconds * 1000, total = seconds * 1000, alive = true, running = false, last = 0, score = 0, raf = 0;
    const timeFill = h('i');
    const timeBar = h('div.arc__time', { role: 'timer', 'aria-label': 'Time left' }, timeFill);
    const scoreEl = h('div.arc__score', { 'aria-live': 'polite' }, '0');
    const stage = h('div.arc__stage');
    const leave = function () { location.hash = '#/challenges'; };
    root.appendChild(h('div.arc', h('header.arc__top', UI.btn('', { kind: 'ghost', icon: 'x', aria: 'Leave', onclick: leave }), timeBar, scoreEl), stage));

    const ctl = {
      stage,
      get alive() { return alive && running; },
      add(n) { score += n; scoreEl.textContent = String(score); },
      get score() { return score; },
      penalty(ms) { left = Math.max(0, left - ms); paint(); },
      get left() { return left; },
      end(finalScore, title, detail) { finish(finalScore, title, detail); }
    };
    function paint() {
      timeFill.style.width = Math.max(0, 100 * left / total) + '%';
      timeBar.classList.toggle('is-low', left < 10000);
    }
    function tick(now) {
      if (!alive || !running) return;
      left -= now - last; last = now;
      paint();
      if (left <= 0) return ctl.onTimeout ? ctl.onTimeout() : finish(score, 'Time', '');
      raf = requestAnimationFrame(tick);
    }
    function finish(finalScore, title, detail) {
      if (!running) return;
      running = false;
      cancelAnimationFrame(raf);
      RP.speech.stop();
      const out = G.finishArcade(mode.id, scopeKey(), finalScore);
      RP.sfx('done');
      U.clear(stage);
      const newBest = out.bests.length > 0;
      stage.appendChild(h('div.arc__intro',
        h('p.eyebrow', mode.name + ' · ' + scopeLabel()), h('h1', title),
        h('p.arc__count', String(finalScore)), h('p.muted', mode.unit + (detail ? ' · ' + detail : '')),
        newBest ? h('p.chip.chip--good', out.bests[0]) : h('p.muted', 'Your best: ' + out.best + ' ' + mode.unit),
        h('div.btnrow', UI.btn('Done', { onclick: leave }), UI.btn('Play again', { kind: 'primary', icon: 'loop', onclick: () => RP.render() }))));
      if (newBest && finalScore > 0) UI.confetti();
      UI.flushPending();
    }
    // 3-2-1 before the clock starts
    let n = 3;
    const count = h('p.arc__count', '3');
    stage.appendChild(h('div.arc__intro', h('p.eyebrow', scopeLabel()), h('h1', mode.name), h('p.muted', mode.blurb), count));
    const iv = setInterval(function () {
      n--;
      if (!alive) return clearInterval(iv);
      if (n > 0) { count.textContent = String(n); RP.sfx('tick'); return; }
      clearInterval(iv);
      U.clear(stage);
      running = true; last = performance.now();
      paint();
      build(ctl);
      raf = requestAnimationFrame(tick);
    }, 650);
    RP.sfx('tick');
    return { ctl, stop() { alive = false; running = false; clearInterval(iv); cancelAnimationFrame(raf); RP.speech.stop(); } };
  }

  function record(lid, ok, tier, variant, skill, t0) {
    const now = Date.now();
    const info = R.answer(lid, ok, tier, now);
    st().log.push({ t: now, lid, ok: ok ? 1 : 0, v: variant, s: skill, tier, ms: now - t0 });
    G.onAnswer({ ex: { tier, type: skill === 'type' ? 'type' : 'choice', skill }, ok, first: true, infos: [Object.assign({ lid, ok }, info)] });
    RP.store.saveSoon();
  }

  /* ================= Speed Round ================= */
  function speed(root) {
    const set = new Set(scope());
    const pool = C.vocab.filter(L => set.has(L.ch.id));
    let keyFn = null;
    const f = frame(root, MODES[0], 60, function (ctl) {
      let streak = 0;
      const flash = h('p.arc__flash');
      function ask() {
        if (!ctl.alive) return;
        const L = U.pick(pool);
        const ex = RP.gen.make(L, 1, { tts: false, only: ['es-en', 'en-es'], noCards: true });
        if (!ex || ex.type !== 'choice') return ask();
        const t0 = Date.now();
        let locked = false;
        const btns = ex.options.map((o, i) => h('button.opt', { type: 'button', onclick: () => pick(i) }, h('span.opt__key', String(i + 1)), h('span.opt__text', { lang: o.lang }, o.text)));
        function pick(i) {
          if (locked || !ctl.alive) return;
          locked = true;
          const ok = i === ex.answer;
          btns[ex.answer].classList.add('is-right');
          if (!ok) btns[i].classList.add('is-wrong');
          record(L.id, ok, 1, ex.variant, 'choice', t0);
          if (ok) { streak++; ctl.add(1); RP.sfx('pair'); flash.className = 'arc__flash is-ok'; flash.textContent = streak >= 3 ? streak + ' in a row' : ''; }
          else { streak = 0; ctl.penalty(3000); RP.sfx('bad'); flash.className = 'arc__flash is-bad'; flash.textContent = '−3 seconds'; }
          setTimeout(ask, ok ? 180 : 900);
        }
        keyFn = function (e) { const n = Number(e.key); if (n >= 1 && n <= btns.length) { pick(n - 1); return true; } return false; };
        U.clear(ctl.stage);
        ctl.stage.appendChild(h('div.ex', h('p.ex__label', ex.prompt.label), UI.prompt(Object.assign({}, ex.prompt, { say: '' })), h('div.opts.opts--2', btns), flash));
      }
      ask();
    });
    const onKey = e => { if (keyFn && keyFn(e)) e.preventDefault(); };
    document.addEventListener('keydown', onKey);
    return function () { f.stop(); document.removeEventListener('keydown', onKey); };
  }

  /* ================= Match Rush ================= */
  function rush(root) {
    const set = new Set(scope());
    const pool = C.vocab.filter(L => set.has(L.ch.id));
    const ROUNDS = 3;
    let widget = null;
    const f = frame(root, MODES[1], 70, function (ctl) {
      let round = 0, pairs = 0;
      ctl.onTimeout = () => ctl.end(0, 'Out of time', pairs + ' of ' + ROUNDS * 5 + ' pairs matched');
      function board() {
        if (!ctl.alive) return;
        const seen = U.shuffle(pool).sort((a, b) => (R.seen(b.id) ? 1 : 0) - (R.seen(a.id) ? 1 : 0)).slice(0, 40);
        const ex = RP.gen.match(U.sample(seen, 12), {});
        if (!ex) return ctl.end(0, 'Not enough words', 'Add more chapters');
        const t0 = Date.now();
        widget = RP.widgets.match(ex, {
          ready() {}, say() {},
          miss() { ctl.penalty(2000); },
          auto(res) {
            res.detail.forEach(d => record(d.lid, d.ok, 1, 'match', 'match', t0));
            pairs += ex.pairs.length; ctl.add(ex.pairs.length);
            round++;
            if (round >= ROUNDS) return ctl.end(Math.ceil(ctl.left / 1000), 'Cleared', 'all ' + ROUNDS + ' boards');
            board();
          }
        });
        U.clear(ctl.stage);
        ctl.stage.appendChild(h('div.ex', h('p.ex__label', 'Board ' + (round + 1) + ' of ' + ROUNDS), widget.el));
      }
      board();
    });
    const origEnd = f.ctl.end;
    f.ctl.end = function (score, title, detail) { if (title === 'Cleared') RP.store.count('rushClear'); origEnd(score, title, detail); };
    const onKey = e => { if (widget && widget.key && widget.key(e)) e.preventDefault(); };
    document.addEventListener('keydown', onKey);
    return function () { f.stop(); document.removeEventListener('keydown', onKey); };
  }

  /* ================= Verb Sprint ================= */
  function sprint(root) {
    const units = verbUnits();
    if (!units.length) { location.hash = '#/challenges'; return null; }
    const f = frame(root, MODES[3], 90, function (ctl) {
      const flash = h('p.arc__flash');
      const input = h('input.field', { type: 'text', lang: 'es', autocomplete: 'off', autocapitalize: 'off', autocorrect: 'off', spellcheck: 'false', 'aria-label': 'Verb form', placeholder: 'Type the form, then press Enter' });
      const promptBox = h('div');
      let cur = null, locked = false;
      function ask() {
        if (!ctl.alive) return;
        const u = U.pick(units);
        const cells = u.all.filter(L => L.type === 'cell' && (!L.vos || vosOn()));
        const L = U.pick(cells);
        const inf = L.inf || U.pick(RP.gen.unitVerbs(u));
        if (!inf) return ask();
        const sub = U.pick(E.PERSONS[L.p].subs);
        const form = E.conj(inf.split(' ')[0], L.p);
        cur = { L, inf, sub, form, t0: Date.now() };
        locked = false;
        U.clear(promptBox);
        promptBox.appendChild(UI.prompt({ text: sub.es + ' · ' + inf, lang: 'es', sub: RP.gen.gloss(inf, u) }));
        input.value = ''; input.readOnly = false; input.className = 'field'; input.focus();
      }
      function submit() {
        if (locked || !cur || !ctl.alive || !input.value.trim()) return;
        locked = true;
        const res = RP.answer.es(input.value, [cur.form, cur.sub.es + ' ' + cur.form], { grammar: true });
        record(cur.L.id, res.ok, 3, 'c-type', 'type', cur.t0);
        input.readOnly = true;
        input.classList.add(res.ok ? 'is-right' : 'is-wrong');
        if (res.ok) { ctl.add(1); RP.sfx('pair'); flash.className = 'arc__flash is-ok'; flash.textContent = res.kind === 'accent' ? 'Accent: ' + cur.form : ''; }
        else { ctl.penalty(2000); RP.sfx('bad'); flash.className = 'arc__flash is-bad'; flash.textContent = cur.sub.es + ' ' + cur.form; }
        setTimeout(ask, res.ok ? (res.kind === 'accent' ? 700 : 160) : 1300);
      }
      input.addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); submit(); } });
      ctl.stage.appendChild(h('div.ex', h('p.ex__label', 'Type the verb form'), promptBox, h('div.typebox', input, UI.accentBar(() => input)), flash,
        h('p.arc__hint', 'A miss costs 2 seconds and shows the answer.')));
      ask();
    });
    return function () { f.stop(); };
  }

  A.mount = function (root, mode) {
    const open = G.unlocks()[mode];
    if (!open || !open.open) { location.hash = '#/challenges'; return null; }
    if (mode === 'speed') return speed(root);
    if (mode === 'rush') return rush(root);
    if (mode === 'sprint') return sprint(root);
    location.hash = '#/challenges';
    return null;
  };
})(window.RP);
