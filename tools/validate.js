/* Repaso content validator (developer tool, not loaded by the app).
   Run:  node tools/validate.js
   It loads the engine without a browser, builds thousands of exercises from every
   learnable, checks that each one is well-formed and that its own correct answer is
   accepted, and lists any Spanish word in the authored sentences that is not on the sheets. */
const fs = require('fs'), path = require('path'), vm = require('vm');
const root = path.join(__dirname, '..');
const files = [
  'js/config.js', 'js/core/util.js', 'js/core/store.js', 'js/core/srs.js', 'js/core/spanish.js', 'js/core/content.js', 'js/core/answer.js',
  'js/core/speech.js', 'js/exercises/gen.js', 'js/exercises/gen-vocab.js', 'js/exercises/gen-grammar.js', 'js/exercises/check.js',
  'js/core/progress.js', 'js/core/session.js', 'js/core/game.js',
  'js/content/ch1.js', 'js/content/ch2.js', 'js/content/ch3.js', 'js/content/ch4.js', 'js/content/ch5.js', 'js/content/ch6.js', 'js/content/map.js'
];
const win = { addEventListener() {}, localStorage: { getItem: () => null, setItem() {}, removeItem() {} } };
win.window = win;
const ctx = vm.createContext({ window: win, document: { addEventListener() {} }, console, setTimeout, clearTimeout });
files.forEach(f => vm.runInContext(fs.readFileSync(path.join(root, f), 'utf8'), ctx, { filename: f }));
const RP = win.RP, U = RP.util, C = RP.content, G = RP.gen, E = RP.es, K = RP.check, S = RP.session, P = RP.progress;
C.finalize();
RP.speech.available = () => true;

let errors = 0;
const fail = (msg) => { errors++; if (errors <= 60) console.log('  ✗ ' + msg); };

/* ---------- 1. inventory ---------- */
console.log('\nInventory');
C.chapters.forEach(function (ch) {
  const n = t => ch.units.reduce((s, u) => s + u.all.filter(L => L.type === t).length, 0);
  console.log('  ' + ch.title + ': ' + ch.units.length + ' units, ' + n('vocab') + ' words/phrases, ' + n('cell') + ' grammar points, ' +
    n('sent') + ' sentences, ' + n('dialog') + ' dialogs, ' + n('reading') + ' readings, ' + n('writing') + ' writing prompts');
});
console.log('  total learnables: ' + C.all.length + ', vocabulary: ' + C.vocab.length);
const ids = new Set(); C.all.forEach(L => { if (ids.has(L.id)) fail('duplicate id ' + L.id); ids.add(L.id); });

