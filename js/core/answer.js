/* Repaso — answer checking for typed responses.
   Spanish: exact match first, then a forgiving pass (missing accents, a dropped article,
   a one-letter typo) that still counts as correct but tells the student what to fix.
   Grammar drills switch the forgiving pass off, because there one letter is the whole point. */
(function (RP) {
  'use strict';
  const U = RP.util, C = RP.content;
  const A = RP.answer = {};
  const ARTICLE = /^(el|la|los|las) /;

  A.es = function (input, accepted, opts) {
    opts = opts || {};
    const strict = !!opts.strict || !!RP.store.state.settings.strictAccents;
    const given = C.normEs(input);
    if (!given) return { ok: false, kind: 'empty' };
    const acc = U.uniq(accepted.map(C.normEs));
    if (acc.indexOf(given) >= 0) return { ok: true, kind: 'exact' };
    const gf = U.fold(given);
    const accent = acc.find(a => U.fold(a) === gf);
    if (accent) return { ok: !strict, kind: 'accent', near: accent };
    if (opts.grammar) return { ok: false, kind: 'no' };
    const noArt = acc.find(a => ARTICLE.test(a) && U.fold(a.replace(ARTICLE, '')) === gf);
    if (noArt) return { ok: !opts.strict, kind: 'article', near: noArt };
    if (!opts.noTypos && !C.knownEs.has(gf)) {
      let best = null;
      acc.forEach(function (a) {
        const af = U.fold(a);
        const limit = af.length >= 12 ? 2 : af.length >= 5 ? 1 : 0;
        if (!limit) return;
        const d = U.lev(gf, af);
        if (d <= limit && (!best || d < best.d)) best = { d, a };
      });
      if (best) return { ok: true, kind: 'typo', near: best.a };
    }
    return { ok: false, kind: 'no' };
  };

  A.en = function (input, accepted, opts) {
    opts = opts || {};
    const given = C.normEn(input, opts.verb);
    if (!given) return { ok: false, kind: 'empty' };
    const acc = U.uniq(accepted.map(a => C.normEn(a, opts.verb)));
    if (acc.indexOf(given) >= 0) return { ok: true, kind: 'exact' };
    if (!C.knownEn.has(given)) {
      let best = null;
      acc.forEach(function (a) {
        const limit = a.length >= 12 ? 2 : a.length >= 5 ? 1 : 0;
        if (!limit) return;
        const d = U.lev(given, a);
        if (d <= limit && (!best || d < best.d)) best = { d, a };
      });
      if (best) return { ok: true, kind: 'typo', near: best.a };
    }
    return { ok: false, kind: 'no' };
  };

  A.digits = function (input, n) {
    const clean = String(input).replace(/[.,\s]/g, '');
    if (!clean) return { ok: false, kind: 'empty' };
    return { ok: clean === String(n), kind: clean === String(n) ? 'exact' : 'no' };
  };

  // Short note shown under "Correct" when the answer was accepted with a slip.
  A.note = function (res, main) {
    if (res.kind === 'accent') return res.ok ? 'Watch the accents: ' + main : 'Accents count here: ' + main;
    if (res.kind === 'article') return res.ok ? 'Learn it with its article: ' + main : 'This one needs its article: ' + main;
    if (res.kind === 'typo') return 'Small typo. It is spelled: ' + main;
    return '';
  };
})(window.RP);
