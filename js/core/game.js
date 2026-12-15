/* Repaso — XP, levels, streak, daily challenges, achievements, personal bests.
   XP is tied to learning: harder recall earns more, items you already know well and are not
   due earn half, and moving an item up a mastery tier earns a bonus. */
(function (RP) {
  'use strict';
  const U = RP.util, C = RP.content, P = RP.progress, R = RP.srs;
  const st = () => RP.store.state;
  const G = RP.game = { pending: { levels: [], ach: [], quests: [] } };

  /* ---------- XP and levels ---------- */
  G.xpForLevel = n => 60 * n * (n - 1);
  G.level = function (xp) {
    xp = xp == null ? st().xp : xp;
    let n = 1;
    while (G.xpForLevel(n + 1) <= xp) n++;
    const lo = G.xpForLevel(n), hi = G.xpForLevel(n + 1);
    return { n, into: xp - lo, span: hi - lo, pct: (xp - lo) / (hi - lo), next: hi };
  };
  G.addXp = function (n) {
    if (!n) return;
    const before = G.level().n;
    st().xp += n;
    RP.store.day().xp += n;
    RP.store.best('dayXp', RP.store.day().xp);
    G.bump('xp', n);
    const after = G.level().n;
    if (after > before) G.pending.levels.push(after);
  };
  const TIER_XP = [0, 4, 6, 8, 10];

  /* ---------- streak ---------- */
  G.streak = function () {
    const s = st().streak;
    if (!s.last) return 0;
    return U.dayDiff(s.last, U.dayKey()) <= 1 ? s.cur : 0;
  };
  G.studiedToday = () => st().streak.last === U.dayKey();
  function touchStreak() {
    const s = st().streak, today = U.dayKey();
    if (s.last === today) return;
    s.cur = s.last && U.dayDiff(s.last, today) === 1 ? s.cur + 1 : 1;
    s.last = today;
    s.best = Math.max(s.best, s.cur);
  }

  /* ---------- daily challenges ---------- */
  const QUEST_XP = 30, SWEEP_XP = 40;
  const QUESTS = [
    { id: 'xp', stat: 'xp', goals: [150, 250, 400], text: g => 'Earn ' + g + ' XP' },
    { id: 'due', stat: 'due', goals: [12, 25], text: g => 'Review ' + g + ' items that came due', ok: () => P.dueList().length >= 12 },
    { id: 'fix', stat: 'fixed', goals: [6, 12], text: g => 'Fix ' + g + ' past mistakes', ok: () => P.openMistakes().length >= 6 },
    { id: 'perfect', stat: 'perfect', goals: [1, 2], text: g => 'Finish ' + U.plural(g, 'lesson') + ' with no mistakes' },
    { id: 'sharp', stat: 'sharp', goals: [3, 5], text: g => 'Finish ' + g + ' lessons at 90% or better' },
    { id: 'up', stat: 'up', goals: [8, 15], text: g => 'Move ' + g + ' items up a mastery tier' },
    { id: 'arcade', stat: 'arcade', goals: [2, 3], text: g => 'Play ' + g + ' timed challenges' },
    { id: 'typed', stat: 'typed', goals: [15, 30], text: g => 'Type ' + g + ' correct answers' },
    { id: 'listen', stat: 'listen', goals: [10, 20], text: g => 'Get ' + g + ' listening questions right', ok: () => RP.speech.available() },
    { id: 'chapters', stat: 'chapters', set: true, goals: [2, 3], text: g => 'Practice ' + g + ' different chapters' },
    { id: 'new', stat: 'newWords', goals: [10, 20], text: g => 'Meet ' + g + ' new words', ok: () => P.totals().tiers[0] >= 20 }
  ];
  const QUEST = {};
  QUESTS.forEach(q => { QUEST[q.id] = q; });

  function ensureQuests() {
    const today = U.dayKey();
    let q = st().quests;
    if (q && q.day === today) return q;
    const rnd = U.seeded(U.hash('repaso-quests-' + today));
    const pool = QUESTS.filter(d => d.id !== 'xp' && (!d.ok || d.ok()));
    const picked = [QUEST.xp];
    while (picked.length < 3 && pool.length) picked.push(pool.splice(Math.floor(rnd() * pool.length), 1)[0]);
    q = st().quests = {
      day: today, swept: false,
      list: picked.map(d => ({ id: d.id, goal: d.goals[Math.floor(rnd() * d.goals.length)], prog: 0, done: false }))
    };
    return q;
  }
  G.quests = function () {
    return ensureQuests().list.map(x => ({ id: x.id, goal: x.goal, prog: x.prog, done: x.done, text: QUEST[x.id].text(x.goal), reward: QUEST_XP }));
  };
  G.bump = function (stat, n) {
    n = n == null ? 1 : n;
    const q = ensureQuests();
    q.list.forEach(function (x) {
      const def = QUEST[x.id];
      if (!def || def.stat !== stat || x.done) return;
      x.prog = def.set ? Math.max(x.prog, n) : x.prog + n;
      if (x.prog >= x.goal) {
        x.prog = x.goal; x.done = true;
        G.pending.quests.push({ text: def.text(x.goal), xp: QUEST_XP });
        G.addXp(QUEST_XP);
      }
    });
    if (!q.swept && q.list.every(x => x.done)) {
      q.swept = true;
      G.pending.quests.push({ text: 'All three daily challenges done', xp: SWEEP_XP });
      G.addXp(SWEEP_XP);
    }
  };

  /* ---------- per-answer bookkeeping ---------- */
  // a: { ex, ok, first, infos: [{ lid, ok, wasNew, wasDue, before, tierBefore, tierAfter }] }
  G.onAnswer = function (a) {
    const day = RP.store.day();
    if (!a.ex.noXp) { day.total++; if (a.ok) day.ok++; }
    let xp = 0;
    a.infos.forEach(function (i) {
      if (!i.ok) return;
      if (i.tierAfter > i.tierBefore) { xp += 3; day.up++; RP.store.count('up'); G.bump('up'); }
      if (i.wasDue) { day.due++; RP.store.count('due'); G.bump('due'); }
      if (i.wasNew && C.byId[i.lid] && C.byId[i.lid].type === 'vocab') G.bump('newWords');
    });
    if (a.ok && !a.ex.noXp) {
      const basePts = a.ex.untracked ? 5 : TIER_XP[a.ex.tier || 1];
      const multi = a.infos.length > 1 ? 1.5 : 1;
      const learning = !a.infos.length || a.infos.some(i => i.wasNew || i.wasDue || i.before < 3);
      xp += a.first ? Math.round(basePts * multi * (learning ? 1 : 0.5)) : 2;
      if (a.ex.type === 'type' || a.ex.type === 'table') { RP.store.count('typed'); G.bump('typed'); }
      if (a.ex.skill === 'listen') { RP.store.count('listen'); G.bump('listen'); }
    }
    if (xp) G.addXp(xp);
    return xp;
  };

  /* ---------- end of a session ---------- */
  // sum: { total, right, ms, maxCombo, xp, failed, fixed, score }
  G.finish = function (session, sum) {
    const out = { bonus: 0, notes: [], bests: [], unit: null, test: null };
    const acc = sum.total ? sum.right / sum.total : 1;
    const day = RP.store.day();
    day.lessons++; day.ms += sum.ms;
    const chs = session.chapters || (session.chapter ? [session.chapter.id] : []);
    chs.forEach(id => { if (day.ch.indexOf(id) < 0) day.ch.push(id); });
    G.bump('chapters', day.ch.length);
    RP.store.count('lessons');
    touchStreak();

    if (sum.total >= 5 && !sum.failed) {
      if (acc === 1) { out.bonus += 20; out.notes.push({ text: 'No mistakes', xp: 20 }); RP.store.count('perfect'); G.bump('perfect'); }
      else if (acc >= 0.9) { out.bonus += 10; out.notes.push({ text: '90% or better', xp: 10 }); }
      if (acc >= 0.9) { RP.store.count('sharp'); G.bump('sharp'); }
    }
    if (session.kind === 'lesson') {
      const r = P.complete(session.unit, session.level, acc);
      out.unit = r;
      if (r.leveled) { out.bonus += 15; out.notes.push({ text: session.unit.title + ' is now level ' + r.level, xp: 15 }); }
      if (r.skippedFail) out.notes.push({ text: 'Score 80% or better on this level to skip ahead to it', xp: 0 });
    } else if (session.kind === 'legend') {
      const us = RP.store.unit(session.unit.uid);
      if (!sum.failed) {
        if (!us.legend) { us.legend = true; out.bonus += 40; out.notes.push({ text: 'Legendary: ' + session.unit.title, xp: 40 }); }
        out.legend = true;
      }
    } else if (session.kind === 'test') {
      const c = RP.store.chapter(session.chapter.id);
      const score = Math.round(acc * 100);
      const improved = score > c.testBest;
      const firstPass = score >= 80 && !c.testPassed;
      c.testBest = Math.max(c.testBest, score);
      if (firstPass) { c.testPassed = true; out.bonus += 60; out.notes.push({ text: session.chapter.title + ' test passed', xp: 60 }); }
      else if (improved && score >= 80) { out.bonus += 15; out.notes.push({ text: 'New best test score', xp: 15 }); }
      if (score === 100) RP.store.count('ace');
      out.test = { score, passed: score >= 80, best: c.testBest, improved };
    } else if (session.kind === 'final') {
      const score = Math.round(acc * 100);
      const had = st().bests.final;
      const improved = had == null || score > had;
      RP.store.best('final', score);
      if (score >= 80 && !(st().counters.finalPass > 0)) { RP.store.count('finalPass'); out.bonus += 80; out.notes.push({ text: 'Final practice exam passed', xp: 80 }); }
      else if (improved && score >= 80) { out.bonus += 15; out.notes.push({ text: 'New best final practice score', xp: 15 }); }
      out.test = { score, passed: score >= 80, best: st().bests.final, improved };
    } else if (session.kind === 'cram') {
      const got = RP.store.best('cram' + session.minutes, sum.right);
      if (got === 'beat') out.bests.push('Most correct answers in a ' + session.title.toLowerCase());
      if (sum.ms >= session.timeLimit - 2000) {
        const bonus = Math.min(150, Math.round(session.minutes / 2));
        out.bonus += bonus; out.notes.push({ text: 'Finished the full ' + session.title.toLowerCase(), xp: bonus });
      }
    } else if (session.kind === 'max') {
      const run = st().maxRun || { left: [], total: session.total0, misses: 0 };
      const complete = !run.left.length;
      out.max = { complete, total: run.total, done: run.total - run.left.length, misses: run.misses || 0 };
      if (complete) {
        RP.store.count('maxDone');
        out.bonus += 200; out.notes.push({ text: 'Max review finished: the whole course', xp: 200 });
        RP.store.best('maxMisses', run.misses || 0, true);
        st().maxRun = null;
      }
    } else if (session.kind === 'review') {
      RP.store.chapter(session.chapter.id).reviews++;
    } else if (session.kind === 'reading' || session.kind === 'writing') {
      const us = RP.store.unit(session.unit.uid);
      us.done = us.done || {};
      const score = session.kind === 'reading' ? Math.round(acc * 100) : (sum.score || 0);
      const firstTime = us.done[session.special.id] == null;
      us.done[session.special.id] = Math.max(us.done[session.special.id] || 0, score);
      if (firstTime) RP.store.count(session.kind);
    }
    if (session.unit) st().last = session.unit.uid;
    if (sum.fixed) { day.fixed += sum.fixed; }
    if (sum.maxCombo >= 5 && RP.store.best('combo', sum.maxCombo)) out.bests.push('Longest run of correct answers: ' + sum.maxCombo);
    if (out.bonus) G.addXp(out.bonus);
    out.ach = G.checkAchievements();
    RP.store.save();
    return out;
  };

  G.finishArcade = function (mode, scopeKey, score, lowerIsBetter, viaPlayer) {
    const out = { bests: [], xp: 0 };
    RP.store.count('arcade'); G.bump('arcade');
    touchStreak();
    if (!viaPlayer) RP.store.day().lessons++;
    const got = RP.store.best(mode + ':' + scopeKey, score, lowerIsBetter);
    RP.store.best(mode, score, lowerIsBetter);
    if (got) out.bests.push(got === 'first' ? 'First score on the board' : 'New personal best');
    out.best = st().bests[mode + ':' + scopeKey];
    out.ach = G.checkAchievements();
    RP.store.save();
    return out;
  };

  // South America map rounds (Final tab)
  G.finishMap = function (mode, scope, score, max) {
    const out = { best: RP.store.best('map:' + mode + ':' + scope, score), xp: score * 3 };
    RP.store.count('map');
    if (mode === 'test' && scope === 'all' && score === max) RP.store.count('mapAce');
    if (score === max) out.xp += 10;
    touchStreak();
    RP.store.day().lessons++;
    if (out.xp) G.addXp(out.xp);
    G.checkAchievements();
    RP.store.save();
    return out;
  };

  /* ---------- achievements ---------- */
  const ACH = [];
  const add = (id, name, desc, icon, goal, val) => ACH.push({ id, name, desc, icon, goal, val });
  const cnt = k => s => s.counters[k] || 0;
  add('first', 'First lesson', 'Finish your first lesson', 'flag', 1, cnt('lessons'));
  add('lessons-10', 'Ten lessons', 'Finish 10 lessons', 'flag', 10, cnt('lessons'));
  add('lessons-50', 'Fifty lessons', 'Finish 50 lessons', 'flag', 50, cnt('lessons'));
  add('lessons-200', 'Two hundred lessons', 'Finish 200 lessons', 'flag', 200, cnt('lessons'));
  [[25, '25 words'], [100, '100 words'], [300, '300 words'], [600, '600 words']].forEach(function (p) {
    add('words-' + p[0], p[1], 'Get ' + p[0] + ' words to Familiar or better', 'book', p[0], s => s.totals.learned);
  });
  [[10, 'Mastered 10'], [50, 'Mastered 50'], [200, 'Mastered 200']].forEach(function (p) {
    add('master-' + p[0], p[1], 'Get ' + p[0] + ' words to Mastered', 'crown', p[0], s => s.totals.mastered);
  });
  add('perfect-1', 'Clean sheet', 'Finish a lesson with no mistakes', 'check', 1, cnt('perfect'));
  add('perfect-10', 'Ten clean sheets', 'Finish 10 lessons with no mistakes', 'check', 10, cnt('perfect'));
  add('perfect-50', 'Fifty clean sheets', 'Finish 50 lessons with no mistakes', 'check', 50, cnt('perfect'));
  [3, 7, 14, 30].forEach(n => add('streak-' + n, n + '-day streak', 'Study ' + n + ' days in a row', 'flame', n, s => s.streakBest));
  [10, 25, 50].forEach(n => add('combo-' + n, n + ' in a row', 'Answer ' + n + ' questions in a row correctly', 'bolt', n, s => s.bests.combo || 0));
  add('fix-25', 'Second chances', 'Fix 25 past mistakes', 'loop', 25, cnt('fixed'));
  add('fix-100', 'No loose ends', 'Fix 100 past mistakes', 'loop', 100, cnt('fixed'));
  add('due-50', 'On schedule', 'Review 50 items when they came due', 'clock', 50, cnt('due'));
  add('due-250', 'Like clockwork', 'Review 250 items when they came due', 'clock', 250, cnt('due'));
  add('due-1000', 'Long memory', 'Review 1,000 items when they came due', 'clock', 1000, cnt('due'));
  add('legend-1', 'Legendary', 'Clear a legendary run', 'crown', 1, s => s.legends);
  add('legend-5', 'Five legends', 'Clear 5 legendary runs', 'crown', 5, s => s.legends);
  add('legend-15', 'Fifteen legends', 'Clear 15 legendary runs', 'crown', 15, s => s.legends);
  add('ace', 'Full marks', 'Score 100% on a chapter test', 'star', 1, cnt('ace'));
  add('speed-20', 'Quick thinker', 'Score 20 in a Speed Round', 'bolt', 20, s => s.bests.speed || 0);
  add('speed-35', 'Lightning', 'Score 35 in a Speed Round', 'bolt', 35, s => s.bests.speed || 0);
  add('rush', 'Rush cleared', 'Clear every round of Match Rush', 'cards', 1, cnt('rushClear'));
  add('survive-25', 'Hard to stop', 'Reach 25 in Survival', 'target', 25, s => s.bests.survival || 0);
  add('sprint-20', 'Verb sprinter', 'Score 20 in a Verb Sprint', 'pencil', 20, s => s.bests.sprint || 0);
  add('writer-3', 'Writer', 'Finish 3 writing prompts', 'pencil', 3, cnt('writing'));
  add('reader-6', 'Reader', 'Finish 6 reading passages', 'book', 6, cnt('reading'));
  add('final-pass', 'Ready for the final', 'Score 80% or better on the final practice exam', 'flag', 1, cnt('finalPass'));
  add('map-ace', 'Cartographer', 'Name all 12 South American countries and capitals with no misses', 'target', 1, cnt('mapAce'));
  add('xp-1000', '1,000 XP', 'Earn 1,000 XP', 'star', 1000, s => s.xp);
  add('xp-5000', '5,000 XP', 'Earn 5,000 XP', 'star', 5000, s => s.xp);
  add('xp-20000', '20,000 XP', 'Earn 20,000 XP', 'star', 20000, s => s.xp);

  let chapterAch = false;
  function addChapterAch() {
    if (chapterAch) return;
    chapterAch = true;
    C.chapters.forEach(function (ch) {
      add('solid-' + ch.id, 'Chapter ' + ch.n + ' covered', 'Reach level 3 in every Chapter ' + ch.n + ' section', 'medal', 1, s => (s.ch[ch.id].allSolid ? 1 : 0));
      add('test-' + ch.id, 'Chapter ' + ch.n + ' passed', 'Score 80% or better on the Chapter ' + ch.n + ' test', 'medal', 1, s => (s.ch[ch.id].testPassed ? 1 : 0));
    });
  }
  function snapshot() {
    const s = st();
    const ch = {};
    C.chapters.forEach(c => { ch[c.id] = P.chapterStats(c); });
    let legends = 0;
    Object.keys(s.units).forEach(k => { if (s.units[k].legend) legends++; });
    return { counters: s.counters, bests: s.bests, xp: s.xp, streakBest: s.streak.best, totals: P.totals(), ch, legends };
  }
  G.achievements = function () {
    addChapterAch();
    const snap = snapshot();
    return ACH.map(function (a) {
      const v = a.val(snap);
      return { id: a.id, name: a.name, desc: a.desc, icon: a.icon, goal: a.goal, value: Math.min(v, a.goal), got: st().ach[a.id] || 0 };
    });
  };
  G.checkAchievements = function () {
    addChapterAch();
    const snap = snapshot();
    const fresh = [];
    ACH.forEach(function (a) {
      if (st().ach[a.id]) return;
      if (a.val(snap) >= a.goal) { st().ach[a.id] = Date.now(); fresh.push(a); G.pending.ach.push(a); }
    });
    if (fresh.length) G.addXp(fresh.length * 20);
    return fresh;
  };

  /* ---------- unlockable challenge modes ---------- */
  G.unlocks = function () {
    const t = P.totals();
    const lvl = G.level().n;
    const verbsStarted = C.chapters.some(ch => ch.units.some(u => u.gen === 'conj' && RP.store.unit(u.uid).level >= 1));
    return {
      speed: { open: true, need: '' },
      rush: { open: t.seen >= 20, need: 'Meet 20 words to unlock (' + Math.min(t.seen, 20) + ' of 20)' },
      survival: { open: lvl >= 3, need: 'Reach level 3 to unlock (you are level ' + lvl + ')' },
      sprint: { open: verbsStarted, need: 'Finish level 1 of any verb section to unlock' }
    };
  };

  G.recentAccuracy = function (n) {
    const log = st().log.slice(-(n || 30));
    if (!log.length) return null;
    return log.filter(e => e.ok).length / log.length;
  };
})(window.RP);