/* ---------- 2. every learnable × every tier ---------- */
function validate(ex, where) {
  if (!ex) return fail('no exercise: ' + where);
  const p = ex.prompt || {};
  if (!p.label) fail('no label: ' + where);
  if (ex.type === 'choice') {
    if (!ex.options || ex.options.length < 2) return fail('choice needs 2+ options: ' + where);
    const texts = ex.options.map(o => o.text);
    if (new Set(texts).size !== texts.length) fail('duplicate options [' + texts.join(' | ') + ']: ' + where);
    if (ex.answer < 0 || ex.answer >= ex.options.length) fail('bad answer index: ' + where);
    if (texts.some(t => t == null || t === '' || /undefined|null/.test(String(t)))) fail('empty option: ' + where + ' ' + JSON.stringify(texts));
    if (!p.text && !p.audioOnly && !p.swatch && !p.clock && !/Which|Three/.test(p.label)) fail('choice without prompt: ' + where);
  } else if (ex.type === 'type') {
    if (!ex.accept || !ex.accept.length) return fail('type without accept: ' + where);
    const own = ex.numeric ? ex.numeric : (ex.frame || ex.grammar || ex.strict || ex.lang === 'en') ? ex.accept[0] : ex.main;
    const r = K.type(ex, ex.numeric ? ex.main : own);
    if (!r.ok) fail('own answer rejected "' + own + '" (' + r.kind + '): ' + where);
    if (ex.lang === 'en' && !ex.numeric && C.byId[ex.lid] && C.byId[ex.lid].enMain) { const r2 = K.type(ex, C.byId[ex.lid].enMain); if (!r2.ok) fail('en main rejected "' + C.byId[ex.lid].enMain + '": ' + where); }
  } else if (ex.type === 'order') {
    if (!K.order(ex, ex.tokens).ok) fail('order: tiles do not form an accepted answer [' + ex.tokens.join(' ') + '] vs ' + JSON.stringify(ex.accept) + ': ' + where);
    if (ex.tokens.length < 2) fail('order with <2 tiles: ' + where);
  } else if (ex.type === 'spell') {
    if (!ex.answer || ex.answer.length < 2) fail('spell too short: ' + where);
  } else if (ex.type === 'match') {
    if (!ex.pairs || ex.pairs.length < 3) return fail('match needs 3+ pairs: ' + where);
    if (new Set(ex.pairs.map(q => q.a.text)).size !== ex.pairs.length || new Set(ex.pairs.map(q => q.b.text)).size !== ex.pairs.length) fail('match has duplicate sides: ' + where + ' ' + JSON.stringify(ex.pairs.map(q => [q.a.text, q.b.text])));
    ex.pairs.forEach(q => { if (!C.byId[q.lid]) fail('match lid missing ' + q.lid + ': ' + where); });
  } else if (ex.type === 'sort') {
    const keys = new Set(ex.buckets.map(b => b.key));
    ex.cards.forEach(c => { if (!keys.has(c.bucket)) fail('sort card in unknown bucket: ' + where); if (!C.byId[c.lid]) fail('sort lid missing ' + c.lid); });
    if (ex.cards.length < 4) fail('sort needs 4+ cards: ' + where);
  } else if (ex.type === 'fix') {
    if (ex.wrong < 0 || ex.wrong >= ex.tokens.length) fail('fix index: ' + where);
    if (ex.answer < 0) fail('fix answer missing: ' + where);
    if (ex.options.length < 2) fail('fix needs 2+ options: ' + where);
    if (new Set(ex.options).size !== ex.options.length) fail('fix duplicate options ' + JSON.stringify(ex.options) + ': ' + where);
    const shown = ex.tokens[ex.wrong].replace(/[.,;:?!…¿¡]/g, '');
    if (C.normEs(shown) === C.normEs(ex.options[ex.answer])) fail('fix shows the correct word: ' + where);
  } else if (ex.type === 'table') {
    if (!K.table(ex, ex.rows.map(r => r.main)).ok) fail('table own answers rejected: ' + where);
  } else if (ex.type === 'card') {
    if (!ex.front.text || !ex.back.text) fail('card missing side: ' + where);
  } else fail('unknown type ' + ex.type + ': ' + where);
}
console.log('\nGenerating exercises');
let made = 0; const byType = {}, byVariant = {};
[true, false].forEach(function (tts) {
  [true, false].forEach(function (vos) {
    RP.store.state.settings.vosotros = vos;
    C.all.forEach(function (L) {
      if (L.type === 'reading' || L.type === 'writing') return;
      G.variants(L, { tts }).forEach(function (v) {
        for (let i = 0; i < 4; i++) {
          let ex;
          try { ex = v.build(L, { tts, used: {} }); } catch (e) { fail('THROW ' + v.id + ' on ' + L.id + ': ' + e.message); break; }
          if (!ex) continue;
          made++; byType[ex.type] = (byType[ex.type] || 0) + 1; byVariant[v.id] = (byVariant[v.id] || 0) + 1;
          validate(ex, v.id + ' on ' + L.id);
        }
      });
      for (let t = 1; t <= 4; t++) { if (!G.make(L, t, { tts, used: {} })) fail('G.make returned nothing at tier ' + t + ' for ' + L.id); }
    });
  });
});
console.log('  built ' + made + ' exercises: ' + JSON.stringify(byType));
console.log('  ' + Object.keys(byVariant).length + ' distinct exercise variations in use');
const unused = [];
Object.keys(G.families).forEach(f => G.families[f].variants.forEach(v => { if (!byVariant[v.id]) unused.push(v.id); }));
if (unused.length) console.log('  never produced: ' + unused.join(', '));

