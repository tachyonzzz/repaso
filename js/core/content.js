/* Repaso — content registry.
   Chapters register plain data (see js/content/ch*.js). finalize() turns every row
   into a "learnable": the unit the learning engine schedules, tracks and builds
   exercises for. Adding a chapter means adding one data file; nothing else changes.

   Row formats
     vocab:    ['el libro', 'book | textbook', { h: 'hint', n: 'note', a: ['extra accepted answers'] }]
               "|" separates alternatives, "(…)" marks an optional part, "alto/a" expands to alto / alta
     sentence: ['Yo soy de México.', 'I am from Mexico.', { c: 'soy', o: ['es', 'eres'], alt: [...], enAlt: [...] }]
     dialog:   ['¿Cómo te llamas?', 'Me llamo Ana.', 'My name is Ana.', { g: 'name' }]
*/
(function (RP) {
  'use strict';
  const U = RP.util, E = RP.es;
  const C = RP.content = {
    chapters: [], chById: {}, unitById: {}, byId: {}, all: [], vocab: [],
    chapter(def) { C.chapters.push(def); }
  };

  /* ---------- normalising answers ---------- */
  const CONTRACTIONS = [
    [/\bi'm\b/g, 'i am'], [/\bit's\b/g, 'it is'], [/\bhow's\b/g, 'how is'], [/\bwhat's\b/g, 'what is'],
    [/\bwhere's\b/g, 'where is'], [/\bwhen's\b/g, 'when is'], [/\bdon't\b/g, 'do not'], [/\bdoesn't\b/g, 'does not'],
    [/\byou're\b/g, 'you are'], [/\bwe're\b/g, 'we are'], [/\bthey're\b/g, 'they are'], [/\bhe's\b/g, 'he is'],
    [/\bshe's\b/g, 'she is'], [/\bthat's\b/g, 'that is'], [/\bisn't\b/g, 'is not'], [/\baren't\b/g, 'are not'],
    [/\bcan't\b/g, 'cannot'], [/\blet's\b/g, 'let us'], [/\bi've\b/g, 'i have']
  ];
  C.normEs = s => String(s).toLowerCase().replace(/[¿?¡!.,;:…"“”«»()\[\]#—–]/g, ' ').replace(/\s+/g, ' ').trim();
  C.normEn = function (s, verb) {
    let t = U.fold(String(s).toLowerCase()).replace(/[’`]/g, "'");
    CONTRACTIONS.forEach(function (c) { t = t.replace(c[0], c[1]); });
    t = t.replace(/\bone's\b/g, ' ').replace(/'/g, '').replace(/[^a-z0-9 ]+/g, ' ');
    t = ' ' + t + ' ';
    t = t.replace(/ (the|a|an|your|my) (?=\S)/g, ' ').replace(/ (the|a|an|your|my) (?=\S)/g, ' ');
    t = t.replace(/\s+/g, ' ').trim();
    if (verb) t = t.replace(/^to /, '');
    return t;
  };

  function optParens(s) {
    const m = /\(([^)]*)\)/.exec(s);
    if (!m) return [s];
    return optParens(s.replace(m[0], ' ')).concat(optParens(s.replace(m[0], ' ' + m[1] + ' ')));
  }
  function genderForms(s) {
    const re = /([\p{L}]+)\/a(?![\p{L}])/gu;
    if (!re.test(s)) return [s];
    const masc = s.replace(re, (_, w) => w);
    const fem = s.replace(re, (_, w) => (/o$/.test(w) ? w.slice(0, -1) + 'a' : w + 'a'));
    return [masc, fem];
  }
  const flat = s => s.replace(/[()]/g, '').replace(/\s+/g, ' ').replace(/\s+([?!.,])/g, '$1').trim();
  C.tokens = s => C.normEs(s).split(' ').filter(Boolean);

  function guessKind(es, unitKind) {
    if (unitKind && unitKind !== 'mixed') return unitKind;
    if (/^(el|la|los|las)\s/i.test(es)) return 'n';
    if (/\/a$/.test(es)) return 'adj';
    return 'word';
  }

  /* ---------- building learnables ---------- */
  function makeVocab(unit, row, cat) {
    const es = row[0], en = row[1], o = row[2] || {};
    const kind = guessKind(es, o.k || unit.kind);
    const esParts = es.split(' | ');
    const esVariants = [];
    esParts.forEach(p => genderForms(p).forEach(g => optParens(g).forEach(v => esVariants.push(v))));
    (o.a || []).forEach(a => esVariants.push(a));
    const esMain = flat(genderForms(esParts[0])[0]);
    const enParts = en.split(' | ');
    const enVariants = [];
    enParts.forEach(p => optParens(p).forEach(v => enVariants.push(v)));
    (o.ea || []).forEach(a => enVariants.push(a));
    const enPlain = en.replace(/ \| /g, ', ');
    const L = {
      type: 'vocab', gen: 'vocab', unit, ch: unit.ch, kind,
      es: es.replace(/ \| /g, ', '), esMain, say: o.say || esMain,
      en: enPlain, enShow: enPlain + (o.h ? ' (' + o.h + ')' : ''), enMain: flat(enParts[0]),
      hint: o.h || '', note: o.n || '', sw: o.sw || '', cat: cat || null,
      esAns: U.uniq(esVariants.map(C.normEs)), enAns: U.uniq(enVariants.map(v => C.normEn(v, kind === 'v'))),
      art: E.article(esMain), opts: o
    };
    L.id = unit.uid + ':' + (o.id || U.slug(esMain) + (o.h ? '-' + U.slug(o.h) : ''));
    return L;
  }
  const SUBJECT = /^(Yo|Tú|Él|Ella|Usted|Nosotros|Nosotras|Vosotros|Vosotras|Ellos|Ellas|Ustedes)\s+(.+)$/;
  function makeSentence(unit, row) {
    const o = row[2] || {};
    const alt = (o.alt || []).slice();
    const m = SUBJECT.exec(row[0]);
    if (m && !o.keepSubject) alt.push(U.cap(m[2]));
    const L = {
      type: 'sent', gen: 'sent', unit, ch: unit.ch, es: row[0], en: row[1], say: row[0],
      alt, enAlt: o.enAlt || [], cloze: o.c ? { w: o.c, o: o.o || null } : null, why: o.why || '', opts: o
    };
    L.id = unit.uid + ':s:' + U.slug(row[0]).slice(0, 48);
    return L;
  }
  function makeDialog(unit, row) {
    const o = row[3] || {};
    const L = {
      type: 'dialog', gen: 'dialog', unit, ch: unit.ch, q: row[0], a: row[1], aEn: row[2],
      qEn: o.qEn || '', g: o.g || '', say: row[0], alt: o.alt || []
    };
    L.id = unit.uid + ':d:' + U.slug(row[0] + ' ' + row[1]).slice(0, 48);
    return L;
  }

  function register(L) {
    if (C.byId[L.id]) {
      let n = 2;
      while (C.byId[L.id + '-' + n]) n++;
      L.id = L.id + '-' + n;
    }
    C.byId[L.id] = L;
    C.all.push(L);
    L.unit.all.push(L);
    return L;
  }

  C.finalize = function () {
    C.chapters.sort((a, b) => a.n - b.n);
    C.chapters.forEach(function (ch) {
      C.chById[ch.id] = ch;
      ch.cats = [];
      // reading and writing live in two automatic practice units
      if (ch.readings && ch.readings.length) {
        ch.units.push({ id: 'lectura', group: 'practice', special: 'reading', title: 'Lectura', en: 'Reading', readings: ch.readings });
      }
      if (ch.writing && ch.writing.length) {
        ch.units.push({ id: 'escritura', group: 'practice', special: 'writing', title: 'Escritura', en: 'Writing', prompts: ch.writing });
      }
      ch.units.forEach(function (unit) {
        unit.ch = ch;
        unit.uid = ch.id + '.' + unit.id;
        unit.all = [];
        C.unitById[unit.uid] = unit;
      });
    });
    // pass 1: vocabulary (grammar cells may refer to it)
    C.chapters.forEach(ch => ch.units.forEach(function (unit) {
      const rows = [];
      if (unit.groups) unit.groups.forEach(g => g.items.forEach(r => rows.push([r, { label: g.label, en: g.en }])));
      (unit.items || []).forEach(r => rows.push([r, null]));
      rows.forEach(function (pair) {
        const catInfo = pair[1] || (unit.kind !== 'phrase' && !unit.nocat ? { label: unit.title, en: unit.en } : null);
        let cat = null;
        if (catInfo) {
          cat = ch.cats.find(c => c.label === catInfo.label);
          if (!cat) { cat = { label: catInfo.label, en: catInfo.en, items: [], keys: new Set() }; ch.cats.push(cat); }
        }
        const L = register(makeVocab(unit, pair[0], cat));
        C.vocab.push(L);
        if (cat) { cat.items.push(L); L.esAns.forEach(k => cat.keys.add(k)); }
      });
    }));
    // pass 2: grammar cells, sentences, dialogs, reading, writing
    C.chapters.forEach(ch => ch.units.forEach(function (unit) {
      if (unit.gen) {
        const fam = RP.gen.families[unit.gen];
        if (!fam) throw new Error('Unknown exercise family "' + unit.gen + '" in ' + unit.uid);
        fam.cells(unit).forEach(function (cell) {
          register(Object.assign({ type: 'cell', gen: unit.gen, unit, ch, id: unit.uid + ':' + cell.key }, cell));
        });
      }
      (unit.sentences || []).forEach(r => register(makeSentence(unit, r)));
      (unit.dialogs || []).forEach(r => register(makeDialog(unit, r)));
      (unit.readings || []).forEach(function (r, i) {
        register(Object.assign({ type: 'reading', gen: 'reading', unit, ch, id: unit.uid + ':' + (r.id || i) }, r));
      });
      (unit.prompts || []).forEach(function (r, i) {
        register(Object.assign({ type: 'writing', gen: 'writing', unit, ch, id: unit.uid + ':' + (r.id || i) }, r));
      });
      unit.core = unit.all.filter(L => L.type === 'vocab' || L.type === 'cell');
      unit.extra = unit.all.filter(L => L.type === 'sent' || L.type === 'dialog');
      if (!unit.core.length && !unit.special) { unit.core = unit.extra; unit.extra = []; }
      unit.count = unit.core.length;
    }));
    // synonym index: same English meaning + same hint -> any of those Spanish answers is accepted
    const enIdx = new Map();
    C.vocab.forEach(L => L.enAns.forEach(function (k) {
      const key = k + '|' + L.hint;
      if (!enIdx.has(key)) enIdx.set(key, []);
      enIdx.get(key).push(L);
    }));
    C.vocab.forEach(function (L) {
      const set = new Set();
      L.enAns.forEach(k => (enIdx.get(k + '|' + L.hint) || []).forEach(x => { if (x !== L) set.add(x); }));
      L.syn = Array.from(set);
    });
    C.knownEs = new Set();
    C.vocab.forEach(L => L.esAns.forEach(k => C.knownEs.add(U.fold(k))));
    C.knownEn = new Set();
    C.vocab.forEach(L => L.enAns.forEach(k => C.knownEn.add(k)));
  };

  /* ---------- lookups ---------- */
  const overlap = (a, b) => a.some(x => b.indexOf(x) >= 0);
  C.conflict = function (a, b) {
    if (a === b) return true;
    if (a.type !== 'vocab' || b.type !== 'vocab') return false;
    return overlap(a.esAns, b.esAns) || overlap(a.enAns, b.enAns) || a.enShow === b.enShow || a.es === b.es;
  };
  /* Pick n wrong answers for L. Prefers the same unit and the same kind of word, never picks
     a synonym, and never returns two options that would look identical. */
  C.distractors = function (L, n, opts) {
    opts = opts || {};
    const picked = [];
    const ok = x => x.type === 'vocab' && !C.conflict(L, x) && !picked.some(p => C.conflict(p, x)) && (!opts.filter || opts.filter(x));
    const tiers = [];
    const sameUnit = L.unit.all.filter(x => x.type === 'vocab');
    tiers.push(sameUnit.filter(x => x.kind === L.kind && (!L.cat || x.cat === L.cat)));
    tiers.push(sameUnit.filter(x => x.kind === L.kind));
    tiers.push(sameUnit);
    const chVocab = C.vocab.filter(x => x.ch === L.ch);
    tiers.push(chVocab.filter(x => x.kind === L.kind));
    tiers.push(C.vocab.filter(x => x.kind === L.kind && x.ch.n <= L.ch.n));
    tiers.push(chVocab);
    tiers.push(C.vocab);
    for (let t = 0; t < tiers.length && picked.length < n; t++) {
      let cands = tiers[t].filter(ok);
      if (opts.similar) {
        const key = U.fold(L.esMain.toLowerCase());
        cands = cands.map(x => [U.lev(key, U.fold(x.esMain.toLowerCase())) + U.random(), x]).sort((a, b) => a[0] - b[0]).map(p => p[1]);
      } else cands = U.shuffle(cands);
      for (let i = 0; i < cands.length && picked.length < n; i++) if (ok(cands[i])) picked.push(cands[i]);
    }
    return picked;
  };

  C.scope = function (chapterIds) {
    const set = new Set(chapterIds);
    return C.all.filter(L => set.has(L.ch.id));
  };
  C.units = function (ch, group) { return ch.units.filter(u => !group || u.group === group); };
  C.coreOf = function (Ls) { return Ls.filter(L => L.type === 'vocab' || L.type === 'cell'); };
  C.isWord = L => L.type === 'vocab';
  // text to show when listing a learnable (word lists, mistake lists)
  C.label = function (L) {
    if (L.type === 'vocab') return { es: L.es, en: L.enShow };
    if (L.type === 'sent') return { es: L.es, en: L.en };
    if (L.type === 'dialog') return { es: L.q + ' ' + L.a, en: L.aEn };
    if (L.type === 'cell') return { es: L.label, en: L.sub || L.unit.en };
    return { es: L.title || L.id, en: '' };
  };
})(window.RP);
