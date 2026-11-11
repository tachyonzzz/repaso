/* Repaso — exercise families for vocabulary, sentences and short dialogs. */
(function (RP) {
  'use strict';
  const U = RP.util, C = RP.content, E = RP.es, G = RP.gen;

  const bare = s => s.replace(/[¿?¡!.,…]/g, '').replace(/\s+/g, ' ').trim();
  const letters = s => bare(s).replace(/\s/g, '').length;
  const spellable = L => letters(L.esMain) >= 3 && letters(L.esMain) <= 16 && bare(L.esMain).split(' ').length <= 3 && !/[\/#]/.test(L.esMain) && !L.opts.noType;
  const buildable = L => { const n = G.tilesEs(L.esMain).length; return n >= 3 && n <= 8 && !L.opts.noType; };
  const typeable = L => !L.opts.noType;
  const esOpt = x => ({ text: x.es, lang: 'es', say: x.say });
  const enOpt = x => ({ text: x.enShow, lang: 'en' });

  // every accepted Spanish answer for an English prompt, synonyms from other lists included
  function acceptEs(L) {
    let acc = L.esAns.slice();
    L.syn.forEach(function (x) { acc = acc.concat(x.esAns); });
    return acc;
  }

  /* ================= vocabulary ================= */
  G.family('vocab', {
    variants: [
      { id: 'es-en', tier: 1, skill: 'choice',
        build(L) {
          return G.choice({ label: 'What does this mean?', text: L.es, lang: 'es', say: L.say },
            enOpt(L), C.distractors(L, 3).map(enOpt), { explain: L.note });
        } },
      { id: 'en-es', tier: 1, skill: 'choice',
        build(L) {
          return G.choice({ label: 'How do you say this in Spanish?', text: L.enShow, lang: 'en' },
            esOpt(L), C.distractors(L, 3).map(esOpt), { explain: L.note, sayAfter: L.say });
        } },
      { id: 'hear-en', tier: 1, skill: 'listen', listen: true,
        build(L) {
          return G.choice({ label: 'Listen. What does it mean?', audioOnly: true, say: L.say },
            enOpt(L), C.distractors(L, 3).map(enOpt), { after: L.es });
        } },
      { id: 'swatch', tier: 1, skill: 'choice', w: 2, when: L => !!L.sw,
        build(L) {
          return G.choice({ label: 'Which color is this?', swatch: L.sw },
            esOpt(L), C.distractors(L, 3, { filter: x => !!x.sw }).map(esOpt), { after: L.enShow, sayAfter: L.say });
        } },
      { id: 'card', tier: 1, skill: 'card', w: 0.5,
        build(L) {
          const flip = U.chance(0.5);
          return { type: 'card', prompt: { label: 'Flashcard: say the answer in your head, then flip' },
            front: flip ? { text: L.enShow, lang: 'en' } : { text: L.es, lang: 'es', say: L.say },
            back: flip ? { text: L.es, lang: 'es', say: L.say } : { text: L.enShow, lang: 'en' }, note: L.note };
        } },

      { id: 'en-es-close', tier: 2, skill: 'choice',
        build(L) {
          return G.choice({ label: 'Pick the right Spanish. Look closely.', text: L.enShow, lang: 'en' },
            esOpt(L), C.distractors(L, 3, { similar: true }).map(esOpt), { explain: L.note, sayAfter: L.say });
        } },
      { id: 'hear-es', tier: 2, skill: 'listen', listen: true,
        build(L) {
          return G.choice({ label: 'Listen. Which one did you hear?', audioOnly: true, say: L.say },
            { text: L.es, lang: 'es' }, C.distractors(L, 3, { similar: true }).map(x => ({ text: x.es, lang: 'es' })), { after: L.enShow });
        } },
      { id: 'spell', tier: 2, skill: 'spell', when: spellable,
        build(L) {
          return { type: 'spell', prompt: { label: 'Spell it in Spanish', text: L.enShow, lang: 'en' },
            answer: bare(L.esMain), decoys: 2, main: L.esMain, sayAfter: L.say, explain: L.note };
        } },
      { id: 'build', tier: 2, skill: 'build', when: buildable,
        build(L) {
          const tokens = G.tilesEs(L.esMain);
          const others = [];
          L.unit.all.forEach(x => { if (x.type === 'vocab' && x !== L) G.tilesEs(x.esMain).forEach(t => others.push(t)); });
          return { type: 'order', lang: 'es', prompt: { label: 'Build the phrase in Spanish', text: L.enShow, lang: 'en' },
            tokens, decoys: G.decoys(tokens, others, 3), accept: L.esAns.slice(), main: L.esMain, sayAfter: L.say };
        } },
      { id: 'gender', tier: 2, skill: 'choice', w: 0.7, when: L => !!L.art && L.esMain.split(' ').length <= 4,
        build(L) {
          const arts = L.art.pl ? ['los', 'las'] : ['el', 'la'];
          const wrong = arts.filter(a => a !== L.art.art);
          return G.choice({ label: 'Which article goes with this noun?', text: '_____ ' + L.art.noun, lang: 'es', sub: L.enShow },
            { text: L.art.art, lang: 'es' }, wrong.map(a => ({ text: a, lang: 'es' })), { main: L.esMain, sayAfter: L.say, cols: 2 });
        } },
      { id: 'category', tier: 2, skill: 'choice', w: 0.6, when: L => !!L.cat && L.ch.cats.length >= 3,
        build(L) {
          const outsiders = C.vocab.filter(x => x.ch === L.ch && x.cat && x.cat !== L.cat && !x.esAns.some(k => L.cat.keys.has(k)));
          const wrong = [];
          U.shuffle(outsiders).forEach(function (x) {
            if (wrong.length < 3 && !wrong.some(w => C.conflict(w, x))) wrong.push(x);
          });
          if (wrong.length < 2) return null;
          return G.choice({ label: 'Which one belongs in this group?', text: L.cat.label, lang: 'es', sub: L.cat.en },
            esOpt(L), wrong.map(esOpt), { after: L.es + ' = ' + L.enShow, sayAfter: L.say });
        } },
      { id: 'seq', tier: 2, skill: 'choice', w: 1.5,
        when: L => !!L.unit.ordered && L.unit.all.indexOf(L) < L.unit.ordered,
        build(L) {
          const cycle = L.unit.all.slice(0, L.unit.ordered);
          const i = cycle.indexOf(L);
          const forward = U.chance(0.6);
          const target = cycle[(i + (forward ? 1 : cycle.length - 1)) % cycle.length];
          const wrong = U.shuffle(cycle.filter(x => x !== L && x !== target)).slice(0, 3);
          return G.choice({ label: forward ? 'Which one comes right after this?' : 'Which one comes right before this?', text: L.es, lang: 'es', say: L.say },
            esOpt(target), wrong.map(esOpt), { sayAfter: target.say });
        } },

      { id: 'type-es', tier: 3, skill: 'type', when: typeable,
        build(L) {
          return { type: 'type', lang: 'es', prompt: { label: 'Write this in Spanish', text: L.enShow, lang: 'en' },
            accept: acceptEs(L), own: L.esAns, main: L.esMain, sayAfter: L.say, explain: L.note };
        } },
      { id: 'type-en', tier: 3, skill: 'type', w: 0.7,
        build(L) {
          return { type: 'type', lang: 'en', verb: L.kind === 'v', prompt: { label: 'Write this in English', text: L.es, lang: 'es', say: L.say },
            accept: L.enAns.slice(), main: L.en, explain: L.note };
        } },
      { id: 'dictation', tier: 3, skill: 'listen', listen: true, when: typeable,
        build(L) {
          return { type: 'type', lang: 'es', prompt: { label: 'Type what you hear', audioOnly: true, say: L.say },
            accept: L.esAns.slice(), main: L.esMain, after: L.enShow };
        } },
      { id: 'spell-blind', tier: 3, skill: 'spell', w: 0.6, when: spellable,
        build(L) {
          return { type: 'spell', prompt: { label: 'Spell it in Spanish (extra letters included)', text: L.enShow, lang: 'en' },
            answer: bare(L.esMain), decoys: 5, main: L.esMain, sayAfter: L.say };
        } },

      { id: 'type-es-strict', tier: 4, skill: 'type', when: typeable,
        build(L) {
          return { type: 'type', lang: 'es', strict: true, prompt: { label: 'Write this in Spanish. Accents and articles count.', text: L.enShow, lang: 'en' },
            accept: acceptEs(L), own: L.esAns, main: L.esMain, sayAfter: L.say, explain: L.note };
        } },
      { id: 'dictation-strict', tier: 4, skill: 'listen', listen: true, when: typeable,
        build(L) {
          return { type: 'type', lang: 'es', strict: true, prompt: { label: 'Type what you hear. Accents count.', audioOnly: true, say: L.say },
            accept: L.esAns.slice(), main: L.esMain, after: L.enShow };
        } }
    ]
  });

  /* ================= sentences ================= */
  function sentencePool(L) {
    const same = L.unit.all.filter(x => x.type === 'sent' && x !== L);
    if (same.length >= 3) return same;
    return C.all.filter(x => x.type === 'sent' && x.ch === L.ch && x !== L);
  }
  function wrongTranslations(L, n) {
    const out = [], seen = new Set([C.normEn(L.en)]);
    U.shuffle(sentencePool(L)).forEach(function (x) {
      const k = C.normEn(x.en);
      if (out.length < n && !seen.has(k)) { seen.add(k); out.push({ text: x.en, lang: 'en' }); }
    });
    return out;
  }
  function esDecoys(L, tokens, n) {
    let cands = [];
    const opts = clozeOptions(L);
    if (opts) cands = cands.concat(opts);
    const others = [];
    sentencePool(L).forEach(x => G.tilesEs(x.es).forEach(t => others.push(t)));
    const first = G.decoys(tokens, cands, n);
    return first.concat(G.decoys(tokens.concat(first), others, n - first.length));
  }
  function clozeOptions(L) {
    if (!L.cloze) return null;
    if (L.cloze.o) return L.cloze.o;
    const auto = G.verbOptions ? G.verbOptions(L.cloze.w) : null;
    return auto;
  }
  const hasCloze = L => !!L.cloze && !!clozeOptions(L) && !!G.splitCloze(L.es, L.cloze.w);
  const short = L => G.tilesEs(L.es).length <= 8;
  const esAccept = L => [L.es].concat(L.alt);
  const enAccept = L => [L.en].concat(L.enAlt);

  G.family('sent', {
    variants: [
      { id: 's-es-en', tier: 1, skill: 'choice',
        build(L) {
          return G.choice({ label: 'Choose the correct translation', text: L.es, lang: 'es', say: L.say },
            { text: L.en, lang: 'en' }, wrongTranslations(L, 2), { explain: L.why });
        } },
      { id: 's-hear', tier: 1, skill: 'listen', listen: true,
        build(L) {
          return G.choice({ label: 'Listen. What does it mean?', audioOnly: true, say: L.say },
            { text: L.en, lang: 'en' }, wrongTranslations(L, 2), { after: L.es });
        } },
      { id: 's-build-en', tier: 1, skill: 'build',
        build(L) {
          const tokens = G.tilesEn(L.en);
          const others = [];
          sentencePool(L).forEach(x => G.tilesEn(x.en).forEach(t => others.push(t)));
          return { type: 'order', lang: 'en', prompt: { label: 'Translate into English', text: L.es, lang: 'es', say: L.say },
            tokens, decoys: G.decoys(tokens, others, 3), accept: enAccept(L), main: L.en, explain: L.why };
        } },

      { id: 's-build-es', tier: 2, skill: 'build',
        build(L) {
          const tokens = G.tilesEs(L.es);
          return { type: 'order', lang: 'es', prompt: { label: 'Translate into Spanish', text: L.en, lang: 'en' },
            tokens, decoys: esDecoys(L, tokens, 3), accept: esAccept(L), main: L.es, sayAfter: L.say, explain: L.why };
        } },
      { id: 's-cloze', tier: 2, skill: 'choice', w: 1.4, when: hasCloze,
        build(L) {
          const parts = G.splitCloze(L.es, L.cloze.w);
          const opts = clozeOptions(L).filter(o => C.normEs(o) !== C.normEs(parts.word));
          return G.choice({ label: 'Fill in the blank', text: G.blank(parts), lang: 'es', sub: L.en },
            { text: parts.word, lang: 'es' },
            U.shuffle(opts).slice(0, 3).map(o => ({ text: G.matchCase(parts.word, o), lang: 'es' })),
            { main: L.es, sayAfter: L.say, explain: L.why, cols: 2 });
        } },

      { id: 's-hear-build', tier: 3, skill: 'listen', listen: true,
        build(L) {
          const tokens = G.tilesEs(L.es);
          return { type: 'order', lang: 'es', prompt: { label: 'Listen and build what you hear', audioOnly: true, say: L.say },
            tokens, decoys: esDecoys(L, tokens, 2), accept: esAccept(L), main: L.es, after: L.en };
        } },
      { id: 's-cloze-type', tier: 3, skill: 'type', w: 1.4, when: hasCloze,
        build(L) {
          const parts = G.splitCloze(L.es, L.cloze.w);
          return { type: 'type', lang: 'es', grammar: true, frame: { before: parts.before, after: parts.after },
            prompt: { label: 'Type the missing word', sub: L.en }, accept: [parts.word], main: parts.word, full: L.es, sayAfter: L.say, explain: L.why };
        } },
      { id: 's-build-es-hard', tier: 3, skill: 'build',
        build(L) {
          const tokens = G.tilesEs(L.es);
          return { type: 'order', lang: 'es', prompt: { label: 'Translate into Spanish', text: L.en, lang: 'en' },
            tokens, decoys: esDecoys(L, tokens, 6), accept: esAccept(L), main: L.es, sayAfter: L.say, explain: L.why };
        } },

      { id: 's-type-es', tier: 4, skill: 'type', when: short,
        build(L) {
          return { type: 'type', lang: 'es', sentence: true, prompt: { label: 'Translate into Spanish', text: L.en, lang: 'en' },
            accept: esAccept(L), main: L.es, sayAfter: L.say, explain: L.why };
        } },
      { id: 's-dictation', tier: 4, skill: 'listen', listen: true, when: short,
        build(L) {
          return { type: 'type', lang: 'es', sentence: true, prompt: { label: 'Type what you hear', audioOnly: true, say: L.say },
            accept: esAccept(L), main: L.es, after: L.en };
        } },
      { id: 's-fix', tier: 4, skill: 'fix', w: 1.4, when: L => hasCloze(L) && L.cloze.w.split(' ').length === 1,
        build(L) { return G.fixFrom(L.es, L.cloze.w, clozeOptions(L), L.en, L.why); } }
    ]
  });

  /* Error-correction exercise: swap one word for a wrong one. */
  G.fixFrom = function (sentence, word, options, en, why) {
    const tokens = sentence.split(/\s+/);
    const key = C.normEs(word);
    const at = tokens.findIndex(t => C.normEs(t) === key);
    const wrongs = options.filter(o => C.normEs(o) !== key);
    if (at < 0 || !wrongs.length) return null;
    const shown = U.pick(wrongs);
    const lead = /^[¿¡]/.exec(tokens[at]), trail = /[.,;:?!…]+$/.exec(tokens[at]);
    const core = tokens[at].replace(/^[¿¡]/, '').replace(/[.,;:?!…]+$/, '');
    const display = tokens.slice();
    display[at] = (lead ? lead[0] : '') + G.matchCase(core, shown) + (trail ? trail[0] : '');
    const fixes = U.shuffle([core].concat(wrongs.filter(o => o !== shown).slice(0, 2).map(o => G.matchCase(core, o))));
    if (fixes.length < 2) return null;
    return { type: 'fix', skill: 'fix', prompt: { label: 'One word is wrong. Tap it, then choose the fix.', sub: en },
      tokens: display, wrong: at, options: fixes, answer: fixes.indexOf(core), main: sentence, sayAfter: sentence, explain: why };
  };

  /* ================= dialogs ================= */
  function otherDialogs(L) {
    return C.all.filter(x => x.type === 'dialog' && x !== L && x.ch === L.ch && (!L.g || x.g !== L.g));
  }
  G.family('dialog', {
    variants: [
      { id: 'd-reply', tier: 1, skill: 'choice',
        build(L) {
          const wrong = U.uniqBy(U.shuffle(otherDialogs(L)), x => C.normEs(x.a)).filter(x => C.normEs(x.a) !== C.normEs(L.a)).slice(0, 2);
          return G.choice({ label: 'Pick the reply that fits', text: L.q, lang: 'es', say: L.q },
            { text: L.a, lang: 'es' }, wrong.map(x => ({ text: x.a, lang: 'es' })), { after: L.aEn, sayAfter: L.a });
        } },
      { id: 'd-hear', tier: 2, skill: 'listen', listen: true,
        build(L) {
          const wrong = U.uniqBy(U.shuffle(otherDialogs(L)), x => C.normEs(x.a)).filter(x => C.normEs(x.a) !== C.normEs(L.a)).slice(0, 2);
          return G.choice({ label: 'Listen, then pick the reply that fits', audioOnly: true, say: L.q },
            { text: L.a, lang: 'es' }, wrong.map(x => ({ text: x.a, lang: 'es' })), { after: L.q + ' ' + L.a, sayAfter: L.a });
        } },
      { id: 'd-ask', tier: 2, skill: 'choice',
        build(L) {
          const wrong = U.uniqBy(U.shuffle(otherDialogs(L)), x => C.normEs(x.q)).filter(x => C.normEs(x.q) !== C.normEs(L.q)).slice(0, 2);
          return G.choice({ label: 'Which line gets this reply?', text: L.a, lang: 'es', say: L.a },
            { text: L.q, lang: 'es' }, wrong.map(x => ({ text: x.q, lang: 'es' })), { after: L.aEn, sayAfter: L.q });
        } },
      { id: 'd-build', tier: 3, skill: 'build', when: L => G.tilesEs(L.a).length >= 2,
        build(L) {
          const tokens = G.tilesEs(L.a);
          const others = [];
          otherDialogs(L).forEach(x => G.tilesEs(x.a).forEach(t => others.push(t)));
          return { type: 'order', lang: 'es', prompt: { label: 'Build the reply', text: L.q, lang: 'es', say: L.q, sub: 'Say: ' + L.aEn },
            tokens, decoys: G.decoys(tokens, others, 3), accept: [L.a].concat(L.alt), main: L.a, sayAfter: L.a };
        } },
      { id: 'd-type', tier: 4, skill: 'type', when: L => G.tilesEs(L.a).length <= 7,
        build(L) {
          return { type: 'type', lang: 'es', sentence: true, prompt: { label: 'Type the reply', text: L.q, lang: 'es', say: L.q, sub: 'Say: ' + L.aEn },
            accept: [L.a].concat(L.alt), main: L.a, sayAfter: L.a };
        } }
    ]
  });

  /* ================= reading and writing ================= */
  G.family('reading', { variants: [] });
  G.family('writing', { variants: [] });
  // One multiple-choice exercise per comprehension question, all sharing the passage.
  G.readingSteps = function (L) {
    return L.questions.map(function (q, i) {
      const correct = { text: q.options[0], lang: 'en' };
      const ex = G.choice({ label: 'Question ' + (i + 1) + ' of ' + L.questions.length, text: q.q, lang: 'en' },
        correct, q.options.slice(1).map(t => ({ text: t, lang: 'en' })), { explain: q.why || '' });
      ex.passage = { title: L.title, lines: L.lines, glossary: L.glossary || null };
      ex.lid = L.id; ex.tier = 2; ex.skill = 'read'; ex.variant = 'read-q'; ex.fam = 'reading'; ex.untracked = true;
      return ex;
    });
  };
  G.writingStep = function (L) {
    return { type: 'write', lid: L.id, ch: L.ch.id, tier: 4, skill: 'write', variant: 'write', fam: 'writing', untracked: true,
      prompt: { label: 'Write in Spanish', text: L.task, lang: 'en' }, checks: L.checks, min: L.min || 12, model: L.model };
  };
})(window.RP);