/* ---------- 3. sessions ---------- */
console.log('\nSessions');
let sessions = 0, steps = 0;
function run(sess, where) {
  sessions++;
  if (!sess.plans.length) return fail('empty session: ' + where);
  sess.plans.forEach(function (plan) {
    steps++;
    let ex;
    try { ex = S.realize(sess, plan, 0); } catch (e) { return fail('THROW realize in ' + where + ': ' + e.message + '\n' + e.stack.split('\n')[1]); }
    if (!ex) return fail('plan produced nothing in ' + where + ' (' + (plan.L && plan.L.id) + ')');
    if (['intro', 'guide', 'write'].indexOf(ex.type) < 0) validate(ex, where);
  });
}
C.chapters.forEach(function (ch) {
  ch.units.forEach(function (u) {
    if (u.special) { u.all.forEach(L => run(u.special === 'reading' ? S.reading(L) : S.writing(L), u.uid)); return; }
    for (let lv = 1; lv <= 5; lv++) for (let k = 0; k < P.lessonsIn(u); k++) run(S.lesson(u, lv, k), u.uid + ' L' + lv + '.' + k);
    run(S.practice(u), u.uid + ' practice'); run(S.legend(u), u.uid + ' legend');
    if (P.core(u).some(L => L.type === 'vocab')) run(S.flash(u), u.uid + ' flash');
  });
  run(S.mixed([ch]), ch.id + ' mixed'); run(S.chapterReview(ch), ch.id + ' review'); run(S.test(ch), ch.id + ' test');
});
run(S.mixed(C.chapters, 40), 'cumulative');
for (let i = 0; i < 5; i++) { const f = S.final(); if (f.plans.length !== 60) fail('final exam has ' + f.plans.length + ' questions'); run(f, 'final exam'); }
Object.keys(G.SKILLS).forEach(function (sk) {
  if (sk === 'read' || sk === 'write') return;
  const s = S.custom({ chapters: C.chapters.map(c => c.id), skills: [sk], n: 20 });
  if (!s.plans.length) fail('custom session empty for skill ' + sk); else run(s, 'custom ' + sk);
});
let lessons = 0; C.chapters.forEach(ch => ch.units.forEach(u => { if (!u.special) lessons += 5 * P.lessonsIn(u); }));
console.log('  ' + sessions + ' sessions, ' + steps + ' steps realised; ' + lessons + ' level lessons in the course');

/* ---------- map: every country outline must close through shared border points ---------- */
console.log('\nMap');
Object.keys(RP.maps).forEach(function (rid) {
  const R0 = RP.maps[rid];
  const mapBad = R0.check();
  mapBad.forEach(b => fail('map ring (' + rid + '): ' + b));
  R0.countries.forEach(function (c) {
    if (!c.d || /NaN/.test(c.d)) fail('map path broken: ' + rid + ' ' + c.id);
    if (!c.caps.length || !c.names.length) fail('map answers missing: ' + rid + ' ' + c.id);
    if (c.capNames.length !== c.capXY.length) fail('map capital dots and names differ: ' + rid + ' ' + c.id);
    c.capNames.forEach(n => { if (!RP.answer.es(n, c.caps, {}).ok) fail('map capital name not accepted as an answer: ' + rid + ' ' + n); });
    if (!RP.answer.es(c.es, c.names, {}).ok) fail('map country name not accepted: ' + rid + ' ' + c.es);
  });
  console.log('  ' + R0.name + ': ' + R0.countries.length + ' countries, ' + R0.countries.filter(c => c.spanish).length + ' Spanish-speaking, ' + (mapBad.length ? mapBad.length + ' broken rings' : 'all outlines close'));
});

