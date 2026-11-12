/* Repaso — exercise widgets. One factory per exercise type:
     RP.widget(type, (ex, api) => ({ el, check(), reveal(result), focus(), key(event) }))
   api.ready(bool) enables the Check button, api.auto(result) finishes a self-checking
   exercise (matching, sorting, flashcards), api.say(text) speaks Spanish. */
(function (RP) {
  'use strict';
  const U = RP.util, h = U.h, UI = RP.ui, K = RP.check, C = RP.content;
  RP.widgets = {};
  RP.widget = function (type, factory) { RP.widgets[type] = factory; };

  /* ---------- multiple choice ---------- */
  RP.widget('choice', function (ex, api) {
    let selected = -1, locked = false;
    const two = ex.cols === 2 || ex.options.every(o => o.text.length <= 16);
    const btns = ex.options.map(function (o, i) {
      return h('button.opt', { type: 'button', onclick: () => pick(i) }, h('span.opt__key', String(i + 1)),
        h('span.opt__text' + (/^[\d.:]+( [ap]\.m\.)?$/.test(o.text) ? '.is-num' : ''), { lang: o.lang || 'en' }, o.text));
    });
    const el = h('div.opts' + (two ? '.opts--2' : ''), { role: 'group', 'aria-label': 'Answer choices' }, btns);
    function pick(i) {
      if (locked) return;
      selected = i;
      btns.forEach((b, j) => b.classList.toggle('is-on', j === i));
      RP.sfx('tap');
      if (ex.options[i].say) api.say(ex.options[i].say);
      api.ready(true);
    }
    return {
      el,
      check: () => K.choice(ex, selected),
      reveal() {
        locked = true;
        btns.forEach(function (b, j) {
          b.disabled = true;
          if (j === ex.answer) b.classList.add('is-right');
          else if (j === selected) b.classList.add('is-wrong');
        });
      },
      key(e) {
        const n = Number(e.key);
        if (n >= 1 && n <= btns.length) { pick(n - 1); return true; }
        return false;
      }
    };
  });

  /* ---------- typed answer (word, sentence, or a blank inside a sentence) ---------- */
  RP.widget('type', function (ex, api) {
    const long = !!ex.sentence;
    const input = h(long ? 'textarea.field.field--area' : 'input.field' + (ex.frame ? '.field--inline' : ''), {
      type: long ? null : 'text', rows: long ? 2 : null, lang: ex.lang, autocomplete: 'off', autocapitalize: 'off', autocorrect: 'off', spellcheck: 'false',
      inputmode: ex.numeric ? 'numeric' : null, 'aria-label': 'Your answer',
      placeholder: ex.placeholder || (ex.frame ? '' : ex.numeric ? 'Digits' : ex.lang === 'es' ? 'Type in Spanish' : 'Type in English')
    });
    input.addEventListener('input', () => api.ready(input.value.trim().length > 0));
    if (long) input.addEventListener('keydown', function (e) { if (e.key === 'Enter' && !e.shiftKey) e.preventDefault(); });
    let body;
    if (ex.frame) {
      input.style.width = Math.max(5, (ex.main || '').length + 2) + 'ch';
      body = h('p.frame', { lang: 'es' }, ex.frame.before, input, ex.frame.after);
    } else body = input;
    const el = h('div.typebox', body, ex.lang === 'es' && !ex.numeric ? UI.accentBar(() => input) : null);
    return {
      el,
      focus() { input.focus(); },
      check: () => K.type(ex, input.value),
      reveal(res) { input.readOnly = true; input.classList.add(res.ok ? 'is-right' : 'is-wrong'); }
    };
  });

  /* ---------- matching pairs ---------- */
  RP.widget('match', function (ex, api) {
    const left = U.shuffle(ex.pairs.map((p, i) => ({ i, side: 'a', item: p.a })));
    const right = U.shuffle(ex.pairs.map((p, i) => ({ i, side: 'b', item: p.b })));
    const missed = new Set();
    let sel = { a: null, b: null }, done = 0, busy = false, n = 0;
    const make = function (t) {
      n++;
      t.btn = h('button.tile.tile--match', { type: 'button', onclick: () => tap(t) }, h('span.opt__key', String(n % 10)), h('span', { lang: t.item.lang || 'en' }, t.item.text));
      return t.btn;
    };
    const el = h('div.match', h('div.match__col', left.map(make)), h('div.match__col', right.map(make)));
    function tap(t) {
      if (busy || t.done) return;
      if (sel[t.side]) sel[t.side].btn.classList.remove('is-on');
      sel[t.side] = sel[t.side] === t ? null : t;
      if (sel[t.side]) { t.btn.classList.add('is-on'); RP.sfx('tap'); if (t.item.say) api.say(t.item.say); }
      if (!sel.a || !sel.b) return;
      const a = sel.a, b = sel.b;
      sel = { a: null, b: null };
      if (a.i === b.i) {
        [a, b].forEach(function (x) { x.done = true; x.btn.classList.remove('is-on'); x.btn.classList.add('is-right'); x.btn.disabled = true; });
        RP.sfx('pair');
        done++;
        if (done === ex.pairs.length) {
          setTimeout(function () {
            api.auto({ ok: missed.size === 0, detail: ex.pairs.map(p => ({ lid: p.lid, ok: !missed.has(p.lid) })),
              correct: '', given: '', note: missed.size ? 'All matched, with ' + U.plural(missed.size, 'slip') + '. Those come back later.' : '' });
          }, 350);
        }
      } else {
        busy = true;
        missed.add(ex.pairs[a.i].lid);
        if (api.miss) api.miss();
        [a, b].forEach(x => { x.btn.classList.remove('is-on'); x.btn.classList.add('is-wrong'); });
        RP.sfx('bad');
        setTimeout(function () { [a, b].forEach(x => x.btn.classList.remove('is-wrong')); busy = false; }, 520);
      }
    }
    const all = left.concat(right);
    return {
      el, selfChecking: true,
      check: () => null,
      reveal() {},
      key(e) {
        if (!/^[0-9]$/.test(e.key)) return false;
        const idx = e.key === '0' ? 9 : Number(e.key) - 1;
        if (all[idx]) { tap(all[idx]); return true; }
        return false;
      }
    };
  });

  /* ---------- word tiles: build a sentence ---------- */
  RP.widget('order', function (ex, api) {
    const tiles = U.shuffle(ex.tokens.concat(ex.decoys || []).map((text, i) => ({ id: i, text })));
    const placed = [];
    let locked = false, drag = null, suppressUntil = 0;
    const line = h('div.build__line', { lang: ex.lang, 'aria-label': 'Your answer' });
    const bank = h('div.build__bank', { 'aria-label': 'Word bank' });
    const caret = h('span.build__caret', { 'aria-hidden': 'true' });
    tiles.forEach(function (t) {
      t.slot = h('span.build__slot');
      t.btn = h('button.tile.tile--drag', { type: 'button', lang: ex.lang }, t.text);
      // a tap moves the word to the end of the answer (or back to the bank); a drag drops it where you let go
      t.btn.addEventListener('click', function () { if (Date.now() < suppressUntil) return; toggle(t); });
      t.btn.addEventListener('pointerdown', e => down(t, e));
      t.slot.appendChild(t.btn);
      bank.appendChild(t.slot);
    });
    // move t to position idx in the answer, or back to its bank slot when idx is null
    function put(t, idx) {
      const moving = placed.map(p => p.btn).concat([t.btn]);
      U.flip(moving, function () {
        const at = placed.indexOf(t);
        if (at >= 0) placed.splice(at, 1);
        if (idx == null) { t.slot.appendChild(t.btn); t.slot.classList.remove('is-empty'); return; }
        idx = Math.min(idx, placed.length);
        placed.splice(idx, 0, t);
        line.insertBefore(t.btn, placed[idx + 1] ? placed[idx + 1].btn : null);
        t.slot.classList.add('is-empty');
      });
      api.ready(placed.length > 0);
    }
    function toggle(t) {
      if (locked) return;
      RP.sfx('tap');
      put(t, placed.indexOf(t) >= 0 ? null : placed.length);
    }

    /* ----- dragging ----- */
    function indexAt(x, y, others) {
      for (let i = 0; i < others.length; i++) {
        const r = others[i].btn.getBoundingClientRect();
        if (y < r.top - 4) return i;                                   // pointer is on an earlier row
        if (y <= r.bottom + 4 && x < r.left + r.width / 2) return i;   // left half of a word on this row
      }
      return others.length;
    }
    function down(t, e) {
      if (locked || (e.button != null && e.button > 0)) return;
      suppressUntil = 0;
      drag = { t, x0: e.clientX, y0: e.clientY, on: false, idx: null };
      document.addEventListener('pointermove', move);
      document.addEventListener('pointerup', up);
      document.addEventListener('pointercancel', cancel);
    }
    function move(e) {
      if (!drag) return;
      if (!drag.on) {
        if (Math.hypot(e.clientX - drag.x0, e.clientY - drag.y0) < 6) return;
        const r = drag.t.btn.getBoundingClientRect();
        drag.on = true; drag.dx = drag.x0 - r.left; drag.dy = drag.y0 - r.top;
        drag.ghost = drag.t.btn.cloneNode(true);
        drag.ghost.className = 'tile tile--ghost';
        drag.ghost.style.width = r.width + 'px';
        document.body.appendChild(drag.ghost);
        drag.t.btn.classList.add('is-dragging');
      }
      e.preventDefault();
      drag.ghost.style.transform = 'translate(' + (e.clientX - drag.dx) + 'px,' + (e.clientY - drag.dy) + 'px) rotate(-2deg)';
      const lr = line.getBoundingClientRect(), pad = 28;
      const inLine = e.clientY >= lr.top - pad && e.clientY <= lr.bottom + pad && e.clientX >= lr.left - pad && e.clientX <= lr.right + pad;
      if (!inLine) { caret.remove(); drag.idx = null; return; }
      const others = placed.filter(p => p !== drag.t);
      const idx = indexAt(e.clientX, e.clientY, others);
      if (idx !== drag.idx || !caret.parentNode) {
        drag.idx = idx;
        line.insertBefore(caret, others[idx] ? others[idx].btn : null);
      }
    }
    function end() {
      document.removeEventListener('pointermove', move);
      document.removeEventListener('pointerup', up);
      document.removeEventListener('pointercancel', cancel);
      caret.remove();
      if (drag && drag.ghost) { drag.ghost.remove(); drag.t.btn.classList.remove('is-dragging'); }
      const d = drag; drag = null;
      return d;
    }
    function up() {
      const d = end();
      if (!d || !d.on || locked) return;     // a plain tap: the click handler handles it
      suppressUntil = Date.now() + 120;      // swallow only the click a browser fires right after the drop
      RP.sfx('tap');
      if (d.idx == null) { if (placed.indexOf(d.t) >= 0) put(d.t, null); }
      else put(d.t, d.idx);
    }
    function cancel() { end(); }
    return {
      el: h('div.build', line, bank),
      check: () => K.order(ex, placed.map(t => t.text)),
      reveal(res) { locked = true; end(); line.classList.add(res.ok ? 'is-right' : 'is-wrong'); tiles.forEach(t => { t.btn.disabled = true; }); },
      key(e) {
        if (e.key === 'Backspace' && placed.length) { toggle(placed[placed.length - 1]); return true; }
        return false;
      }
    };
  });

  /* ---------- letter tiles: spell a word ---------- */
  RP.widget('spell', function (ex, api) {
    const chars = ex.answer.split('');
    const letters = chars.filter(c => c !== ' ');
    const pool = letters.map(c => c.toLowerCase());
    // decoys: the accent-free twin of any accented letter first, then common letters
    const twins = { 'á': 'a', 'é': 'e', 'í': 'i', 'ó': 'o', 'ú': 'u', 'ñ': 'n', 'ü': 'u' };
    const extra = [];
    pool.forEach(c => { if (twins[c] && extra.length < (ex.decoys || 0)) extra.push(twins[c]); });
    const common = U.shuffle('aeiourslnmtdcpbg'.split(''));
    while (extra.length < (ex.decoys || 0)) extra.push(common[extra.length % common.length]);
    const tiles = U.shuffle(pool.concat(extra).map((ch, i) => ({ id: i, ch })));
    const slots = [];
    let locked = false;
    const row = h('div.spell__row', { 'aria-label': 'Your spelling' });
    chars.forEach(function (c) {
      if (c === ' ') { row.appendChild(h('span.spell__gap')); return; }
      const s = { el: h('button.spell__slot', { type: 'button', 'aria-label': 'Empty letter' }), tile: null };
      s.el.addEventListener('click', () => clear(s));
      slots.push(s);
      row.appendChild(s.el);
    });
    const bank = h('div.spell__bank');
    tiles.forEach(function (t) {
      t.btn = h('button.tile.tile--letter', { type: 'button', onclick: () => place(t) }, t.ch);
      bank.appendChild(t.btn);
    });
    function place(t) {
      if (locked || t.used) return;
      const s = slots.find(x => !x.tile);
      if (!s) return;
      s.tile = t; t.used = true;
      s.el.textContent = t.ch; s.el.classList.add('is-full');
      t.btn.classList.add('is-used'); t.btn.disabled = true;
      RP.sfx('tap');
      api.ready(slots.every(x => x.tile));
    }
    function clear(s) {
      if (locked || !s.tile) return;
      s.tile.used = false; s.tile.btn.classList.remove('is-used'); s.tile.btn.disabled = false;
      s.tile = null; s.el.textContent = ''; s.el.classList.remove('is-full');
      api.ready(false);
    }
    const built = function () {
      let i = 0;
      return chars.map(c => (c === ' ' ? ' ' : (slots[i++].tile || { ch: '_' }).ch)).join('');
    };
    return {
      el: h('div.spell', row, bank),
      check: () => K.spell(ex, built()),
      reveal(res) { locked = true; row.classList.add(res.ok ? 'is-right' : 'is-wrong'); tiles.forEach(t => { t.btn.disabled = true; }); },
      key(e) {
        if (e.key === 'Backspace') { const last = slots.slice().reverse().find(x => x.tile); if (last) clear(last); return true; }
        if (e.key.length !== 1 || e.ctrlKey || e.metaKey || e.altKey) return false;
        const want = e.key.toLowerCase();
        const t = tiles.find(x => !x.used && x.ch === want) || tiles.find(x => !x.used && U.fold(x.ch) === U.fold(want));
        if (t) { place(t); return true; }
        return false;
      }
    };
  });

  /* ---------- flashcard with self-rating ---------- */
  RP.widget('card', function (ex, api) {
    let flipped = false, seen = false;
    const face = (side, cls) => h('div.card3d__face.' + cls, h('span.card3d__text', { lang: side.lang || 'en' }, side.text), side.say ? UI.audio(side.say) : null);
    const inner = h('div.card3d__inner', face(ex.front, 'is-front'), face(ex.back, 'is-back'));
    // a div, not a button: each face holds its own audio button
    const card = h('div.card3d', { role: 'button', tabindex: '0', 'aria-label': 'Flip the card', 'aria-pressed': 'false', onclick: flip }, inner);
    const hint = h('p.muted.flash__hint', { hidden: true }, 'Tap the card to flip it back and forth.');
    const rate = h('div.rate', { hidden: true },
      UI.btn('Missed it', { kind: 'bad', onclick: () => api.auto({ ok: false, self: true, correct: ex.back.text, given: 'Missed it' }) }),
      UI.btn('Almost', { onclick: () => api.auto({ ok: false, self: true, soft: true, correct: ex.back.text, given: 'Almost' }) }),
      UI.btn('Knew it', { kind: 'ok', onclick: () => api.auto({ ok: true, self: true, correct: ex.back.text, given: 'Knew it' }) }));
    const show = UI.btn('Show answer', { kind: 'primary', onclick: flip });
    function flip() {
      flipped = !flipped;
      card.classList.toggle('is-flipped', flipped);
      card.setAttribute('aria-pressed', flipped ? 'true' : 'false');
      if (flipped && !seen) { seen = true; show.hidden = true; rate.hidden = false; hint.hidden = false; }
      const side = flipped ? ex.back : ex.front;
      if (side.say) api.say(side.say);
      RP.sfx('tap');
    }
    return {
      el: h('div.flash', card, ex.note ? h('p.muted.flash__note', ex.note) : null, hint, show, rate),
      selfChecking: true, check: () => null, reveal() {},
      key(e) {
        if (e.key === ' ' || (e.key === 'Enter' && !seen)) { flip(); return true; }
        if (seen && /^[123]$/.test(e.key)) { rate.children[Number(e.key) - 1].click(); return true; }
        return false;
      }
    };
  });

  /* ---------- rapid sort: one card at a time into a bucket ---------- */
  RP.widget('sort', function (ex, api) {
    let i = 0, busy = false;
    const detail = [];
    const stage = h('div.sort__stage');
    const count = h('p.sort__count');
    const bucketBtns = ex.buckets.map(function (b, n) {
      return h('button.opt.opt--bucket', { type: 'button', onclick: () => drop(b.key) }, h('span.opt__key', String(n + 1)), h('span.opt__text', { lang: 'es' }, b.label));
    });
    function show() {
      const c = ex.cards[i];
      U.clear(stage);
      stage.appendChild(h('div.sort__card', h('span.sort__text', { lang: c.lang || 'es' }, c.text), c.sub ? h('span.sort__sub', c.sub) : null));
      count.textContent = (i + 1) + ' of ' + ex.cards.length;
    }
    function drop(key) {
      if (busy) return;
      busy = true;
      const c = ex.cards[i], ok = key === c.bucket;
      detail.push({ lid: c.lid, ok, text: c.reveal || c.text, bucket: c.bucket });
      const idx = ex.buckets.findIndex(b => b.key === key), right = ex.buckets.findIndex(b => b.key === c.bucket);
      bucketBtns[right].classList.add('is-right');
      if (!ok) bucketBtns[idx].classList.add('is-wrong');
      stage.firstChild.classList.add(ok ? 'is-right' : 'is-wrong');
      RP.sfx(ok ? 'pair' : 'bad');
      setTimeout(function () {
        bucketBtns.forEach(b => b.classList.remove('is-right', 'is-wrong'));
        busy = false;
        i++;
        if (i < ex.cards.length) return show();
        const wrong = detail.filter(d => !d.ok);
        // one verdict per learnable: missed if any of its cards was missed
        const byLid = {};
        detail.forEach(d => { byLid[d.lid] = byLid[d.lid] === false ? false : d.ok; });
        const label = k => (ex.buckets.find(b => b.key === k) || {}).label;
        api.auto({ ok: wrong.length === 0, detail: Object.keys(byLid).map(lid => ({ lid, ok: byLid[lid] })), given: '',
          correct: wrong.map(d => d.text + ' → ' + label(d.bucket)).join('\n'),
          note: wrong.length ? '' : 'All ' + ex.cards.length + ' sorted correctly.' });
      }, ok ? 420 : 1100);
    }
    show();
    return {
      el: h('div.sort', count, stage, h('div.opts.opts--buckets' + (ex.buckets.length === 2 ? '.opts--2' : ''), bucketBtns)),
      selfChecking: true, check: () => null, reveal() {},
      key(e) {
        const n = Number(e.key);
        if (n >= 1 && n <= bucketBtns.length) { drop(ex.buckets[n - 1].key); return true; }
        return false;
      }
    };
  });

  /* ---------- error correction: tap the wrong word, pick the fix ---------- */
  RP.widget('fix', function (ex, api) {
    let tapped = -1, option = -1, locked = false;
    const words = ex.tokens.map((t, i) => h('button.word', { type: 'button', lang: 'es', onclick: () => tap(i) }, t));
    const optRow = h('div.fix__opts', { hidden: true });
    const hint = h('p.fix__hint', 'Tap the word that is wrong.');
    const optBtns = ex.options.map(function (o, i) {
      return h('button.tile', { type: 'button', lang: 'es', onclick: () => choose(i) }, o);
    });
    optBtns.forEach(b => optRow.appendChild(b));
    function tap(i) {
      if (locked) return;
      tapped = i;
      words.forEach((w, j) => w.classList.toggle('is-on', j === i));
      optRow.hidden = false;
      hint.textContent = 'Now choose what it should be.';
      RP.sfx('tap');
      api.ready(option >= 0);
    }
    function choose(i) {
      if (locked) return;
      option = i;
      optBtns.forEach((b, j) => b.classList.toggle('is-on', j === i));
      RP.sfx('tap');
      api.ready(tapped >= 0);
    }
    return {
      el: h('div.fix', h('p.fix__sentence', words), hint, optRow),
      check: () => K.fix(ex, tapped, option),
      reveal(res) {
        locked = true;
        words.forEach(function (w, j) {
          w.disabled = true;
          if (j === ex.wrong) w.classList.add('is-struck');
          if (j === tapped && j !== ex.wrong) w.classList.add('is-wrong');
        });
        optBtns.forEach((b, j) => { b.disabled = true; if (j === ex.answer) b.classList.add('is-right'); else if (j === option) b.classList.add('is-wrong'); });
        optRow.hidden = false;
        hint.hidden = true;
      }
    };
  });

  /* ---------- conjugation table ---------- */
  RP.widget('table', function (ex, api) {
    let last = null;
    const inputs = ex.rows.map(function (r, i) {
      const input = h('input.field.field--cell', { type: 'text', lang: 'es', autocomplete: 'off', autocapitalize: 'off', autocorrect: 'off', spellcheck: 'false', 'aria-label': r.label });
      input.addEventListener('focus', () => { last = input; });
      input.addEventListener('input', () => api.ready(inputs.every(x => x.value.trim())));
      input.addEventListener('keydown', function (e) {
        if (e.key === 'Enter' && i < inputs.length - 1 && !inputs.every(x => x.value.trim())) { e.preventDefault(); e.stopPropagation(); inputs[i + 1].focus(); }
      });
      return input;
    });
    const fixes = ex.rows.map(() => h('span.vtable__fix'));
    const grid = h('div.vtable', ex.rows.map((r, i) => h('label.vtable__row', h('span.vtable__who', { lang: 'es' }, r.label), inputs[i], fixes[i])));
    return {
      el: h('div.typebox', grid, UI.accentBar(() => last || inputs[0])),
      focus() { inputs[0].focus(); },
      check: () => K.table(ex, inputs.map(x => x.value)),
      reveal(res) {
        inputs.forEach(function (input, i) {
          input.readOnly = true;
          input.classList.add(res.rows[i].ok ? 'is-right' : 'is-wrong');
          if (!res.rows[i].ok) fixes[i].textContent = res.rows[i].main;
        });
      }
    };
  });

  /* ---------- free writing with a live checklist ---------- */
  RP.widget('write', function (ex, api) {
    const area = h('textarea.field.field--area.field--tall', { lang: 'es', rows: 6, autocomplete: 'off', autocapitalize: 'sentences', spellcheck: 'false',
      placeholder: 'Write in Spanish…', 'aria-label': 'Your writing' });
    const items = ex.checks.map(c => h('li.checklist__item', h('span.checklist__box', UI.icon('check', 14)), h('span', c.label)));
    const words = h('li.checklist__item', h('span.checklist__box', UI.icon('check', 14)), h('span', 'At least ' + ex.min + ' words'));
    const counter = h('span.muted', '0 words');
    const model = h('div.model', { hidden: true }, h('h3', 'One way to say it'), h('p', { lang: 'es' }, ex.model), UI.audio(ex.model));
    function update() {
      const r = K.write(ex, area.value);
      r.checks.forEach((ok, i) => items[i].classList.toggle('is-done', ok));
      words.classList.toggle('is-done', r.enough);
      counter.textContent = U.plural(r.words, 'word');
      api.ready(r.words >= 3);
    }
    area.addEventListener('input', update);
    area.addEventListener('keydown', e => { if (e.key === 'Enter') e.stopPropagation(); });
    return {
      el: h('div.write', area, h('div.write__bar', UI.accentBar(() => area), counter),
        h('h3.write__head', 'Checklist'), h('ul.checklist', items, words), model),
      focus() { area.focus(); },
      check() {
        const r = K.write(ex, area.value);
        RP.store.state.writing.push({ t: Date.now(), lid: ex.lid, text: area.value, score: r.score });
        if (RP.store.state.writing.length > 60) RP.store.state.writing.shift();
        return r;
      },
      reveal() { area.readOnly = true; model.hidden = false; },
      ownEnter: true
    };
  });

  /* ---------- introductions (not graded) ---------- */
  RP.widget('intro', function (ex, api) {
    const L = ex.L;
    const el = h('div.intro',
      h('p.eyebrow', 'New ' + (L.kind === 'phrase' ? 'phrase' : 'word')),
      L.sw ? h('div.swatch.swatch--sm', { style: { background: L.sw } }) : null,
      h('div.intro__word', UI.audio(L.say), h('span', { lang: 'es' }, L.es)),
      h('p.intro__mean', L.enShow),
      L.note ? h('p.intro__note', L.note) : null,
      L.art ? h('p.intro__note', L.art.art + ' → ' + (L.art.g === 'm' ? 'masculine' : 'feminine') + (L.art.pl ? ', plural' : '')) : null);
    setTimeout(() => api.say(L.say), 250);
    return { el, passive: true, check: () => ({ ok: true }), reveal() {} };
  });
  RP.widget('guide', function (ex) {
    return { el: h('div.intro.intro--guide', h('p.eyebrow', 'Before you start'), h('h2', ex.unit.title), h('p.muted', ex.unit.en), UI.guide(ex.unit)),
      passive: true, check: () => ({ ok: true }), reveal() {} };
  });
})(window.RP);
