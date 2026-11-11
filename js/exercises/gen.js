/* Repaso — exercise generator registry.
   A "family" knows how to turn one learnable into many different exercises.
   Each variant declares a tier:
     1 recognise (pick it out)   2 cued recall (tiles, spelling, context)
     3 free recall (type it)     4 apply (strict typing, error fixing, full tables)
   To add an exercise type: register a variant here and a widget in widgets.js. */
(function (RP) {
  'use strict';
  const U = RP.util, C = RP.content, E = RP.es;
  const G = RP.gen = { families: {} };

  G.family = function (name, def) {
    def.name = name;
    def.variants = def.variants || [];
    def.cells = def.cells || function () { return []; };
    G.families[name] = def;
  };

  G.SKILLS = {
    choice: 'Multiple choice', listen: 'Listening', spell: 'Spelling', build: 'Sentence building',
    type: 'Typing', card: 'Flashcards', match: 'Matching', sort: 'Sorting', fix: 'Error correction',
    table: 'Verb tables', read: 'Reading', write: 'Writing'
  };

  function usable(v, L, ctx) {
    if (v.listen && !ctx.tts) return false;
    if (v.id === 'card' && ctx.noCards) return false;
    if (v.when && !v.when(L, ctx)) return false;
    return true;
  }
  G.variants = function (L, ctx) {
    const fam = G.families[L.gen];
    return fam ? fam.variants.filter(v => usable(v, L, ctx || {})) : [];
  };

  /* Build one exercise for learnable L at (or as near as possible to) the requested tier. */
  G.make = function (L, tier, ctx) {
    ctx = ctx || {};
    const fam = G.families[L.gen];
    if (!fam) return null;
    let vs = G.variants(L, ctx);
    if (ctx.skills) {
      const filtered = vs.filter(v => ctx.skills.has(v.skill));
      if (filtered.length) vs = filtered;
    }
    if (ctx.only) {
      const filtered = vs.filter(v => ctx.only.indexOf(v.id) >= 0);
      if (filtered.length) vs = filtered;
    }
    if (!vs.length) return null;
    const tiers = U.uniq(vs.map(v => v.tier)).sort();
    let t = tier;
    if (tiers.indexOf(t) < 0) {
      const lower = tiers.filter(x => x < t);
      t = lower.length ? lower[lower.length - 1] : tiers[0];
    }
    const used = (ctx.used && ctx.used[L.id]) || [];
    const weighted = list => list.map(v => [Math.pow(U.random(), 1 / (v.w || 1)), v]).sort((a, b) => b[0] - a[0]).map(p => p[1]);
    const atTier = vs.filter(v => v.tier === t);
    const order = weighted(atTier.filter(v => used.indexOf(v.id) < 0))
      .concat(weighted(atTier.filter(v => used.indexOf(v.id) >= 0)))
      .concat(weighted(vs.filter(v => v.tier !== t)).sort((a, b) => Math.abs(a.tier - t) - Math.abs(b.tier - t)));
    for (let i = 0; i < order.length; i++) {
      const v = order[i];
      const ex = v.build(L, ctx);
      if (!ex) continue;
      ex.lid = ex.lid || L.id;
      ex.tier = v.tier;
      ex.variant = v.id;
      ex.skill = v.skill || 'choice';
      ex.fam = fam.name;
      if (ctx.used) ctx.used[L.id] = used.concat(v.id).slice(-5);
      return ex;
    }
    // a format filter can leave only variants that do not apply to this item: fall back to any format
    if (ctx.skills || ctx.only) return G.make(L, tier, Object.assign({}, ctx, { skills: null, only: null }));
    return null;
  };

  /* ---------- shared builders ---------- */
  G.choice = function (prompt, correct, wrongs, extra) {
    const seen = new Set([correct.text]);
    const rest = [];
    wrongs.forEach(function (w) {
      if (!w || seen.has(w.text)) return;
      seen.add(w.text); rest.push(w);
    });
    if (!rest.length) return null;
    const all = U.shuffle([Object.assign({ _ok: true }, correct)].concat(rest.slice(0, 3)));
    const answer = all.findIndex(o => o._ok);
    all.forEach(o => { delete o._ok; });
    return Object.assign({ type: 'choice', prompt, options: all, answer }, extra || {});
  };

  // A matching round over several vocabulary learnables (each pair credits its own learnable).
  G.match = function (Ls, ctx, dir) {
    const picked = [];
    U.shuffle(Ls).forEach(function (L) {
      if (picked.length >= 5 || L.type !== 'vocab') return;
      if (picked.some(p => C.conflict(p, L))) return;
      picked.push(L);
    });
    if (picked.length < 3) return null;
    return {
      type: 'match', skill: 'match', tier: 1, variant: 'match', fam: 'vocab',
      prompt: { label: 'Match each word with its meaning' },
      lids: picked.map(L => L.id),
      pairs: picked.map(L => ({ lid: L.id, a: { text: L.es, lang: 'es', say: L.say }, b: { text: L.enShow, lang: 'en' } }))
    };
  };

  /* ---------- tiles ---------- */
  G.tilesEs = function (s) {
    const raw = String(s).replace(/[¿?¡!.,;:…—"“”]/g, ' ').split(/\s+/).filter(Boolean);
    if (raw.length && !E.PROPER.has(raw[0])) raw[0] = raw[0].toLowerCase();
    return raw;
  };
  G.tilesEn = function (s) {
    const raw = String(s).replace(/[?!.,;:…—"“”]/g, ' ').split(/\s+/).filter(Boolean);
    if (raw.length && !E.PROPER.has(raw[0])) raw[0] = raw[0].toLowerCase();
    return raw;
  };
  G.decoys = function (tokens, candidates, n) {
    const have = new Set(tokens.map(t => U.fold(t.toLowerCase())));
    const out = [];
    U.shuffle(candidates).forEach(function (c) {
      const k = U.fold(String(c).toLowerCase());
      if (!k || have.has(k) || out.length >= n) return;
      have.add(k); out.push(c);
    });
    return out;
  };

  /* ---------- cloze ---------- */
  const escapeRe = s => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  G.splitCloze = function (sentence, word) {
    const re = new RegExp('(^|[\\s¿¡(])(' + escapeRe(word) + ')(?=[\\s.,;:?!…)]|$)', 'i');
    const m = re.exec(sentence);
    if (!m) return null;
    const at = m.index + m[1].length;
    return { before: sentence.slice(0, at), word: sentence.slice(at, at + m[2].length), after: sentence.slice(at + m[2].length) };
  };
  G.blank = parts => (parts.before + '_____' + parts.after).replace(/\s+/g, ' ').trim();
  const matchCase = (model, word) => (model && model[0] !== model[0].toLowerCase() ? U.cap(word) : word);
  G.matchCase = matchCase;

  /* ---------- verb glosses ---------- */
  G.gloss = function (inf, unit) {
    if (unit && unit.gloss && unit.gloss[inf]) return unit.gloss[inf];
    const hits = C.vocab.filter(L => L.kind === 'v' && L.esMain === inf);
    if (!hits.length) return '';
    const same = unit ? hits.find(L => L.ch === unit.ch) : null;
    return (same || hits[0]).en;
  };
  // English base form usable in "she ___s": only for simple "to verb (object)" glosses
  G.engBase = function (inf, unit) {
    if (unit && unit.eng && unit.eng[inf] !== undefined) return unit.eng[inf];
    const g = G.gloss(inf, unit).split(',')[0].trim();
    if (!/^to [a-z]+( [a-z]+){0,3}$/.test(g)) return '';
    if (/\b(be|must|should|able|one)\b/.test(g)) return '';
    return g.replace(/^to /, '');
  };
})(window.RP);
