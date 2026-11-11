/* Repaso — exercise families for grammar and skills:
   conj (verb forms), num (numbers), time (the clock), alpha (alphabet),
   groups (sorting into categories), serEstar, agree (adjective endings), dop (object pronouns). */
(function (RP) {
  'use strict';
  const U = RP.util, C = RP.content, E = RP.es, G = RP.gen;
  const vosOn = () => !!RP.store.state.settings.vosotros;
  const es = t => ({ text: t, lang: 'es' });
  const en = t => ({ text: t, lang: 'en' });

  /* ================= conj: present-tense verb forms ================= */
  function unitVerbs(unit) {
    if (unit._verbs) return unit._verbs;
    let vs = (unit.verbs || []).slice();
    (unit.verbsFrom || []).forEach(function (id) {
      const u = C.unitById[unit.ch.id + '.' + id] || C.unitById[id];
      if (!u) throw new Error('verbsFrom: no unit ' + id);
      u.all.filter(L => L.type === 'vocab').forEach(L => vs.push(L.esMain));
    });
    unit._verbs = U.uniq(vs);
    return unit._verbs;
  }
  G.unitVerbs = unitVerbs;
  // the conjugated verb alone ("me levanto"), without any object that follows the infinitive
  const formOf = (inf, p) => E.conj(inf.split(' ')[0], p);
  const tailOf = inf => inf.split(' ').slice(1).join(' ');
  const subjOf = p => U.pick(E.PERSONS[p].subs);
  const enSubj = sub => sub.en.replace(/\s*\(.*\)/, '');
  const personsFor = (unit, keep) => (unit.persons || [0, 1, 2, 3, 4, 5]).filter(p => p !== 4 || vosOn() || p === keep);
  const cellId = (unit, p) => unit.uid + ':p' + p;

  function pickVerb(L, ctx) {
    if (L.inf) return L.inf;
    const vs = unitVerbs(L.unit);
    const last = ctx && ctx.lastVerb;
    const pool = vs.length > 1 && last ? vs.filter(v => v !== last) : vs;
    const v = U.pick(pool);
    if (ctx) ctx.lastVerb = v;
    return v;
  }
  function pickFrame(L, inf) {
    const frames = (L.unit.frames || []).filter(f => (!f.only || f.only.indexOf(L.p) >= 0) && (!L.inf || !f.v || f.v === L.inf));
    if (!frames.length) return null;
    const mine = inf ? frames.filter(f => f.v === inf) : [];
    return U.pick(mine.length ? mine : frames);
  }
  function frameSentence(unit, frame, p) {
    const inf = frame.v || unitVerbs(unit)[0];
    const sub = subjOf(p);
    const form = formOf(inf, p);
    const rest = [tailOf(inf), frame.es || ''].filter(Boolean).join(' ');
    const esText = U.cap(sub.es + ' ' + form + (rest ? ' ' + rest : '')) + '.';
    const enText = U.cap(enSubj(sub) + ' ' + E.enPres(frame.en, p, sub)) + '.';
    return { inf, sub, form, es: esText, en: enText };
  }
  function otherForms(inf, p, n) {
    const forms = [0, 1, 2, 3, 4, 5].filter(q => q !== p && (q !== 4 || vosOn())).map(q => formOf(inf, q));
    return U.shuffle(U.uniq(forms).filter(f => f !== formOf(inf, p))).slice(0, n);
  }
  const hasFrames = L => !!(L.unit.frames && L.unit.frames.length);
  const single = (inf, p) => formOf(inf, p).indexOf(' ') < 0;

  let formIndex = null;
  G.verbOptions = function (word) {
    if (!formIndex) {
      formIndex = new Map();
      const add = function (inf) {
        for (let p = 0; p < 6; p++) { const f = formOf(inf, p); if (!formIndex.has(f)) formIndex.set(f, [inf, p]); }
      };
      ['ser', 'estar', 'tener', 'ir'].forEach(add);
      C.chapters.forEach(ch => ch.units.forEach(function (u) { if (u.gen === 'conj') unitVerbs(u).forEach(add); }));
      C.vocab.forEach(function (L) { if (L.kind === 'v' && /^[\p{L}]+$/u.test(L.esMain)) add(L.esMain); });
    }
    const hit = formIndex.get(C.normEs(word));
    return hit ? otherForms(hit[0], hit[1], 3) : null;
  };

  G.family('conj', {
    cells(unit) {
      if (unit.by === 'verb') {
        const p = unit.person || 0;
        return unitVerbs(unit).map(inf => ({ key: U.slug(inf), label: E.PERSONS[p].subs[0].es + ' ' + formOf(inf, p), sub: inf, inf, p }));
      }
      return (unit.persons || [0, 1, 2, 3, 4, 5]).map(p => ({ key: 'p' + p, label: E.PERSONS[p].label, sub: unit.title, p, vos: p === 4 }));
    },
    variants: [
      { id: 'c-choose', tier: 1, skill: 'choice',
        build(L, ctx) {
          const inf = pickVerb(L, ctx), sub = subjOf(L.p), form = formOf(inf, L.p);
          let wrong = otherForms(inf, L.p, 3);
          if (L.unit.by === 'verb') {
            const reg = E.regularYo(inf.split(' ')[0]);
            wrong = U.uniq([reg.length >= 3 && reg !== form ? reg : formOf(inf, 1), formOf(inf, 2), formOf(inf, 3)]).filter(f => f !== form);
          }
          return G.choice({ label: 'Choose the right verb form', text: sub.es + ' · ' + inf, lang: 'es', sub: G.gloss(inf, L.unit) },
            es(form), wrong.map(es), { main: sub.es + ' ' + form, sayAfter: sub.es + ' ' + form, cols: 2 });
        } },
      { id: 'c-who', tier: 1, skill: 'choice', when: L => L.unit.by !== 'verb',
        build(L, ctx) {
          const inf = pickVerb(L, ctx), form = formOf(inf, L.p);
          const labels = personsFor(L.unit, L.p).filter(p => p !== L.p).map(p => E.PERSONS[p].label);
          return G.choice({ label: 'Who goes with this verb form?', text: form, lang: 'es', say: form, sub: inf + ' · ' + G.gloss(inf, L.unit) },
            es(E.PERSONS[L.p].label), U.shuffle(labels).slice(0, 3).map(es), { cols: 2 });
        } },
      { id: 'c-inf', tier: 1, skill: 'choice', when: L => L.unit.by === 'verb',
        build(L) {
          const others = U.shuffle(unitVerbs(L.unit).filter(v => v !== L.inf)).slice(0, 3);
          return G.choice({ label: 'Which verb does this form come from?', text: E.PERSONS[L.p].subs[0].es + ' ' + formOf(L.inf, L.p), lang: 'es', say: formOf(L.inf, L.p) },
            es(L.inf), others.map(es), { after: G.gloss(L.inf, L.unit), cols: 2 });
        } },

      { id: 'c-frame', tier: 2, skill: 'choice', w: 1.5, when: hasFrames,
        build(L, ctx) {
          const frame = pickFrame(L, L.inf);
          if (!frame) return null;
          const s = frameSentence(L.unit, frame, L.p);
          const parts = G.splitCloze(s.es, s.form);
          if (!parts) return null;
          return G.choice({ label: 'Choose the verb form that fits', text: G.blank(parts), lang: 'es', sub: '(' + s.inf + ') ' + s.en },
            es(parts.word), otherForms(s.inf, L.p, 3).map(f => es(G.matchCase(parts.word, f))), { main: s.es, sayAfter: s.es, cols: 2 });
        } },
      { id: 'c-match', tier: 2, skill: 'match',
        build(L, ctx) {
          if (L.unit.by === 'verb') {
            const vs = [L.inf].concat(U.shuffle(unitVerbs(L.unit).filter(v => v !== L.inf)).slice(0, 4));
            return { type: 'match', prompt: { label: 'Match each verb with its ' + E.PERSONS[L.p].subs[0].es + ' form' },
              lids: vs.map(v => L.unit.uid + ':' + U.slug(v)),
              pairs: vs.map(v => ({ lid: L.unit.uid + ':' + U.slug(v), a: es(v), b: { text: formOf(v, L.p), lang: 'es', say: formOf(v, L.p) } })) };
          }
          const inf = pickVerb(L, ctx);
          let ps = personsFor(L.unit, L.p);
          if (ps.length > 5) ps = [L.p].concat(U.shuffle(ps.filter(p => p !== L.p)).slice(0, 4));
          if (ps.length < 3) return null;
          return { type: 'match', prompt: { label: 'Match each subject with its form of ' + inf },
            lids: ps.map(p => cellId(L.unit, p)),
            pairs: ps.map(p => ({ lid: cellId(L.unit, p), a: es(E.PERSONS[p].subs[0].es), b: { text: formOf(inf, p), lang: 'es', say: formOf(inf, p) } })) };
        } },
      { id: 'c-spell', tier: 2, skill: 'spell', w: 0.7,
        build(L, ctx) {
          const inf = pickVerb(L, ctx);
          if (!single(inf, L.p)) return null;
          const sub = subjOf(L.p), form = formOf(inf, L.p);
          return { type: 'spell', prompt: { label: 'Spell the verb form', text: sub.es + ' · ' + inf, lang: 'es', sub: G.gloss(inf, L.unit) },
            answer: form, decoys: 3, main: sub.es + ' ' + form, sayAfter: sub.es + ' ' + form };
        } },

      { id: 'c-type', tier: 3, skill: 'type', w: 1.5,
        build(L, ctx) {
          const inf = pickVerb(L, ctx), sub = subjOf(L.p), form = formOf(inf, L.p);
          const tail = tailOf(inf), whole = tail ? form + ' ' + tail : form;
          return { type: 'type', lang: 'es', grammar: true, prompt: { label: 'Type the verb form', text: sub.es + ' · ' + inf, lang: 'es', sub: G.gloss(inf, L.unit) },
            accept: U.uniq([form, sub.es + ' ' + form, whole, sub.es + ' ' + whole]), main: form, full: sub.es + ' ' + whole, sayAfter: sub.es + ' ' + whole };
        } },
      { id: 'c-frame-type', tier: 3, skill: 'type', when: hasFrames,
        build(L) {
          const frame = pickFrame(L, L.inf);
          if (!frame) return null;
          const s = frameSentence(L.unit, frame, L.p);
          const parts = G.splitCloze(s.es, s.form);
          if (!parts) return null;
          return { type: 'type', lang: 'es', grammar: true, frame: { before: parts.before, after: parts.after },
            prompt: { label: 'Type the missing verb', sub: '(' + s.inf + ') ' + s.en }, accept: [parts.word], main: parts.word, full: s.es, sayAfter: s.es };
        } },
      { id: 'c-en', tier: 3, skill: 'type', w: 0.8,
        build(L, ctx) {
          const inf = pickVerb(L, ctx), eng = G.engBase(inf, L.unit);
          if (!eng) return null;
          const sub = subjOf(L.p), form = formOf(inf, L.p);
          const full = [form, tailOf(inf)].filter(Boolean).join(' ');
          const accept = [full].concat(E.PERSONS[L.p].subs.map(s => s.es + ' ' + full));
          return { type: 'type', lang: 'es', grammar: true,
            prompt: { label: 'Write it in Spanish', text: enSubj(sub) + ' ' + E.enPres(eng, L.p, sub), lang: 'en', sub: 'subject: ' + sub.es },
            accept, main: sub.es + ' ' + full, sayAfter: sub.es + ' ' + full };
        } },

      { id: 'c-fix', tier: 4, skill: 'fix', when: hasFrames,
        build(L) {
          const frame = pickFrame(L, L.inf);
          if (!frame) return null;
          const s = frameSentence(L.unit, frame, L.p);
          if (s.form.indexOf(' ') >= 0) return null;
          return G.fixFrom(s.es, s.form, [s.form].concat(otherForms(s.inf, L.p, 3)), s.en, '');
        } },
      { id: 'c-table', tier: 4, skill: 'table', when: L => L.unit.by !== 'verb',
        build(L, ctx) {
          const inf = pickVerb(L, ctx);
          const ps = personsFor(L.unit, L.p);
          return { type: 'table', prompt: { label: 'Fill in every form', text: inf, lang: 'es', sub: G.gloss(inf, L.unit) },
            lids: ps.map(p => cellId(L.unit, p)),
            rows: ps.map(p => ({ lid: cellId(L.unit, p), label: E.PERSONS[p].label, accept: [formOf(inf, p)], main: formOf(inf, p) })) };
        } },
      { id: 'c-type-strict', tier: 4, skill: 'type', when: L => L.unit.by === 'verb',
        build(L, ctx) {
          const inf = pickVerb(L, ctx), sub = subjOf(L.p), form = formOf(inf, L.p);
          return { type: 'type', lang: 'es', grammar: true, strict: true, prompt: { label: 'Type the verb form. Accents count.', text: sub.es + ' · ' + inf, lang: 'es', sub: G.gloss(inf, L.unit) },
            accept: [form, sub.es + ' ' + form], main: form, full: sub.es + ' ' + form, sayAfter: sub.es + ' ' + form };
        } }
    ]
  });

  /* ================= num: numbers ================= */
  function nearNums(n, L) {
    const c = new Set();
    const s = String(n);
    if (s.length === 2 && s[0] !== s[1] && s[1] !== '0') c.add(Number(s[1] + s[0]));
    [1, -1, 2, 10, -10].forEach(d => c.add(n + d));
    if (n >= 100) [100, -100].forEach(d => c.add(n + d));
    if (n >= 1000) [1000, -1000].forEach(d => c.add(n + d));
    if (n >= 60 && n < 80) c.add(n >= 70 ? n - 10 : n + 10);
    if (n >= 500 && n < 1e6) c.add(n * 10);
    if (n >= 1000 && n % 10 === 0) c.add(n / 10);
    U.sample(L.nums, 5).forEach(x => c.add(x));
    c.delete(n);
    return U.shuffle(Array.from(c).filter(x => x >= 0 && Number.isInteger(x)));
  }
  const pickNum = L => U.pick(L.nums);
  G.family('num', {
    cells(unit) {
      return unit.sets.map(s => ({ key: s.key, label: s.label, sub: unit.title, nums: s.list || U.range(s.range[0], s.range[1]) }));
    },
    variants: [
      { id: 'n-word', tier: 1, skill: 'choice',
        build(L) {
          const n = pickNum(L);
          return G.choice({ label: 'Which number is this?', text: E.num(n), lang: 'es', say: E.num(n) },
            en(E.digits(n)), nearNums(n, L).slice(0, 3).map(x => en(E.digits(x))), { cols: 2 });
        } },
      { id: 'n-digit', tier: 1, skill: 'choice',
        build(L) {
          const n = pickNum(L);
          return G.choice({ label: 'How do you say this number?', text: E.digits(n), lang: 'en', big: true },
            es(E.num(n)), nearNums(n, L).slice(0, 3).map(x => es(E.num(x))), { sayAfter: E.num(n) });
        } },
      { id: 'n-hear', tier: 1, skill: 'listen', listen: true,
        build(L) {
          const n = pickNum(L);
          return G.choice({ label: 'Listen. Which number did you hear?', audioOnly: true, say: E.num(n) },
            en(E.digits(n)), nearNums(n, L).slice(0, 3).map(x => en(E.digits(x))), { after: E.num(n), cols: 2 });
        } },
      { id: 'n-math', tier: 2, skill: 'choice', when: L => !!L.unit.math,
        build(L) {
          const n = U.pick(L.nums.filter(x => x >= 2));
          if (n == null) return null;
          const a = 1 + U.int(n - 1), b = n - a;
          return G.choice({ label: 'Do the math. Answer in Spanish.', text: E.num(a) + ' + ' + E.num(b), lang: 'es' },
            es(E.num(n)), nearNums(n, L).filter(x => x <= 100).slice(0, 3).map(x => es(E.num(x))),
            { after: E.digits(a) + ' + ' + E.digits(b) + ' = ' + E.digits(n), sayAfter: E.num(n) });
        } },
      { id: 'n-build', tier: 2, skill: 'build',
        build(L) {
          const multi = L.nums.filter(x => E.num(x).split(' ').length >= 2);
          if (!multi.length) return null;
          const n = U.pick(multi), tokens = E.num(n).split(' ');
          const others = [];
          nearNums(n, L).concat(L.nums).forEach(x => E.num(x).split(' ').forEach(t => others.push(t)));
          return { type: 'order', lang: 'es', prompt: { label: 'Build the number in words', text: E.digits(n), lang: 'en', big: true },
            tokens, decoys: G.decoys(tokens, others, 3), accept: [E.num(n)], main: E.num(n), sayAfter: E.num(n) };
        } },
      { id: 'n-spell', tier: 2, skill: 'spell',
        build(L) {
          const one = L.nums.filter(x => E.num(x).indexOf(' ') < 0);
          if (!one.length) return null;
          const n = U.pick(one);
          return { type: 'spell', prompt: { label: 'Spell the number', text: E.digits(n), lang: 'en', big: true }, answer: E.num(n), decoys: 2, main: E.num(n), sayAfter: E.num(n) };
        } },
      { id: 'n-type', tier: 3, skill: 'type',
        build(L) {
          const n = pickNum(L);
          return { type: 'type', lang: 'es', noTypos: true, prompt: { label: 'Write this number in words', text: E.digits(n), lang: 'en', big: true },
            accept: [E.num(n)], main: E.num(n), sayAfter: E.num(n) };
        } },
      { id: 'n-digits', tier: 3, skill: 'type', w: 0.7,
        build(L) {
          const n = pickNum(L);
          return { type: 'type', lang: 'en', numeric: String(n), prompt: { label: 'Write this number in digits', text: E.num(n), lang: 'es', say: E.num(n) },
            accept: [String(n)], main: E.digits(n) };
        } },
      { id: 'n-hear-type', tier: 3, skill: 'listen', listen: true,
        build(L) {
          const n = pickNum(L);
          return { type: 'type', lang: 'en', numeric: String(n), prompt: { label: 'Listen. Type the number in digits.', audioOnly: true, say: E.num(n) },
            accept: [String(n)], main: E.digits(n), after: E.num(n) };
        } },
      { id: 'n-type-strict', tier: 4, skill: 'type',
        build(L) {
          const n = pickNum(L);
          return { type: 'type', lang: 'es', noTypos: true, strict: true, prompt: { label: 'Write this number in words. Accents count.', text: E.digits(n), lang: 'en', big: true },
            accept: [E.num(n)], main: E.num(n), sayAfter: E.num(n) };
        } }
    ]
  });

  /* ================= time: telling time ================= */
  const MINUTES = { punto: [0], cuarto: [15], media: [30], y: [5, 10, 20, 25], menos: [35, 40, 45, 50, 55] };
  function pickTime(L) {
    const t = { h: 2 + U.int(11), m: 0, period: '' };
    if (L.key === 'una') { t.h = 1; t.m = U.pick([0, 15, 30, 10, 20, 5]); }
    else if (L.key === 'periodo') {
      t.period = U.pick(['mañana', 'tarde', 'noche']);
      t.h = t.period === 'mañana' ? 6 + U.int(6) : t.period === 'tarde' ? 1 + U.int(6) : 8 + U.int(4);
      t.m = U.pick([0, 15, 30]);
    } else t.m = U.pick(MINUTES[L.key]);
    return t;
  }
  const digitalOf = t => E.digital(t.h, t.m) + (t.period ? (t.period === 'mañana' ? ' a.m.' : ' p.m.') : '');
  function otherTimes(t) {
    const out = [];
    const add = (h, m) => { h = ((h - 1 + 12) % 12) + 1; if (h !== t.h || m !== t.m) out.push({ h, m, period: t.period }); };
    add(t.h + 1, t.m); add(t.h - 1, t.m);
    [0, 15, 30, 45, 10, 20, 40, 50].forEach(m => add(t.h, m));
    if (t.m && t.m !== 30) { add(t.h, 60 - t.m); add(t.h + 1, 60 - t.m); }
    return U.uniqBy(U.shuffle(out), x => x.h + ':' + x.m);
  }
  const phrase = t => E.clock(t.h, t.m, t.period);
  G.family('time', {
    cells() {
      return [
        { key: 'punto', label: 'En punto', sub: 'On the hour' }, { key: 'cuarto', label: 'Y cuarto', sub: 'Quarter past' },
        { key: 'media', label: 'Y media', sub: 'Half past' }, { key: 'y', label: 'Y + minutos', sub: 'Minutes past' },
        { key: 'menos', label: 'Menos', sub: 'Minutes to the hour' }, { key: 'una', label: 'Es la una', sub: 'One o\'clock uses es' },
        { key: 'periodo', label: 'De la mañana, tarde, noche', sub: 'Morning, afternoon, night' }
      ];
    },
    variants: [
      { id: 't-read', tier: 1, skill: 'choice',
        build(L) {
          const t = pickTime(L), p = phrase(t);
          return G.choice({ label: 'What time is it?', clock: t, text: digitalOf(t), lang: 'en' },
            es(p.text), otherTimes(t).slice(0, 3).map(x => es(phrase(x).text)), { sayAfter: p.text });
        } },
      { id: 't-pick', tier: 1, skill: 'choice',
        build(L) {
          const t = pickTime(L), p = phrase(t);
          return G.choice({ label: 'Which time is this?', text: p.text, lang: 'es', say: p.text },
            en(digitalOf(t)), otherTimes(t).slice(0, 3).map(x => en(digitalOf(x))), { cols: 2 });
        } },
      { id: 't-hear', tier: 1, skill: 'listen', listen: true,
        build(L) {
          const t = pickTime(L), p = phrase(t);
          return G.choice({ label: 'Listen. Which time did you hear?', audioOnly: true, say: p.text },
            en(digitalOf(t)), otherTimes(t).slice(0, 3).map(x => en(digitalOf(x))), { after: p.text, cols: 2 });
        } },
      { id: 't-build', tier: 2, skill: 'build',
        build(L) {
          const t = pickTime(L), p = phrase(t);
          const tokens = G.tilesEs(p.text);
          const pool = ['es', 'son', 'la', 'las', 'y', 'menos', 'cuarto', 'media', 'punto', 'en', 'una', 'dos', 'diez', 'cinco'];
          return { type: 'order', lang: 'es', prompt: { label: 'Build the time in Spanish', clock: t, text: digitalOf(t), lang: 'en' },
            tokens, decoys: G.decoys(tokens, pool, 4), accept: p.accept, main: p.text, sayAfter: p.text };
        } },
      { id: 't-type', tier: 3, skill: 'type',
        build(L) {
          const t = pickTime(L), p = phrase(t);
          return { type: 'type', lang: 'es', noTypos: true, sentence: true, prompt: { label: 'Write the time in Spanish', clock: t, text: digitalOf(t), lang: 'en' },
            accept: p.accept, main: p.text, sayAfter: p.text };
        } },
      { id: 't-digits', tier: 3, skill: 'type', w: 0.6, when: L => L.key !== 'periodo',
        build(L) {
          const t = pickTime(L), p = phrase(t);
          return { type: 'type', lang: 'en', numeric: String(t.h) + String(t.m).padStart(2, '0'), placeholder: '0:00',
            prompt: { label: 'Write this time in digits', text: p.text, lang: 'es', say: p.text }, accept: [E.digital(t.h, t.m)], main: E.digital(t.h, t.m) };
        } },
      { id: 't-hear-type', tier: 4, skill: 'listen', listen: true,
        build(L) {
          const t = pickTime(L), p = phrase(t);
          return { type: 'type', lang: 'es', noTypos: true, sentence: true, prompt: { label: 'Type what you hear', audioOnly: true, say: p.text },
            accept: p.accept, main: p.text, after: digitalOf(t) };
        } },
      { id: 't-type-strict', tier: 4, skill: 'type',
        build(L) {
          const t = pickTime(L), p = phrase(t);
          return { type: 'type', lang: 'es', noTypos: true, strict: true, sentence: true, prompt: { label: 'Write the time in Spanish. Accents count.', clock: t, text: digitalOf(t), lang: 'en' },
            accept: p.accept, main: p.text, sayAfter: p.text };
        } }
    ]
  });

  /* ================= alpha: the alphabet ================= */
  const nameOf = L => L.names[0];
  function letterName(unit, ch) {
    const cell = unit.all.find(x => x.type === 'cell' && x.letter.toLowerCase() === ch.toLowerCase());
    return cell ? cell.names[0] : null;
  }
  const others = (L, n) => U.shuffle(L.unit.all.filter(x => x.type === 'cell' && x !== L)).slice(0, n);
  const wordsWith = L => (L.unit.words || []).filter(w => w.toLowerCase().indexOf(L.letter.toLowerCase()) >= 0);
  G.family('alpha', {
    cells(unit) {
      return unit.letters.map(r => ({ key: U.slug(r[0]) + (r[0] === 'Ñ' ? '-tilde' : ''), label: r[0] + ' = ' + r[1].split(' | ')[0], sub: unit.title, letter: r[0], names: r[1].split(' | ') }));
    },
    variants: [
      { id: 'a-name', tier: 1, skill: 'choice',
        build(L) {
          return G.choice({ label: 'What is this letter called in Spanish?', text: L.letter, lang: 'en', big: true },
            es(nameOf(L)), others(L, 3).map(x => es(nameOf(x))), { sayAfter: nameOf(L), cols: 2 });
        } },
      { id: 'a-letter', tier: 1, skill: 'choice',
        build(L) {
          return G.choice({ label: 'Which letter has this name?', text: nameOf(L), lang: 'es', say: nameOf(L) },
            en(L.letter), others(L, 3).map(x => en(x.letter)), { cols: 2 });
        } },
      { id: 'a-hear', tier: 1, skill: 'listen', listen: true,
        build(L) {
          return G.choice({ label: 'Listen. Which letter did you hear?', audioOnly: true, say: nameOf(L) },
            en(L.letter), others(L, 3).map(x => en(x.letter)), { after: nameOf(L), cols: 2 });
        } },
      { id: 'a-spell', tier: 2, skill: 'build', when: L => wordsWith(L).length > 0,
        build(L) {
          const word = U.pick(wordsWith(L));
          const tokens = word.split('').map(ch => letterName(L.unit, ch));
          if (tokens.some(t => !t)) return null;
          const pool = L.unit.all.filter(x => x.type === 'cell').map(nameOf);
          return { type: 'order', lang: 'es', prompt: { label: 'Spell this word out loud: put the letter names in order', text: word, lang: 'es', big: true },
            tokens, decoys: G.decoys(tokens, pool, 3), accept: [tokens.join(' ')], main: tokens.join(', '), sayAfter: tokens.join(', ') };
        } },
      { id: 'a-type', tier: 3, skill: 'type',
        build(L) {
          return { type: 'type', lang: 'es', grammar: true, prompt: { label: 'Type the Spanish name of this letter', text: L.letter, lang: 'en', big: true },
            accept: L.names, main: L.names.join(' or '), sayAfter: nameOf(L) };
        } }
    ]
  });

  /* ================= groups: which category does it belong to? ================= */
  function buckets(unit) {
    if (unit._buckets) return unit._buckets;
    let b = unit.buckets;
    if (unit.auto === 'gender') {
      b = [{ key: 'el', label: 'el', items: [] }, { key: 'la', label: 'la', items: [] }];
      unit.from.forEach(function (id) {
        C.unitById[unit.ch.id + '.' + id].all.forEach(function (L) {
          if (L.type !== 'vocab' || !L.art || L.art.pl) return;
          b[L.art.art === 'el' ? 0 : 1].items.push([L.art.noun, L.enShow]);
        });
      });
    }
    unit._buckets = b;
    return b;
  }
  const bucketOf = L => buckets(L.unit).find(b => b.key === L.bucket);
  const cellsOf = (unit, pred) => unit.all.filter(x => x.type === 'cell' && (!pred || pred(x)));
  const fill = (tpl, b) => tpl.replace('{b}', b.label);
  G.family('groups', {
    cells(unit) {
      const out = [];
      buckets(unit).forEach(b => b.items.forEach(function (it) {
        const text = Array.isArray(it) ? it[0] : it;
        out.push({ key: b.key + '-' + U.slug(text), label: text, sub: b.label, text, en: Array.isArray(it) ? it[1] : '', bucket: b.key });
      }));
      return out;
    },
    variants: [
      { id: 'g-pick', tier: 1, skill: 'choice',
        build(L) {
          const bs = buckets(L.unit);
          return G.choice({ label: L.unit.q, text: L.text, lang: 'es', say: L.unit.silent ? '' : L.text, sub: L.en },
            es(bucketOf(L).label), bs.filter(b => b.key !== L.bucket).map(b => es(b.label)), { cols: bs.length <= 3 ? bs.length : 2, explain: L.unit.why || '' });
        } },
      { id: 'g-find', tier: 2, skill: 'choice',
        build(L) {
          const wrong = U.shuffle(cellsOf(L.unit, x => x.bucket !== L.bucket)).slice(0, 3);
          if (wrong.length < 2) return null;
          return G.choice({ label: fill(L.unit.find || 'Which one is {b}?', bucketOf(L)) },
            es(L.text), wrong.map(x => es(x.text)), { after: L.en });
        } },
      { id: 'g-sort', tier: 2, skill: 'sort', w: 1.5,
        build(L) { return sortRound(L, 6); } },
      { id: 'g-opp', tier: 2, skill: 'choice', w: 1.5, when: L => !!partnerOf(L),
        build(L) {
          const partner = partnerOf(L);
          const wrong = U.shuffle(cellsOf(L.unit, x => x !== L && x.text !== partner)).slice(0, 3);
          return G.choice({ label: 'Which word is its opposite?', text: L.text, lang: 'es', say: L.text, sub: L.en },
            es(partner), wrong.map(x => es(x.text)));
        } },
      { id: 'g-opp-type', tier: 3, skill: 'type', when: L => !!partnerOf(L) && !/…/.test(partnerOf(L)),
        build(L) {
          const partner = partnerOf(L);
          return { type: 'type', lang: 'es', grammar: true, prompt: { label: 'Type the opposite', text: L.text, lang: 'es', say: L.text, sub: L.en },
            accept: [partner], main: partner, sayAfter: partner };
        } },
      { id: 'g-odd', tier: 3, skill: 'choice',
        build(L) {
          const other = U.shuffle(buckets(L.unit).filter(b => b.key !== L.bucket && b.items.length >= 3))[0];
          if (!other) return null;
          const three = U.shuffle(cellsOf(L.unit, x => x.bucket === other.key)).slice(0, 3);
          return G.choice({ label: fill(L.unit.odd || 'Three of these are {b}. Which one is not?', other) },
            es(L.text), three.map(x => es(x.text)), { after: L.text + ': ' + bucketOf(L).label });
        } },
      { id: 'g-sort-long', tier: 3, skill: 'sort',
        build(L) { return sortRound(L, 9); } }
    ]
  });
  function partnerOf(L) {
    const pairs = L.unit.pairs || [];
    for (let i = 0; i < pairs.length; i++) {
      if (pairs[i][0] === L.text) return pairs[i][1];
      if (pairs[i][1] === L.text) return pairs[i][0];
    }
    return null;
  }
  function sortRound(L, n) {
    const rest = U.shuffle(cellsOf(L.unit, x => x !== L)).slice(0, n - 1);
    const cards = U.shuffle([L].concat(rest));
    if (cards.length < 4) return null;
    return { type: 'sort', prompt: { label: L.unit.q }, lids: cards.map(c => c.id),
      buckets: buckets(L.unit).map(b => ({ key: b.key, label: b.label })),
      cards: cards.map(c => ({ lid: c.id, text: c.text, lang: 'es', sub: c.en, bucket: c.bucket })) };
  }

  /* ================= serEstar ================= */
  const SER = E.forms('ser'), ESTAR = E.forms('estar');
  function swapVerb(form) {
    const k = form.toLowerCase();
    let i = SER.indexOf(k);
    if (i >= 0) return G.matchCase(form, ESTAR[i]);
    i = ESTAR.indexOf(k);
    return i >= 0 ? G.matchCase(form, SER[i]) : null;
  }
  const seCells = (unit, pred) => unit.all.filter(x => x.type === 'cell' && (!pred || pred(x)));
  const seReason = L => U.cap(L.verb) + ' for ' + L.word.toLowerCase() + '. ' + (L.rule || '');
  G.family('serEstar', {
    cells(unit) {
      return unit.cats.map(c => ({ key: c.key, label: c.verb + ': ' + c.word, sub: unit.title, verb: c.verb, word: c.word, letter: c.letter || '', pos: c.pos, rule: c.rule || '', sentences: c.s }));
    },
    variants: [
      { id: 'se-choose', tier: 1, skill: 'choice', w: 2,
        build(L) {
          const s = U.pick(L.sentences), parts = G.splitCloze(s[0], s[2]);
          if (!parts) return null;
          return G.choice({ label: 'Ser or estar? Choose the verb.', text: G.blank(parts), lang: 'es', sub: s[1] },
            es(parts.word), [es(swapVerb(parts.word))], { main: s[0], sayAfter: s[0], explain: seReason(L), cols: 2 });
        } },
      { id: 'se-why', tier: 2, skill: 'choice', when: L => !!L.unit.acro,
        build(L) {
          const s = U.pick(L.sentences);
          const wrong = U.shuffle(U.uniq(seCells(L.unit, x => x.verb === L.verb && x.word !== L.word).map(x => x.word))).slice(0, 3);
          return G.choice({ label: 'Why does this sentence use ' + L.verb + '?', text: s[0], lang: 'es', say: s[0], sub: s[1] },
            en(L.word), wrong.map(en), { explain: seReason(L), cols: 2 });
        } },
      { id: 'se-letter', tier: 2, skill: 'choice', w: 0.6, when: L => !!L.unit.acro && !!L.letter,
        build(L) {
          const word = L.unit.acro[L.verb];
          const shown = word.split('').map((c, i) => (i === L.pos ? '[' + c + ']' : c)).join(' · ');
          const wrong = U.shuffle(U.uniq(seCells(L.unit, x => x.word !== L.word && x.letter !== L.letter).map(x => x.word))).slice(0, 3);
          return G.choice({ label: 'Use ' + L.verb + ' for… what does the marked letter stand for?', text: shown, lang: 'en', big: true },
            en(L.word), wrong.map(en), { explain: seReason(L), cols: 2 });
        } },
      { id: 'se-sort', tier: 2, skill: 'sort',
        build(L) {
          const cellsAll = U.shuffle(seCells(L.unit, x => x !== L)).slice(0, 5);
          const cards = U.shuffle([L].concat(cellsAll)).map(function (c) {
            const s = U.pick(c.sentences), parts = G.splitCloze(s[0], s[2]);
            return { lid: c.id, text: parts ? G.blank(parts) : s[0], lang: 'es', sub: s[1], bucket: c.verb, reveal: s[0] };
          });
          return { type: 'sort', prompt: { label: 'Which verb completes each sentence?' }, lids: cards.map(c => c.lid),
            buckets: [{ key: 'ser', label: 'ser' }, { key: 'estar', label: 'estar' }], cards };
        } },
      { id: 'se-type', tier: 3, skill: 'type', w: 2,
        build(L) {
          const s = U.pick(L.sentences), parts = G.splitCloze(s[0], s[2]);
          if (!parts) return null;
          return { type: 'type', lang: 'es', grammar: true, frame: { before: parts.before, after: parts.after },
            prompt: { label: 'Type the right form of ser or estar', sub: s[1] }, accept: [parts.word], main: parts.word, full: s[0], sayAfter: s[0], explain: seReason(L) };
        } },
      { id: 'se-fix', tier: 4, skill: 'fix',
        build(L) {
          const s = U.pick(L.sentences);
          const wrong = swapVerb(s[2]);
          if (!wrong || s[2].indexOf(' ') >= 0) return null;
          const k = s[2].toLowerCase();
          const set = SER.indexOf(k) >= 0 ? SER : ESTAR;
          const third = U.pick(set.filter((f, i) => f !== k && (i !== 4 || vosOn())));
          return G.fixFrom(s[0], s[2], [s[2], wrong, third], s[1], seReason(L));
        } },
      { id: 'se-type-strict', tier: 4, skill: 'type',
        build(L) {
          const s = U.pick(L.sentences), parts = G.splitCloze(s[0], s[2]);
          if (!parts) return null;
          return { type: 'type', lang: 'es', grammar: true, strict: true, frame: { before: parts.before, after: parts.after },
            prompt: { label: 'Type the right form of ser or estar. Accents count.', sub: s[1] }, accept: [parts.word], main: parts.word, full: s[0], sayAfter: s[0], explain: seReason(L) };
        } }
    ]
  });

  /* ================= agree: adjective endings ================= */
  function adjectives(unit) {
    if (unit._adjs) return unit._adjs;
    const out = [];
    unit.from.forEach(function (id) {
      C.unitById[unit.ch.id + '.' + id].all.forEach(function (L) {
        if (L.type === 'vocab' && L.kind === 'adj') out.push({ L, forms: E.adj(L.opts.adj || L.es.split(',')[0]) });
      });
    });
    unit._adjs = out;
    return out;
  }
  function fakeForm(f) {
    if (/ista$/.test(f)) return f.slice(0, -1) + 'o';
    if (/e$/.test(f)) return f.slice(0, -1) + 'a';
    return f + 'a';
  }
  function agreeCase(L) {
    const all = adjectives(L.unit);
    const inv = L.key === 'inv';
    const adj = U.pick(all.filter(a => !!a.forms.inv === inv));
    const g = inv ? U.pick(['m', 'f']) : L.key;
    const subj = U.pick(L.unit.subjects.filter(s => s.g === g));
    const form = adj.forms[g];
    const wrong = inv ? fakeForm(form) : adj.forms[g === 'm' ? 'f' : 'm'];
    const vw = L.unit.verbWord || 'es';
    return { adj, subj, form, wrong, vw, es: subj.es + ' ' + vw + ' ' + form + '.', en: subj.en + ' is ' + adj.L.enMain + '.' };
  }
  G.family('agree', {
    cells(unit) {
      return [
        { key: 'm', label: 'Masculine: -o', sub: unit.title }, { key: 'f', label: 'Feminine: -a', sub: unit.title },
        { key: 'inv', label: 'No change', sub: unit.title }
      ];
    },
    variants: [
      { id: 'ag-choose', tier: 1, skill: 'choice',
        build(L) {
          const c = agreeCase(L);
          return G.choice({ label: 'Choose the ending that agrees', text: c.subj.es + ' ' + c.vw + ' _____.', lang: 'es', sub: c.adj.L.es + ' = ' + c.adj.L.en },
            es(c.form), [es(c.wrong)], { main: c.es, sayAfter: c.es, after: c.en, cols: 2 });
        } },
      { id: 'ag-sort', tier: 2, skill: 'sort',
        build(L) {
          const all = U.shuffle(adjectives(L.unit));
          const cards = [];
          const cell = k => L.unit.uid + ':' + k;
          all.filter(a => !a.forms.inv).slice(0, 4).forEach(function (a, i) {
            const g = i % 2 ? 'f' : 'm';
            cards.push({ lid: cell(g), text: a.forms[g], lang: 'es', sub: a.L.en, bucket: g });
          });
          all.filter(a => a.forms.inv).slice(0, 2).forEach(a => cards.push({ lid: cell('inv'), text: a.forms.m, lang: 'es', sub: a.L.en, bucket: 'inv' }));
          return { type: 'sort', prompt: { label: 'Who can this adjective describe?' }, lids: U.uniq(cards.map(c => c.lid)),
            buckets: [{ key: 'm', label: 'él' }, { key: 'f', label: 'ella' }, { key: 'inv', label: 'él or ella' }], cards: U.shuffle(cards) };
        } },
      { id: 'ag-type', tier: 3, skill: 'type',
        build(L) {
          const c = agreeCase(L);
          return { type: 'type', lang: 'es', grammar: true, frame: { before: c.subj.es + ' ' + c.vw + ' ', after: '.' },
            prompt: { label: 'Type the adjective with the right ending', sub: '(' + c.adj.L.es + ') ' + c.en }, accept: [c.form], main: c.form, full: c.es, sayAfter: c.es };
        } },
      { id: 'ag-en', tier: 3, skill: 'type', w: 0.7,
        build(L) {
          const c = agreeCase(L);
          const accept = [c.es];
          if (/^(Él|Ella)$/.test(c.subj.es)) accept.push(U.cap(c.vw) + ' ' + c.form + '.');
          c.adj.L.syn.forEach(function (x) { if (x.kind === 'adj') accept.push(c.subj.es + ' ' + c.vw + ' ' + E.adj(x.es.split(',')[0])[c.subj.g] + '.'); });
          return { type: 'type', lang: 'es', sentence: true, grammar: true, prompt: { label: 'Translate into Spanish', text: c.en, lang: 'en' },
            accept, main: c.es, sayAfter: c.es };
        } },
      { id: 'ag-fix', tier: 4, skill: 'fix',
        build(L) {
          const c = agreeCase(L);
          return G.fixFrom(c.es, c.form, [c.form, c.wrong, c.form + (/[aeiou]$/.test(c.form) ? 's' : 'es')], c.en, '');
        } }
    ]
  });

  /* ================= dop: direct object pronouns ================= */
  const ART_TO_PRON = { el: 'lo', la: 'la', los: 'los', las: 'las' };
  function dopNouns(unit) {
    if (unit._nouns) return unit._nouns;
    const skip = new Set(unit.skip || []);
    unit._nouns = C.vocab.filter(L => L.ch === unit.ch && L.art && !skip.has(L.esMain) && L.esMain.split(' ').length <= 3);
    return unit._nouns;
  }
  const isThird = L => !!ART_TO_PRON[L.key === 'lo' ? 'el' : L.key];
  const nounFor = L => U.pick(dopNouns(L.unit).filter(n => ART_TO_PRON[n.art.art] === L.key));
  const dopCells = L => L.unit.all.filter(x => x.type === 'cell' && (!x.vos || vosOn() || x === L));
  G.family('dop', {
    cells(unit) {
      return unit.pronouns.map(p => ({ key: p.key, label: p.key + ' = ' + p.short, sub: unit.title, mean: p.mean, short: p.short, vos: !!p.vos }));
    },
    variants: [
      { id: 'd-mean', tier: 1, skill: 'choice',
        build(L) {
          const wrong = U.shuffle(dopCells(L).filter(x => x !== L)).slice(0, 3);
          return G.choice({ label: 'What can this pronoun mean?', text: L.key, lang: 'es', big: true, say: L.key },
            en(L.mean), wrong.map(x => en(x.mean)));
        } },
      { id: 'd-pron', tier: 1, skill: 'choice',
        build(L) {
          const wrong = U.shuffle(dopCells(L).filter(x => x !== L)).slice(0, 3);
          return G.choice({ label: 'Which pronoun means this?', text: L.short, lang: 'en' },
            es(L.key), wrong.map(x => es(x.key)), { cols: 2, sayAfter: L.key });
        } },
      { id: 'd-replace', tier: 2, skill: 'choice', w: 2, when: isThird,
        build(L) {
          const n = nounFor(L);
          if (!n) return null;
          return G.choice({ label: 'Which pronoun replaces this noun?', text: n.esMain, lang: 'es', say: n.say, sub: n.enShow },
            es(L.key), ['lo', 'la', 'los', 'las'].filter(k => k !== L.key).map(es),
            { cols: 2, explain: n.art.art + ' ' + n.art.noun + ' is ' + (n.art.g === 'm' ? 'masculine' : 'feminine') + ' ' + (n.art.pl ? 'plural' : 'singular') + ', so it becomes ' + L.key + '.' });
        } },
      { id: 'd-match', tier: 2, skill: 'match',
        build(L) {
          const cs = [L].concat(U.shuffle(dopCells(L).filter(x => x !== L)).slice(0, 4));
          return { type: 'match', prompt: { label: 'Match each pronoun with a meaning' }, lids: cs.map(c => c.id),
            pairs: cs.map(c => ({ lid: c.id, a: es(c.key), b: en(c.short) })) };
        } },
      { id: 'd-sort', tier: 2, skill: 'sort', when: isThird,
        build(L) {
          const plural = L.key === 'los' || L.key === 'las';
          const keys = plural ? ['los', 'las'] : ['lo', 'la'];
          const nouns = U.shuffle(dopNouns(L.unit).filter(n => keys.indexOf(ART_TO_PRON[n.art.art]) >= 0)).slice(0, 6);
          if (nouns.length < 4) return null;
          return { type: 'sort', prompt: { label: 'Which pronoun replaces each noun?' },
            lids: U.uniq(nouns.map(n => L.unit.uid + ':' + ART_TO_PRON[n.art.art])),
            buckets: keys.map(k => ({ key: k, label: k })),
            cards: nouns.map(n => ({ lid: L.unit.uid + ':' + ART_TO_PRON[n.art.art], text: n.esMain, lang: 'es', sub: n.enShow, bucket: ART_TO_PRON[n.art.art] })) };
        } },
      { id: 'd-type', tier: 3, skill: 'type',
        build(L) {
          const n = isThird(L) ? nounFor(L) : null;
          return { type: 'type', lang: 'es', grammar: true,
            prompt: n ? { label: 'Type the pronoun that replaces this noun', text: n.esMain, lang: 'es', sub: n.enShow }
              : { label: 'Type the direct object pronoun', text: L.short, lang: 'en' },
            accept: [L.key], main: L.key, sayAfter: L.key };
        } }
    ]
  });
})(window.RP);