/* ---------- cram sessions: every length builds, refills and realises ---------- */
console.log('\nCram sessions');
S.CRAM.forEach(function (m) {
  const s = S.cram(m);
  let plans = s.plans.slice(), made = 0;
  for (let k = 0; k < 6; k++) plans = plans.concat(s.refill((k + 1) / 7));
  const chs = new Set();
  plans.forEach(function (plan) { const e = S.realize(s, plan, 0); if (!e) fail('cram ' + m + ' plan did not realise'); else made++; if (plan.L) chs.add(plan.L.ch.id); });
  if (m >= 30 && chs.size < C.chapters.length) fail('cram ' + m + ' misses chapters: ' + chs.size);
  console.log('  ' + s.title + ': ' + made + ' questions from ' + chs.size + ' chapters over 7 batches');
});

/* ---------- max review: covers every playable item once, and every plan realises ---------- */
console.log('\nMax review');
(function () {
  RP.store.state.maxRun = null;
  const s = S.max();
  const all = C.all.filter(L => L.type === 'vocab' || L.type === 'cell' || L.type === 'sent' || L.type === 'dialog');
  const want = new Set(all.filter(L => !L.vos || RP.store.state.settings.vosotros).map(L => L.id));
  const got = new Set(s.plans.map(p => p.L.id));
  if (got.size !== s.plans.length) fail('max review repeats an item in its first pass');
  want.forEach(id => { if (!got.has(id)) fail('max review leaves out ' + id); });
  let made = 0;
  s.plans.forEach(function (plan) {
    const e = S.realize(s, plan, 0); if (!e) fail('max plan did not realise: ' + plan.L.id); else made++;
    const e2 = S.realize(s, Object.assign({}, plan, { need: S.MAX_NEED }), 0); if (!e2) fail('max retry did not realise: ' + plan.L.id);
  });
  // resuming rebuilds the same remaining queue
  RP.store.state.maxRun.left = RP.store.state.maxRun.left.slice(100);
  RP.store.state.maxRun.left[0][1] = 2;
  const r = S.max();
  if (r.plans.length !== s.plans.length - 100 || r.done0 !== 100 || r.plans[0].need !== 2) fail('max resume is wrong: ' + r.plans.length + ' / ' + r.done0);
  RP.store.state.maxRun = null;
  console.log('  ' + made + ' items, every one realises, resume rebuilds the queue');
})();

/* ---------- 4. writing models pass their own checklists ---------- */
console.log('\nWriting prompts');
C.all.filter(L => L.type === 'writing').forEach(function (L) {
  const ex = G.writingStep(L);
  const r = K.write(ex, L.model);
  if (!r.ok || r.checks.some(c => !c)) fail('model answer fails its checklist: ' + L.id + ' ' + JSON.stringify(r.checks) + ' words=' + r.words);
  const empty = K.write(ex, 'hola');
  if (empty.ok) fail('checklist passes on a trivial answer: ' + L.id);
});
C.all.filter(L => L.type === 'reading').forEach(function (L) {
  L.questions.forEach(q => { if (new Set(q.options).size !== q.options.length) fail('reading question has duplicate options: ' + L.id); });
});

/* ---------- 5. is every Spanish word in the authored text on the sheets? ---------- */
console.log('\nWord check (authored sentences against the vocabulary sheets)');
const FUNCTION_WORDS = ('un una unos unas el la los las lo del al de a en con sin y o pero no si sí que para por mi mis tu tus su sus muy me te se nos le les ' +
  'es este esta yo tú él ella usted nosotros nosotras vosotros ellos ellas ustedes hay').split(' ');
