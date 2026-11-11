/* Repaso — Spanish language helpers: numbers, clock times, present-tense conjugation,
   noun articles and adjective forms. These apply standard rules to the words on the
   chapter sheets, so drills can be generated instead of typed out one by one. */
(function (RP) {
  'use strict';
  const U = RP.util;
  const E = RP.es = {};

  /* ---------- numbers ---------- */
  const ONES = ['cero', 'uno', 'dos', 'tres', 'cuatro', 'cinco', 'seis', 'siete', 'ocho', 'nueve', 'diez',
    'once', 'doce', 'trece', 'catorce', 'quince', 'dieciséis', 'diecisiete', 'dieciocho', 'diecinueve',
    'veinte', 'veintiuno', 'veintidós', 'veintitrés', 'veinticuatro', 'veinticinco', 'veintiséis',
    'veintisiete', 'veintiocho', 'veintinueve'];
  const TENS = { 30: 'treinta', 40: 'cuarenta', 50: 'cincuenta', 60: 'sesenta', 70: 'setenta', 80: 'ochenta', 90: 'noventa' };
  const HUND = { 100: 'ciento', 200: 'doscientos', 300: 'trescientos', 400: 'cuatrocientos', 500: 'quinientos',
    600: 'seiscientos', 700: 'setecientos', 800: 'ochocientos', 900: 'novecientos' };

  function under100(n) {
    if (n < 30) return ONES[n];
    const t = Math.floor(n / 10) * 10, o = n % 10;
    return o ? TENS[t] + ' y ' + ONES[o] : TENS[t];
  }
  function under1000(n) {
    if (n < 100) return under100(n);
    if (n === 100) return 'cien';
    const h = Math.floor(n / 100) * 100, r = n % 100;
    return r ? HUND[h] + ' ' + under100(r) : HUND[h];
  }
  // "uno" shortens before mil / millones: veintiún mil, treinta y un mil
  function apocope(s) { return s.replace(/veintiuno$/, 'veintiún').replace(/uno$/, 'un'); }

  E.num = function (n) {
    if (n < 1000) return under1000(n);
    if (n < 1e6) {
      const k = Math.floor(n / 1000), r = n % 1000;
      const head = k === 1 ? 'mil' : apocope(under1000(k)) + ' mil';
      return r ? head + ' ' + under1000(r) : head;
    }
    const m = Math.floor(n / 1e6), rest = n % 1e6;
    const head = m === 1 ? 'un millón' : apocope(under1000(m)) + ' millones';
    return rest ? head + ' ' + E.num(rest) : head;
  };
  // Spanish-style digits, as printed on the sheet: 1.500, 2.000.000
  E.digits = n => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, '.');

  /* ---------- clock ---------- */
  // h: 1-12, m: 0-59, period: 'mañana' | 'tarde' | 'noche' | undefined
  E.clock = function (h, m, period) {
    const hourWord = x => (x === 1 ? 'la una' : 'las ' + E.num(x));
    const verb = x => (x === 1 ? 'Es' : 'Son');
    const tail = period ? ' de la ' + period : '';
    const accept = [];
    let text;
    if (m === 0) {
      text = verb(h) + ' ' + hourWord(h) + ' en punto';
      accept.push(verb(h) + ' ' + hourWord(h));
    } else if (m <= 30) {
      const min = m === 15 ? 'cuarto' : m === 30 ? 'media' : E.num(m);
      text = verb(h) + ' ' + hourWord(h) + ' y ' + min;
      if (m === 15 || m === 30) accept.push(verb(h) + ' ' + hourWord(h) + ' y ' + E.num(m));
    } else {
      const nh = h === 12 ? 1 : h + 1, left = 60 - m;
      text = verb(nh) + ' ' + hourWord(nh) + ' menos ' + (left === 15 ? 'cuarto' : E.num(left));
      if (left === 15) accept.push(verb(nh) + ' ' + hourWord(nh) + ' menos quince');
      accept.push(verb(h) + ' ' + hourWord(h) + ' y ' + E.num(m));
    }
    return { text: text + tail, accept: [text].concat(accept).map(a => a + tail) };
  };
  E.digital = (h, m) => h + ':' + String(m).padStart(2, '0');

  /* ---------- present-tense conjugation ---------- */
  E.PERSONS = [
    { key: 'yo', label: 'yo', subs: [{ es: 'yo', en: 'I' }] },
    { key: 'tu', label: 'tú', subs: [{ es: 'tú', en: 'you' }] },
    { key: 'el', label: 'él / ella / usted', subs: [{ es: 'él', en: 'he', g: 'm', third: true }, { es: 'ella', en: 'she', g: 'f', third: true }, { es: 'usted', en: 'you (formal)' }] },
    { key: 'nos', label: 'nosotros / nosotras', subs: [{ es: 'nosotros', en: 'we' }, { es: 'nosotras', en: 'we' }] },
    { key: 'vos', label: 'vosotros / vosotras', subs: [{ es: 'vosotros', en: 'you all (Spain)' }] },
    { key: 'ellos', label: 'ellos / ellas / ustedes', subs: [{ es: 'ellos', en: 'they' }, { es: 'ellas', en: 'they' }, { es: 'ustedes', en: 'you all' }] }
  ];
  const END = {
    ar: ['o', 'as', 'a', 'amos', 'áis', 'an'],
    er: ['o', 'es', 'e', 'emos', 'éis', 'en'],
    ir: ['o', 'es', 'e', 'imos', 'ís', 'en']
  };
  const REFLEXIVE = ['me', 'te', 'se', 'nos', 'os', 'se'];
  const FULL = {
    ser: ['soy', 'eres', 'es', 'somos', 'sois', 'son'],
    estar: ['estoy', 'estás', 'está', 'estamos', 'estáis', 'están'],
    ir: ['voy', 'vas', 'va', 'vamos', 'vais', 'van'],
    dar: ['doy', 'das', 'da', 'damos', 'dais', 'dan'],
    ver: ['veo', 'ves', 've', 'vemos', 'veis', 'ven'],
    'oír': ['oigo', 'oyes', 'oye', 'oímos', 'oís', 'oyen'],
    'reír': ['río', 'ríes', 'ríe', 'reímos', 'reís', 'ríen'],
    'sonreír': ['sonrío', 'sonríes', 'sonríe', 'sonreímos', 'sonreís', 'sonríen'],
    esquiar: ['esquío', 'esquías', 'esquía', 'esquiamos', 'esquiáis', 'esquían']
  };
  const YO = { hacer: 'hago', poner: 'pongo', salir: 'salgo', traer: 'traigo', valer: 'valgo',
    tener: 'tengo', venir: 'vengo', decir: 'digo', seguir: 'sigo', escoger: 'escojo' };
  const STEM = {
    cerrar: 'ie', comenzar: 'ie', empezar: 'ie', entender: 'ie', pensar: 'ie', preferir: 'ie', perder: 'ie',
    querer: 'ie', sentir: 'ie', tener: 'ie', venir: 'ie', despertar: 'ie', divertir: 'ie',
    decir: 'i', pedir: 'i', repetir: 'i', seguir: 'i', servir: 'i', vestir: 'i',
    almorzar: 'ue', costar: 'ue', devolver: 'ue', dormir: 'ue', encontrar: 'ue', poder: 'ue',
    recordar: 'ue', volver: 'ue', acostar: 'ue', jugar: 'u>ue'
  };
  const CHANGE = { ie: ['e', 'ie'], i: ['e', 'i'], ue: ['o', 'ue'], 'u>ue': ['u', 'ue'] };

  function changeStem(stem, kind) {
    const m = CHANGE[kind];
    const i = stem.lastIndexOf(m[0]);
    return i < 0 ? stem : stem.slice(0, i) + m[1] + stem.slice(i + 1);
  }

  E.verb = function (inf) {
    const words = inf.trim().split(/\s+/);
    let base = words[0];
    let refl = false;
    if (/(ar|er|ir|ír)se$/.test(base)) { refl = true; base = base.slice(0, -2); }
    return { inf, base, rest: words.slice(1).join(' '), refl, cls: U.fold(base.slice(-2)), stem: STEM[base] || '' };
  };
  E.conj = function (inf, p) {
    const v = E.verb(inf);
    let form;
    if (FULL[v.base]) form = FULL[v.base][p];
    else if (p === 0 && YO[v.base]) form = YO[v.base];
    else {
      let stem = v.base.slice(0, -2);
      if (v.stem && p !== 3 && p !== 4) stem = changeStem(stem, v.stem);
      form = stem + END[v.cls][p];
    }
    if (v.refl) form = REFLEXIVE[p] + ' ' + form;
    return v.rest ? form + ' ' + v.rest : form;
  };
  E.forms = inf => [0, 1, 2, 3, 4, 5].map(p => E.conj(inf, p));
  // What a student would write if the verb were perfectly regular (used as a tempting wrong answer).
  E.regularYo = function (inf) {
    const v = E.verb(inf);
    return v.base.slice(0, -2) + 'o';
  };

  /* ---------- English helpers for generated translations ---------- */
  const EN_BE = ['am', 'are', 'is', 'are', 'are', 'are'];
  E.en3 = function (phrase) {
    const parts = phrase.split(' ');
    let w = parts[0];
    const irregular = { be: 'is', have: 'has', do: 'does', go: 'goes' };
    if (irregular[w]) w = irregular[w];
    else if (/(s|sh|ch|x|z|o)$/.test(w)) w += 'es';
    else if (/[^aeiou]y$/.test(w)) w = w.slice(0, -1) + 'ies';
    else w += 's';
    parts[0] = w;
    return parts.join(' ');
  };
  // enPres('study in the library', person, subject) -> "studies in the library"
  E.enPres = function (phrase, p, sub) {
    const third = !!(sub && sub.third);
    if (/^be\b/.test(phrase)) return (third ? 'is' : EN_BE[p]) + phrase.slice(2);
    return third ? E.en3(phrase) : phrase;
  };
  E.enBe = (p, sub) => (sub && sub.third ? 'is' : EN_BE[p]);

  /* ---------- nouns and adjectives ---------- */
  E.article = function (es) {
    const m = /^(el|la|los|las)\s+(.+)$/i.exec(es.trim());
    if (!m) return null;
    const art = m[1].toLowerCase();
    return { art, noun: m[2], g: art === 'el' || art === 'los' ? 'm' : 'f', pl: art === 'los' || art === 'las' };
  };
  // 'alto/a' -> { m: 'alto', f: 'alta' }; 'trabajador/a' -> trabajador / trabajadora; 'joven' -> same
  E.adj = function (es) {
    const m = /^(.+?)\/a$/.exec(es.trim());
    if (!m) return { m: es.trim(), f: es.trim(), inv: true };
    const stem = m[1];
    return /o$/.test(stem) ? { m: stem, f: stem.slice(0, -1) + 'a' } : { m: stem, f: stem + 'a' };
  };
  // "de el" -> "del", "a el" -> "al"
  E.contract = s => s.replace(/\bde el\b/g, 'del').replace(/\ba el\b/g, 'al');

  // Words that keep their capital when a sentence is cut into tiles.
  E.PROPER = new Set(['Ana', 'Carlos', 'María', 'Luisa', 'Diego', 'Sofía', 'Luis', 'Marcos', 'Elena', 'Daniel', 'Pablo',
    'Carmen', 'Jorge', 'García', 'López', 'Ruiz', 'Santa', 'Costa', 'Mesa', 'California', 'México', 'Colombia', 'Perú',
    'Cuba', 'Chile', 'Argentina', 'Bolivia', 'Ecuador', 'Guatemala', 'Honduras', 'Nicaragua', 'Panamá', 'Paraguay',
    'Uruguay', 'Venezuela', 'Rica', 'Puerto', 'Rico', 'Salvador', 'Estados', 'Unidos', 'República', 'Dominicana',
    'Guinea', 'Ecuatorial', 'Navidad', 'Nochebuena', 'Nochevieja', 'Pascua', 'Año', 'Nuevo', 'Día', 'Independencia',
    'Madre', 'Padre', 'Muertos', 'Brujas', 'Enamorados', 'Reyes', 'Magos', 'Acción', 'Gracias', 'Semana', 'Ramadán',
    'Jánuca', 'Quinceañera', 'I', 'Mexico', 'Peru', 'Mr.', 'Mrs.', 'Miss', 'Christmas', 'Monday', 'Tuesday', 'Wednesday',
    'Thursday', 'Friday', 'Saturday', 'Sunday', 'January', 'February', 'March', 'April', 'May', 'June', 'July', 'August',
    'September', 'October', 'November', 'December', 'Spanish', 'English', 'Thanksgiving', 'Halloween', 'Easter', "I'm"]);
})(window.RP);
