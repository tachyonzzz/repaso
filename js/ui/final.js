/* Repaso — the Final tab: everything from every chapter in one place, a practice exam,
   and the South America map (find each country, name it, name its capital). */
(function (RP) {
  'use strict';
  const U = RP.util, h = U.h, UI = RP.ui, C = RP.content, G = RP.game, S = RP.session, P = RP.progress, PL = RP.play;
  const st = () => RP.store.state;
  const M = () => RP.mapData;

  const MODES = [
    { id: 'study', name: 'Study the map', icon: 'book', blurb: 'Tap any country to see its name and capital.' },
    { id: 'find', name: 'Find the country', icon: 'target', blurb: 'You get a name. Tap the right place on the map.', unit: 'found first try' },
    { id: 'capitals', name: 'Name the capital', icon: 'pencil', blurb: 'A country lights up with its name. Type its capital.', unit: 'capitals' },
    { id: 'test', name: 'Full map test', icon: 'medal', blurb: 'A country lights up with no name. Type the country and its capital.', unit: 'points' }
  ];
  const scopeId = () => (st().mapScope === 'es' ? 'es' : 'all');
  const scopeList = () => (scopeId() === 'es' ? M().countries.filter(c => c.spanish) : M().countries);
  const bestKey = mode => 'map:' + mode + ':' + scopeId();

  /* ================= the map itself ================= */
  function buildMap(opts) {
    opts = opts || {};
    const data = M();
    const wrap = h('div.smap' + (opts.small ? '.smap--small' : ''));
    let svg = '<svg viewBox="0 0 ' + data.W + ' ' + data.H + '" role="group" aria-label="Map of South America">';
    data.territories.forEach(function (t) { svg += '<path class="smap__terr" d="' + t.d + '"><title>' + t.es + ' (a territory of France, not a country)</title></path>'; });
    data.countries.forEach(function (c) {
      svg += '<path class="smap__c" data-id="' + c.id + '" d="' + c.d + '"' + (opts.small ? '' : ' tabindex="0" role="button" aria-label="A country on the map"') + '></path>';
    });
    svg += '<g class="smap__caps">';
    data.countries.forEach(function (c) { c.capXY.forEach(function (p) { svg += '<circle class="smap__cap" data-id="' + c.id + '" cx="' + p[0] + '" cy="' + p[1] + '" r="4.5"></circle>'; }); });
    svg += '</g><g class="smap__pin" style="display:none"><circle r="15"></circle><circle r="5"></circle></g></svg>';
    wrap.innerHTML = svg;
    const paths = {};
    Array.prototype.forEach.call(wrap.querySelectorAll('.smap__c'), p => { paths[p.getAttribute('data-id')] = p; });
    const pin = wrap.querySelector('.smap__pin');
    const pick = function (e) {
      const t = e.target.closest ? e.target.closest('.smap__c') : null;
      if (t && opts.onPick) opts.onPick(t.getAttribute('data-id'));
    };
    wrap.addEventListener('click', pick);
    wrap.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); e.stopPropagation(); pick(e); } });
    return {
      el: wrap,
      paint(id, cls) { const p = paths[id]; if (p) p.setAttribute('class', 'smap__c' + (cls ? ' ' + cls : '')); },
      clear(keep) { Object.keys(paths).forEach(id => { if (!keep || !keep[id]) paths[id].setAttribute('class', 'smap__c'); }); },
      label(id, text) { if (paths[id]) paths[id].setAttribute('aria-label', text); },
      pin(id) {
        const c = data.countries.find(x => x.id === id);
        if (!c) { pin.style.display = 'none'; return; }
        pin.style.display = ''; pin.setAttribute('transform', 'translate(' + c.at[0] + ' ' + c.at[1] + ')');
      },
      caps(ids) {
        Array.prototype.forEach.call(wrap.querySelectorAll('.smap__cap'), function (d) { d.classList.toggle('is-on', ids === true || (ids && ids.indexOf(d.getAttribute('data-id')) >= 0)); });
      }
    };
  }

  /* ================= Final tab ================= */
  RP.screens.final = function (root) {
    const chStats = C.chapters.map(c => ({ c, s: P.chapterStats(c) }));
    const items = U.sum(chStats.map(x => x.s.n));
    const strength = items ? U.sum(chStats.map(x => x.s.strength * x.s.n)) / items : 0;
    const solid = U.sum(chStats.map(x => x.s.solid)), units = U.sum(chStats.map(x => x.s.units));
    const passed = chStats.filter(x => x.s.testPassed).length;
    const due = P.dueList().length, weak = P.weakest(15).length;
    const bests = st().bests;
    const row = (icon, title, sub, btn) => h('li.unit', h('div.unit__main', h('span.unit__badge', UI.icon(icon, 22)),
      h('span.unit__text', h('span.unit__title', title), h('span.unit__en', sub))), btn);

    const scopeSeg = h('div.seg', { role: 'group', 'aria-label': 'Which countries' }, [['all', 'All 12 countries'], ['es', '9 Spanish-speaking']].map(function (o) {
      const b = h('button.seg__btn' + (scopeId() === o[0] ? '.is-on' : ''), { type: 'button', 'aria-pressed': scopeId() === o[0] ? 'true' : 'false' }, o[1]);
      b.addEventListener('click', function () { st().mapScope = o[0]; RP.store.save(); RP.render(); });
      return b;
    }));
    const total = scopeList().length;
    const preview = buildMap({ small: true });
    preview.caps(true);

    root.appendChild(h('div.page',
      h('header.pagehead', h('h1', 'Final'), h('p.muted', 'Everything from Capítulos 1 to 6 in one place, plus the map of South America.')),
      h('section.card.overview.overview--final',
        h('div.overview__lvl', UI.ring(strength, Math.round(strength * 100) + '%', 84),
          h('div', h('p.eyebrow', 'Memory strength'), h('p.big', 'All chapters'), h('p.muted', 'How well the whole course is sticking'))),
        h('dl.ledger.ledger--tight',
          h('div', h('dt', 'Sections at level 3 or higher'), h('dd', solid + ' of ' + units)),
          h('div', h('dt', 'Chapter tests passed'), h('dd', passed + ' of ' + C.chapters.length)),
          h('div', h('dt', 'Best final practice exam'), h('dd', bests.final != null ? bests.final + '%' : 'Not taken')),
          h('div', h('dt', 'Best full map test'), h('dd', bests['map:test:all'] != null ? bests['map:test:all'] + ' of 24' : 'Not taken')))),
      h('section.card', h('h2', 'Where each chapter stands'),
        h('ul.chrows', chStats.map(x => h('li', h('a.chrows__name', { href: '#/learn/' + x.c.id }, h('b', x.c.title), h('span.muted', x.c.name)), UI.tierBar(x.s.tiers),
          h('span.chrows__n', x.s.testPassed ? h('span.chip.chip--good', x.s.testBest + '%') : h('span.muted', x.s.testBest ? x.s.testBest + '%' : 'no test'))))),
        UI.tierLegend(P.totals().tiers),
        h('p.muted.small', 'The chip on the right is your best chapter test score. Open a chapter to work on it.')),
      h('section.card', h('h2', 'Practice everything'), h('ol.units',
        row('layers', 'Cumulative review', 'Forty questions from all six chapters, shakiest items first. Misses come back until you get them.',
          UI.btn('Start', { small: true, kind: 'primary', onclick: () => PL.start(S.mixed(C.chapters, 40)) })),
        row('flag', 'Final practice exam', 'Sixty questions, ten from each chapter. One attempt per question. Pass at 80%.' + (bests.final != null ? ' Best: ' + bests.final + '%.' : ''),
          UI.btn('Take exam', { small: true, kind: 'ink', onclick: () => PL.start(S.final()) })),
        row('clock', due ? U.plural(due, 'item') + ' due for review' : 'Nothing due right now', 'Items your memory schedule says to see again.',
          UI.btn('Review', { small: true, disabled: !due, onclick: () => PL.start(S.due()) })),
        row('target', 'Weak spots', weak ? 'The ' + weak + ' items you miss most often, from any chapter.' : 'Appears once you have missed a few things.',
          UI.btn('Practice', { small: true, disabled: weak < 3, onclick: () => PL.start(S.weak()) })))),
      h('section.card.mapcard',
        h('div.mapcard__text',
          h('h2', 'El mapa de América del Sur'),
          h('p.muted', 'Name every country in South America and its capital. Start by studying, then test yourself.'),
          h('h3.label', 'Countries'), scopeSeg,
          h('ol.units', MODES.map(function (m) {
            const best = bests[bestKey(m.id)];
            const max = m.id === 'test' ? total * 2 : total;
            return row(m.icon, m.name, m.blurb + (m.unit && best != null ? ' Best: ' + best + ' of ' + max + '.' : ''),
              UI.btn(m.id === 'study' ? 'Open' : 'Start', { small: true, kind: m.id === 'test' ? 'primary' : null, onclick: () => RP.go('map/' + m.id), aria: m.name }));
          }))),
        h('div.mapcard__map', { 'aria-hidden': 'true' }, preview.el))));
    return null;
  };

  /* ================= map modes ================= */
  function checkText(input, accepted) {
    const res = RP.answer.es(input, accepted, {});
    return { ok: res.ok, slip: res.ok && res.kind !== 'exact' };
  }
  function record(c, field, ok) {
    const m = st().map || (st().map = {});
    const r = m[c.id] || (m[c.id] = { n: [0, 0], c: [0, 0] });
    r[field][ok ? 0 : 1]++;
  }

  RP.mapScreen = function (root, modeId) {
    const mode = MODES.find(m => m.id === modeId);
    if (!mode) { RP.go('final'); return null; }
    const list = scopeList();
    let alive = true, keyHandler = null;
    const leave = () => { location.hash = '#/final'; };
    const fill = h('div.bar__fill');
    const panel = h('div.mapgame__panel');
    const map = buildMap({ onPick: id => { if (onPick) onPick(id); } });
    let onPick = null;
    root.appendChild(h('div.mapgame',
      h('header.play__top', UI.btn('', { kind: 'ghost', icon: 'x', aria: 'Back to Final', onclick: leave }),
        mode.id === 'study' ? h('p.mapgame__title', h('b', mode.name)) : h('div.bar', { role: 'progressbar', 'aria-label': 'Progress' }, fill)),
      h('p.play__title', h('b', 'América del Sur'), ' · ' + mode.name + ' · ' + (scopeId() === 'es' ? '9 Spanish-speaking countries' : 'all 12 countries')),
      h('div.mapgame__body', h('div.mapgame__map', map.el), panel)));
    const setPanel = function () { U.clear(panel); Array.prototype.forEach.call(arguments, k => U.append(panel, k)); };
    const inScope = id => list.some(c => c.id === id);
    const byId = id => M().countries.find(c => c.id === id);
    const capLine = c => (c.caps.length > 1 && c.id === 'bo' ? 'La Paz and Sucre' : c.capital);

    /* ----- study ----- */
    if (mode.id === 'study') {
      map.caps(true);
      M().countries.forEach(c => map.label(c.id, c.es + ', capital ' + capLine(c)));
      const show = function (id) {
        const c = byId(id);
        map.clear(); map.paint(id, 'is-target'); map.pin(null);
        setPanel(h('p.eyebrow', inScope(id) ? 'Country' : 'Not in your selected set'),
          h('div.intro__word', UI.audio(c.es), h('span', { lang: 'es' }, c.es)),
          h('dl.ledger.ledger--tight',
            h('div', h('dt', 'Capital'), h('dd', { lang: 'es' }, capLine(c))),
            h('div', h('dt', 'On your nationalities list'), h('dd', c.spanish ? 'Yes' : 'No'))),
          c.note ? h('p.muted', c.note) : null,
          UI.audio(c.capital) ? h('div.passage__tools', UI.audio(c.capital), h('span.muted', 'Hear the capital')) : null,
          chipList());
        RP.speech.say(c.es);
      };
      const chipList = () => h('div.chips.mapgame__chips', M().countries.slice().sort((a, b) => a.es.localeCompare(b.es)).map(c =>
        h('button.chipbtn', { type: 'button', onclick: () => show(c.id) }, c.es)));
      onPick = show;
      setPanel(h('p.eyebrow', 'Study'), h('h2', 'Tap a country'),
        h('p.muted', 'The dots mark capital cities. The gray area on the north coast is Guayana Francesa, a territory of France, so it is not on the test.'), chipList(),
        h('div.btnrow', UI.btn('Test me', { kind: 'primary', icon: 'right', onclick: () => RP.go('map/test') })));
      return function () { alive = false; RP.speech.stop(); };
    }

    /* ----- shared quiz state ----- */
    const queue = U.shuffle(list);
    const perItem = mode.id === 'test' ? 2 : 1;
    const maxScore = queue.length * perItem;
    const done = {};
    const missed = [];
    let i = 0, score = 0;
    const t0 = Date.now();
    const paintProgress = () => { fill.style.width = Math.round(100 * i / queue.length) + '%'; };
    const counter = () => h('p.eyebrow', (i + 1) + ' of ' + queue.length);

    function finish() {
      if (!alive) return;
      const out = G.finishMap(mode.id, scopeId(), score, maxScore);
      map.pin(null); map.caps(true);
      queue.forEach(c => map.paint(c.id, missed.indexOf(c) >= 0 ? 'is-wrong' : 'is-right'));
      fill.style.width = '100%';
      const perfect = score === maxScore;
      setPanel(h('p.eyebrow', mode.name), h('h2.mapgame__score', score + ' of ' + maxScore),
        h('p.muted', perfect ? 'Every one correct, in ' + U.clock(Date.now() - t0) + '.' : 'Green is correct, red needs another look.'),
        out.best === 'first' ? null : out.best === 'beat' ? h('p', h('span.chip.chip--good', 'New personal best')) : h('p.muted', 'Your best: ' + st().bests[bestKey(mode.id)] + ' of ' + maxScore),
        out.xp ? h('p', h('span.chip', '+' + out.xp + ' XP')) : null,
        missed.length ? h('div', h('h3.label', 'Worth another look'),
          h('ul.wordlist', missed.map(c => h('li', UI.audio(c.es), h('span.es', { lang: 'es' }, c.es), h('span.en', { lang: 'es' }, capLine(c)))))) : null,
        h('div.btnrow', UI.btn('Done', { onclick: leave }), UI.btn('Try again', { kind: 'primary', icon: 'loop', onclick: () => RP.render() })));
      RP.sfx('done');
      if (perfect) UI.confetti();
      UI.flushPending();
    }

    /* ----- find the country ----- */
    if (mode.id === 'find') {
      let tries = 0, busy = false;
      const msg = h('p.arc__flash');
      const ask = function () {
        if (i >= queue.length) return finish();
        const c = queue[i];
        tries = 0; busy = false;
        map.pin(null);
        msg.className = 'arc__flash'; msg.textContent = '';
        setPanel(counter(), h('p.ex__label', 'Find this country on the map'),
          h('div.intro__word', UI.audio(c.es), h('span', { lang: 'es' }, c.es)), msg,
          h('div.btnrow', UI.btn('Show me', { kind: 'ghost', onclick: () => { if (!busy) { tries = 9; map.pin(c.id); if (missed.indexOf(c) < 0) missed.push(c); } } })));
        paintProgress();
        RP.speech.say(c.es);
      };
      onPick = function (id) {
        if (busy || i >= queue.length || done[id]) return;
        const c = queue[i];
        if (id === c.id) {
          busy = true;
          const first = tries === 0;
          if (first) score++;
          record(c, 'n', first);
          done[id] = true;
          map.paint(id, first ? 'is-right' : 'is-late'); map.pin(null);
          RP.sfx(first ? 'pair' : 'tap');
          msg.className = 'arc__flash is-ok'; msg.textContent = first ? 'Correct' : 'There it is';
          i++;
          setTimeout(() => { if (alive) ask(); }, 550);
        } else {
          tries++;
          if (missed.indexOf(c) < 0) missed.push(c);
          const other = byId(id);
          map.paint(id, 'is-wrong');
          RP.sfx('bad');
          msg.className = 'arc__flash is-bad'; msg.textContent = 'That is ' + other.es + '.';
          setTimeout(() => { if (alive && !done[id]) map.paint(id, ''); }, 650);
          if (tries >= 2) map.pin(c.id);
        }
      };
      ask();
      return function () { alive = false; RP.speech.stop(); };
    }

    /* ----- name the capital / full test ----- */
    const askName = mode.id === 'test';
    const field = (label, ph) => h('input.field', { type: 'text', lang: 'es', autocomplete: 'off', autocapitalize: 'words', autocorrect: 'off', spellcheck: 'false', 'aria-label': label, placeholder: ph });
    function ask() {
      if (i >= queue.length) return finish();
      const c = queue[i];
      let phase = 'answer', last = null;
      map.clear(done); map.paint(c.id, 'is-target'); map.pin(c.id); map.caps(false);
      const nameIn = askName ? field('Country', 'Country') : null;
      const capIn = field('Capital', 'Capital city');
      const fb = h('div.mapgame__fb', { hidden: true });
      const btn = UI.btn('Check', { kind: 'primary', onclick: () => go() });
      [nameIn, capIn].forEach(function (inp) { if (inp) inp.addEventListener('focus', () => { last = inp; }); });
      const go = function () {
        if (phase === 'feedback') { i++; return ask(); }
        if ((askName && !nameIn.value.trim()) || !capIn.value.trim()) {
          UI.toast(askName ? 'Fill in both boxes. Guess if you are not sure.' : 'Type a capital. Guess if you are not sure.', { icon: 'info', ms: 2000 });
          return;
        }
        phase = 'feedback';
        const rn = askName ? checkText(nameIn.value, c.names) : null;
        const rc = checkText(capIn.value, c.caps);
        if (rn) { record(c, 'n', rn.ok); if (rn.ok) score++; nameIn.readOnly = true; nameIn.classList.add(rn.ok ? 'is-right' : 'is-wrong'); }
        record(c, 'c', rc.ok); if (rc.ok) score++;
        capIn.readOnly = true; capIn.classList.add(rc.ok ? 'is-right' : 'is-wrong');
        const allOk = rc.ok && (!rn || rn.ok);
        if (!allOk && missed.indexOf(c) < 0) missed.push(c);
        done[c.id] = true;
        map.paint(c.id, allOk ? 'is-right' : 'is-wrong'); map.pin(null); map.caps([c.id]);
        RP.sfx(allOk ? 'ok' : 'bad');
        U.clear(fb);
        fb.className = 'mapgame__fb ' + (allOk ? 'is-ok' : 'is-bad');
        fb.appendChild(h('div.fb__head', UI.icon(allOk ? 'check' : 'x', 20), h('strong', allOk ? 'Correct' : 'Not quite')));
        fb.appendChild(h('p', { lang: 'es' }, h('b', c.es), ' · capital: ', h('b', capLine(c))));
        if ((rn && rn.slip) || rc.slip) fb.appendChild(h('p.fb__note', 'Check the spelling and accents against the line above.'));
        if (c.note && (c.id === 'bo' || !allOk)) fb.appendChild(h('p.fb__note', c.note));
        fb.hidden = false;
        btn.className = 'btn ' + (allOk ? 'btn--ok' : 'btn--bad');
        btn.lastChild.textContent = i + 1 >= queue.length ? 'See score' : 'Continue';
        btn.focus();
        RP.speech.say(c.es + '. ' + c.capital);
      };
      keyHandler = function (e) { if (e.key === 'Enter') { e.preventDefault(); go(); } };
      setPanel(counter(),
        h('p.ex__label', askName ? 'Which country is highlighted, and what is its capital?' : 'What is the capital?'),
        askName ? null : h('div.intro__word', UI.audio(c.es), h('span', { lang: 'es' }, c.es)),
        h('div.typebox', askName ? h('label.mapgame__field', h('span', 'Country'), nameIn) : null,
          h('label.mapgame__field', h('span', 'Capital'), capIn), UI.accentBar(() => last || nameIn || capIn)),
        fb, h('div.btnrow.mapgame__go', btn));
      paintProgress();
      setTimeout(() => { if (alive) (nameIn || capIn).focus(); }, 60);
    }
    const onKey = function (e) {
      if (!alive || document.querySelector('.modal-back')) return;
      if (e.key === 'Escape') return leave();
      if (keyHandler) keyHandler(e);
    };
    document.addEventListener('keydown', onKey);
    ask();
    return function () { alive = false; document.removeEventListener('keydown', onKey); RP.speech.stop(); };
  };
})(window.RP);
