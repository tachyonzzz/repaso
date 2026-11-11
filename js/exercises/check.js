/* Repaso — grading. Pure functions (no DOM), one per exercise type, so the same rules
   are used by the widgets and by the content validator in tools/validate.js. */
(function (RP) {
  'use strict';
  const U = RP.util, C = RP.content, A = RP.answer;
  const K = RP.check = {};
  const escapeRe = s => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

  K.choice = function (ex, index) {
    return { ok: index === ex.answer, correct: ex.main || ex.options[ex.answer].text, given: index >= 0 && ex.options[index] ? ex.options[index].text : '' };
  };

  K.type = function (ex, input) {
    if (ex.numeric) {
      const clean = String(input).replace(/\D/g, '');
      return { ok: clean === ex.numeric, correct: ex.main, given: String(input), note: '' };
    }
    let res;
    if (ex.lang === 'en') res = A.en(input, ex.accept, { verb: ex.verb });
    else res = A.es(input, ex.accept, { strict: ex.strict, grammar: ex.grammar, noTypos: ex.noTypos || ex.sentence });
    let note = A.note(res, ex.main);
    if (res.ok && res.kind === 'exact' && ex.own && ex.own.indexOf(C.normEs(input)) < 0) note = 'Also correct. The word from this list is: ' + ex.main;
    return { ok: res.ok, note, correct: ex.full || ex.main, given: String(input), kind: res.kind };
  };

  K.order = function (ex, tokens) {
    const norm = ex.lang === 'en' ? C.normEn : C.normEs;
    const given = norm(tokens.join(' '));
    const ok = ex.accept.some(a => norm(a) === given);
    return { ok, correct: ex.main, given: tokens.join(' ') };
  };

  K.spell = function (ex, text) {
    return { ok: text.toLowerCase() === ex.answer.toLowerCase(), correct: ex.main || ex.answer, given: text };
  };

  K.fix = function (ex, tapped, option) {
    const ok = tapped === ex.wrong && option === ex.answer;
    return { ok, correct: ex.main, given: (ex.tokens[tapped] || '') + ' → ' + (ex.options[option] || ''),
      note: ok ? '' : 'The wrong word was "' + ex.tokens[ex.wrong].replace(/[.,;:?!…¿¡]/g, '') + '". It should be "' + ex.options[ex.answer] + '".' };
  };

  K.table = function (ex, values) {
    const rows = ex.rows.map(function (r, i) {
      const res = A.es(values[i] || '', r.accept, { grammar: true });
      return { ok: res.ok, lid: r.lid, kind: res.kind, main: r.main };
    });
    return { ok: rows.every(r => r.ok), rows, detail: rows.map(r => ({ lid: r.lid, ok: r.ok })),
      correct: ex.rows.map(r => r.main).join(', '), given: values.join(', ') };
  };

  /* ---------- writing: a checklist, not a grade ---------- */
  function unitsFor(ex, ids) {
    return ids.map(id => C.unitById[id.indexOf('.') >= 0 ? id : ex.ch + '.' + id]).filter(Boolean);
  }
  function usedWords(ex, ids, folded) {
    const found = new Set();
    unitsFor(ex, ids).forEach(function (u) {
      u.all.forEach(function (L) {
        if (L.type !== 'vocab') return;
        let keys;
        if (L.kind === 'v') {
          const words = U.fold(L.esMain.toLowerCase()).split(' ');
          if (words.length > 1) keys = [escapeRe(words[words.length - 1])];
          else keys = [escapeRe(words[0].replace(/(ar|er|ir)(se)?$/, '')) + '\\w*'];
        } else if (L.art) keys = [escapeRe(U.fold(L.art.noun.toLowerCase())) + '(s|es)?'];
        else keys = L.esAns.map(k => escapeRe(U.fold(k)) + '(s|es)?');
        if (keys.some(k => new RegExp('(^|[^a-z])' + k + '([^a-z]|$)').test(folded))) found.add(L.esMain);
      });
    });
    return found;
  }
  K.writeCheck = function (ex, c, folded) {
    if (c.not) return !new RegExp(c.not).test(folded);
    if (c.count) {
      const seen = new Set();
      const re = new RegExp(c.count, 'g');
      let m;
      while ((m = re.exec(folded))) { seen.add(m[1] || m[0]); if (m.index === re.lastIndex) re.lastIndex++; }
      return seen.size >= c.n;
    }
    if (c.re && new RegExp(c.re).test(folded)) return true;
    if (c.re && !c.orUses) return false;
    const ids = c.uses || c.orUses;
    return ids ? usedWords(ex, ids, folded).size >= (c.n || 1) : false;
  };
  K.write = function (ex, text) {
    const folded = U.fold(String(text).toLowerCase());
    const words = (String(text).match(/[\p{L}\d]+/gu) || []).length;
    const checks = ex.checks.map(c => K.writeCheck(ex, c, folded));
    const passed = checks.filter(Boolean).length;
    const enough = words >= ex.min;
    const score = Math.round(100 * (passed + (enough ? 1 : 0)) / (ex.checks.length + 1));
    return { ok: enough && passed >= ex.checks.length - 1, checks, words, enough, score, correct: ex.model, given: String(text),
      note: enough ? '' : 'Write at least ' + ex.min + ' words (you have ' + words + ').' };
  };
})(window.RP);
