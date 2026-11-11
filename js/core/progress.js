/* Repaso — progress through units and chapters.
   Each unit has 5 levels; each level has 1-4 lessons depending on how much is in the unit.
   Levels track "how far have I worked through this"; mastery (srs.js) tracks "how well do I know it". */
(function (RP) {
  'use strict';
  const U = RP.util, C = RP.content, R = RP.srs;
  const vosOn = () => !!RP.store.state.settings.vosotros;

  const P = RP.progress = {
    LEVELS: 5,
    LEVEL_NAMES: ['Not started', 'Learn', 'Recognize', 'Recall', 'Produce', 'Master'],
    LEVEL_BLURB: ['', 'Meet each item and pick it out', 'Tell similar items apart, build and spell', 'Pull it from memory', 'Type it without help', 'Strict typing, sentences and error fixing'],
    core(unit) { return unit.core.filter(L => !L.vos || vosOn()); },
    extra(unit) { return unit.extra; },
    lessonsIn(unit) { return U.clamp(Math.ceil(P.core(unit).length / 7), 1, 4); },
    chunks(unit) {
      const core = P.core(unit), k = P.lessonsIn(unit);
      return U.chunk(core, Math.ceil(core.length / k));
    },
    // the lesson the student should take next: { level: 1-5, lesson: 0-based, done }
    next(unit) {
      const st = RP.store.unit(unit.uid);
      if (st.level >= P.LEVELS) return { level: P.LEVELS, lesson: 0, done: true };
      return { level: st.level + 1, lesson: st.lesson, done: false };
    },
    /* Record a finished lesson. Skipping ahead only sticks at 80%+. */
    complete(unit, level, accuracy) {
      const st = RP.store.unit(unit.uid);
      const per = P.lessonsIn(unit);
      const before = st.level;
      st.plays++;
      if (level === st.level + 1) {
        st.lesson++;
        if (st.lesson >= per) { st.level++; st.lesson = 0; }
      } else if (level > st.level + 1 && accuracy >= 0.8) {
        st.level = level - 1; st.lesson = 1;
        if (st.lesson >= per) { st.level++; st.lesson = 0; }
      }
      return { leveled: st.level > before, level: st.level, skippedFail: level > before + 1 && accuracy < 0.8 };
    },
    unitStats(unit) {
      const st = RP.store.unit(unit.uid);
      if (unit.special) {
        const done = st.done || {};
        const n = unit.all.length, d = unit.all.filter(L => done[L.id] != null).length;
        return { special: true, level: 0, pct: n ? d / n : 0, done: d, n, mastery: { strength: n ? d / n : 0, tiers: [n - d, 0, 0, 0, d], due: 0, n, seen: d }, legend: false };
      }
      const per = P.lessonsIn(unit);
      const ids = P.core(unit).map(L => L.id);
      return {
        level: st.level, lesson: st.lesson, per, legend: !!st.legend,
        pct: Math.min(1, (st.level * per + st.lesson) / (P.LEVELS * per)),
        mastery: R.summary(ids), n: ids.length, plays: st.plays
      };
    },
    chapterStats(ch) {
      let pct = 0, strength = 0, due = 0, n = 0, units = 0, started = 0, solid = 0, items = 0, seen = 0;
      const tiers = [0, 0, 0, 0, 0];
      ch.units.forEach(function (u) {
        if (u.special) return;
        const s = P.unitStats(u);
        units++; pct += s.pct; due += s.mastery.due; n += s.n; strength += s.mastery.strength * s.n;
        s.mastery.tiers.forEach((t, i) => { tiers[i] += t; });
        seen += s.mastery.seen;
        if (s.level > 0 || s.lesson > 0) started++;
        if (s.level >= 3) solid++;
        items += s.n;
      });
      const c = RP.store.chapter(ch.id);
      return { pct: units ? pct / units : 0, strength: n ? strength / n : 0, due, n, units, started, solid, tiers, seen,
        testBest: c.testBest, testPassed: c.testPassed, allSolid: units > 0 && solid === units };
    },
    dueList(chapterIds) {
      const now = Date.now();
      const set = chapterIds ? new Set(chapterIds) : null;
      return C.all.filter(L => (!set || set.has(L.ch.id)) && (!L.vos || vosOn()) && R.isDue(L.id, now));
    },
    openMistakes() {
      const seen = new Set(), out = [];
      const list = RP.store.state.mistakes;
      for (let i = list.length - 1; i >= 0; i--) {
        const m = list[i];
        if (m.fixed || seen.has(m.lid) || !C.byId[m.lid] || R.stage(m.lid) >= 4) continue;
        seen.add(m.lid); out.push(m);
      }
      return out;
    },
    // items answered at least 3 times with the lowest accuracy
    weakest(n, chapterIds) {
      const set = chapterIds ? new Set(chapterIds) : null;
      return C.all.filter(function (L) {
        const r = R.get(L.id);
        return r && r.ok + r.bad >= 2 && r.bad > 0 && (!set || set.has(L.ch.id));
      }).map(L => [R.accuracy(L.id) - R.get(L.id).bad * 0.01, L]).sort((a, b) => a[0] - b[0]).slice(0, n).map(p => p[1]);
    },
    totals() {
      const tiers = [0, 0, 0, 0, 0];
      let words = 0;
      C.vocab.forEach(L => { tiers[R.tier(L.id)]++; words++; });
      return { tiers, words, learned: tiers[2] + tiers[3] + tiers[4], mastered: tiers[4], seen: words - tiers[0] };
    },
    // what to suggest on the home screen
    suggestion() {
      const last = RP.store.state.last;
      if (last && C.unitById[last]) {
        const u = C.unitById[last];
        if (!u.special && !P.next(u).done) return u;
      }
      for (let i = 0; i < C.chapters.length; i++) {
        const u = C.chapters[i].units.find(x => !x.special && !P.next(x).done);
        if (u) return u;
      }
      return C.chapters[0].units[0];
    }
  };
})(window.RP);