const allowedUpTo = {};
let acc = new Set(FUNCTION_WORDS.map(w => U.fold(w)));
E.PROPER.forEach(w => acc.add(U.fold(w.toLowerCase())));
for (let n = 0; n <= 100; n++) E.num(n).split(' ').forEach(w => acc.add(U.fold(w)));
C.chapters.forEach(function (ch) {
  if (ch.n >= 2) { [200, 300, 400, 500, 600, 700, 800, 900, 1000, 101, 1000000, 2000000].forEach(n => E.num(n).split(' ').forEach(w => acc.add(U.fold(w)))); ['ser', 'estar'].forEach(v => E.forms(v).forEach(f => acc.add(U.fold(f)))); }
  if (ch.n >= 3) E.forms('tener').forEach(f => acc.add(U.fold(f)));
  if (ch.n >= 4) E.forms('ir').forEach(f => acc.add(U.fold(f)));
  ch.units.forEach(function (u) {
    C.tokens(u.title).forEach(w => acc.add(U.fold(w)));
    u.all.forEach(function (L) {
      if (L.type === 'cell') { C.tokens(L.label || '').forEach(w => acc.add(U.fold(w))); if (L.text) C.tokens(L.text).forEach(w => acc.add(U.fold(w))); return; }
      if (L.type !== 'vocab') return;
      L.esAns.forEach(a => a.split(/[\s\/]+/).forEach(w => acc.add(U.fold(w))));
      if (L.kind === 'v') { const first = L.esMain.split(' ')[0]; if (/(ar|er|ir|ír)(se)?$/.test(first)) for (let p = 0; p < 6; p++) E.conj(first, p).split(' ').forEach(w => acc.add(U.fold(w))); }
    });
    (u.letters || []).forEach(r => r[1].split(' | ').forEach(nm => nm.split(' ').forEach(w => acc.add(U.fold(w)))));
  });
  allowedUpTo[ch.id] = new Set(acc);
});
function known(w, set) {
  if (/^\d/.test(w) || w.length === 0) return true;
  if (set.has(w)) return true;
  if (w.endsWith('s') && set.has(w.slice(0, -1))) return true;
  if (w.endsWith('es') && set.has(w.slice(0, -2))) return true;
  if (w.endsWith('a') && set.has(w.slice(0, -1) + 'o')) return true;
  if (w.endsWith('as') && set.has(w.slice(0, -2) + 'o')) return true;
  if (w.endsWith('os') && set.has(w.slice(0, -2) + 'o')) return true;
  if (w.endsWith('ora') && set.has(w.slice(0, -1))) return true;
  return false;
}
const unknown = {};
function scan(text, ch, where) {
  C.tokens(text).forEach(function (raw) {
    const w = U.fold(raw);
    if (!known(w, allowedUpTo[ch.id])) { const k = ch.id + ': ' + raw; (unknown[k] = unknown[k] || []).push(where); }
  });
}
C.all.forEach(function (L) {
  if (L.type === 'sent') { scan(L.es, L.ch, L.es); L.alt.forEach(a => scan(a, L.ch, a)); if (L.cloze && L.cloze.o) L.cloze.o.forEach(o => scan(o, L.ch, 'option in: ' + L.es)); }
  if (L.type === 'dialog') { scan(L.q, L.ch, L.q); scan(L.a, L.ch, L.a); }
  if (L.type === 'reading') L.lines.forEach(l => scan(l[1], L.ch, 'reading ' + L.id));
  if (L.type === 'writing') scan(L.model, L.ch, 'model ' + L.id);
  if (L.type === 'cell' && L.sentences) L.sentences.forEach(s => scan(s[0], L.ch, s[0]));
});
C.chapters.forEach(ch => ch.units.forEach(u => (u.frames || []).forEach(f => { if (f.es) scan(f.es, ch, 'frame: ' + f.es); })));
const keys = Object.keys(unknown).sort();
if (!keys.length) console.log('  every word is on the sheets (or is a name, number, article or pronoun)');
keys.forEach(k => console.log('  ? ' + k + '   ← ' + unknown[k][0]));

console.log('\n' + (errors ? errors + ' problem(s) found' : 'All checks passed') + '\n');
process.exit(errors ? 1 : 0);
