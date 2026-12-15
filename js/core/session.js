/* Repaso — session builder.
   A session is a queue of "plans". A plan names a learnable and a target tier; the actual
   exercise is generated only when the student reaches it, so difficulty can adapt on the way.
   Plan kinds: ex (default), intro, match, guide, fixed (a ready-made exercise). */
(function (RP) {
  'use strict';
  const U = RP.util, C = RP.content, R = RP.srs, P = RP.progress, G = RP.gen;
  const S = RP.session = {};

  S.LENGTH = { short: 9, normal: 14, long: 22 };
  const targetLen = () => S.LENGTH[RP.store.state.settings.length] || 14;
  const vosOn = () => !!RP.store.state.settings.vosotros;
  const playable = L => (L.type === 'vocab' || L.type === 'cell' || L.type === 'sent' || L.type === 'dialog') && (!L.vos || vosOn());

  S.ctx = function (extra) {
    return Object.assign({ tts: RP.speech.available(), used: {} }, extra || {});
  };

  function base(kind, title, sub, plans, more) {
    return Object.assign({ kind, title, sub: sub || '', plans, requeue: true, adapt: true, ctx: S.ctx() }, more || {});
  }
  const ex = (L, tier, tag) => ({ L, tier, tag: tag || '' });

  // weighted pick: overdue first, then shaky, then new
  function weight(L, now) {
    const r = R.get(L.id);
    if (!r || !r.seen) return 1.3;
    const acc = R.accuracy(L.id);
    return 1 + 3 * Math.min(3, R.urgency(L.id, now)) + (1 - R.strength(L.id)) * 2 + (acc != null && acc < 0.7 ? 1.5 : 0);
  }
  function weightedSample(Ls, n) {
    const now = Date.now();
    return Ls.map(L => [Math.pow(U.random(), 1 / weight(L, now)), L]).sort((a, b) => b[0] - a[0]).slice(0, n).map(p => p[1]);
  }
  function spread(list, extras) {
    // drop extras evenly into the second two thirds of the list
    const out = list.slice();
    extras.forEach(function (x, i) {
      const lo = Math.floor(out.length / 3);
      const at = lo + Math.floor(((i + 1) / (extras.length + 1)) * (out.length - lo));
      out.splice(Math.min(out.length, at + i), 0, x);
    });
    return out;
  }
  function leastSeen(Ls, n) {
    return U.shuffle(Ls).sort((a, b) => ((R.get(a.id) || {}).seen || 0) - ((R.get(b.id) || {}).seen || 0)).slice(0, n);
  }

  /* ---------- a level lesson ---------- */
  const TIERS = { 1: [1, 1, 1], 2: [1, 2, 2], 3: [2, 3, 3], 4: [3, 3, 3], 5: [3, 4, 4] };
  const EXTRA_TIER = { 1: 1, 2: 2, 3: 2, 4: 3, 5: 4 };
  const EXTRA_COUNT = { 1: 2, 2: 3, 3: 4, 4: 4, 5: 5 };

  S.lesson = function (unit, level, k) {
    const chunks = P.chunks(unit);
    const focus = chunks[k % chunks.length] || [];
    const N = targetLen();
    let plans = [];
    const vocabFocus = focus.filter(L => L.type === 'vocab');
    const firstPlay = !RP.store.unit(unit.uid).plays;

    if (level === 1) {
      const groups = U.chunk(focus, 3);
      groups.forEach(function (g) {
        g.forEach(function (L) { if (L.type === 'vocab' && !R.seen(L.id)) plans.push({ kind: 'intro', L }); });
        U.shuffle(g).forEach(L => plans.push(ex(L, 1, R.seen(L.id) ? '' : 'new')));
      });
      if (vocabFocus.length >= 3) plans.push({ kind: 'match', Ls: vocabFocus });
      U.shuffle(focus).forEach(L => plans.push(ex(L, 1)));
      if (N >= S.LENGTH.long) U.shuffle(focus).forEach(L => plans.push(ex(L, 1)));
      if (vocabFocus.length >= 6) plans.push({ kind: 'match', Ls: vocabFocus });
    } else {
      const reps = U.clamp(Math.round(N / Math.max(1, focus.length)), 1, 3);
      for (let r = 0; r < reps; r++) {
        U.shuffle(focus).forEach(L => plans.push(ex(L, TIERS[level][r])));
        if (r === 0 && level <= 3 && vocabFocus.length >= 4) plans.push({ kind: 'match', Ls: vocabFocus });
      }
      // a little of the rest of the unit, so earlier chunks are not forgotten
      const others = P.core(unit).filter(L => focus.indexOf(L) < 0);
      weightedSample(others, Math.min(3, others.length)).forEach(L => plans.push(ex(L, TIERS[level][0])));
    }
    const extras = leastSeen(P.extra(unit), EXTRA_COUNT[level]).map(L => ex(L, EXTRA_TIER[level]));
    plans = spread(plans, extras);   // a lesson only ever uses its own section; due items from elsewhere live in Review
    if (unit.guide && level === 1 && k === 0 && firstPlay) plans.unshift({ kind: 'guide', unit });

    return base('lesson', unit.title, 'Level ' + level + ' · ' + P.LEVEL_NAMES[level] + (chunks.length > 1 ? ' · lesson ' + (k + 1) + ' of ' + chunks.length : ''),
      plans, { unit, level, lesson: k, chapter: unit.ch, adapt: level > 1 });
  };

  /* ---------- practice built from memory state ---------- */
  function fromPool(Ls, n, tag) {
    return weightedSample(Ls.filter(playable), n).map(L => ex(L, R.naturalTier(L.id), tag));
  }
  function withMatches(plans, Ls) {
    const vocab = Ls.filter(L => L.type === 'vocab');
    if (vocab.length >= 5 && plans.length >= 10) {
      plans.splice(Math.floor(plans.length / 2), 0, { kind: 'match', Ls: U.sample(vocab, 8) });
    }
    return plans;
  }

  S.practice = function (unit) {
    const pool = P.core(unit).concat(P.extra(unit));
    const n = Math.max(10, targetLen());
    return base('practice', unit.title, 'Practice', withMatches(fromPool(pool, n), pool), { unit, chapter: unit.ch });
  };

  S.legend = function (unit) {
    const pool = P.core(unit).concat(P.extra(unit)).filter(playable);
    const plans = U.shuffle(weightedSample(pool, 20)).map(L => ex(L, U.chance(0.5) ? 4 : 3));
    return base('legend', unit.title, 'Legendary run · 3 mistakes allowed', plans,
      { unit, chapter: unit.ch, requeue: false, adapt: false, maxMiss: 3, ctx: S.ctx({ noCards: true }) });
  };

  S.flash = function (unit) {
    const now = Date.now();
    const cards = P.core(unit).filter(L => L.type === 'vocab').slice()
      .sort((a, b) => (R.urgency(b.id, now) - R.urgency(a.id, now)) || (R.stage(a.id) - R.stage(b.id)));
    return base('flash', unit.title, 'Flashcards', cards.map(L => ex(L, 1)),
      { unit, chapter: unit.ch, adapt: false, ctx: S.ctx({ only: ['card'] }) });
  };

  S.due = function (chapterIds, n) {
    n = n || Math.max(15, targetLen());
    const due = P.dueList(chapterIds).filter(playable);
    const now = Date.now();
    const picked = due.sort((a, b) => R.urgency(b.id, now) - R.urgency(a.id, now)).slice(0, n);
    return base('due', 'Review', U.plural(picked.length, 'item') + ' due', U.shuffle(picked.map(L => ex(L, R.naturalTier(L.id), 'review'))), { due: true });
  };

  S.mistakes = function (n) {
    const open = P.openMistakes().slice(0, n || 15);
    const plans = open.map(m => ex(C.byId[m.lid], Math.max(1, Math.min(3, m.tier || 2)), 'mistake')).filter(p => playable(p.L));
    return base('mistakes', 'Mistakes', 'Fix what you missed', U.shuffle(plans), { fixing: true });
  };

  S.fromLids = function (lids, title, sub) {
    const plans = lids.map(id => C.byId[id]).filter(L => L && playable(L)).map(L => ex(L, Math.min(3, R.naturalTier(L.id)), 'mistake'));
    return base('mistakes', title || 'Mistakes', sub || 'What you just missed', U.shuffle(plans), { fixing: true });
  };

  S.weak = function (n) {
    const Ls = P.weakest(n || 15).filter(playable);
    return base('weak', 'Weak spots', 'Your lowest-accuracy items', U.shuffle(Ls.map(L => ex(L, Math.min(3, R.naturalTier(L.id))))), {});
  };

  S.mixed = function (chapters, n, title) {
    const ids = chapters.map(c => c.id);
    const pool = C.scope(ids).filter(playable);
    n = n || Math.max(20, targetLen());
    return base('mixed', title || (chapters.length === 1 ? chapters[0].title : 'Cumulative review'),
      chapters.length === 1 ? 'Mixed practice' : 'Chapters ' + chapters.map(c => c.n).join(', '),
      withMatches(fromPool(pool, n), pool), { chapters: ids, chapter: chapters.length === 1 ? chapters[0] : null });
  };

  // Chapter review: every unit gets a share, shakiest items first.
  S.chapterReview = function (ch) {
    let plans = [];
    ch.units.forEach(function (u) {
      if (u.special) return;
      const share = U.clamp(Math.round(P.core(u).length / 5), 2, 4);
      plans = plans.concat(fromPool(P.core(u), share));
      plans = plans.concat(fromPool(P.extra(u), 1));
    });
    plans = U.shuffle(plans).slice(0, 36);
    return base('review', ch.title, 'Chapter review', withMatches(plans, C.scope([ch.id])), { chapter: ch, chapterReview: true });
  };

  // Chapter test: fixed spread over every unit, recall-heavy, one attempt per question.
  S.test = function (ch) {
    let plans = [];
    ch.units.forEach(function (u) {
      if (u.special) return;
      const core = P.core(u);
      const share = U.clamp(Math.round(core.length / 5), 2, 5);
      U.sample(core, share).forEach(function (L, i) { plans.push(ex(L, i % 5 === 4 ? 4 : i % 2 ? 2 : 3)); });
      U.sample(P.extra(u), Math.min(1, u.extra.length)).forEach(L => plans.push(ex(L, U.chance(0.5) ? 3 : 2)));
    });
    plans = U.shuffle(plans).slice(0, 40);
    return base('test', ch.title, 'Chapter test · pass at 80%', plans,
      { chapter: ch, requeue: false, adapt: false, test: true, ctx: S.ctx({ noCards: true }) });
  };

  // Final practice exam: ten questions from every chapter, spread over different sections.
  S.final = function () {
    let plans = [];
    C.chapters.forEach(function (ch) {
      const units = U.shuffle(ch.units.filter(u => !u.special));
      for (let i = 0; i < 10; i++) {
        const u = units[i % units.length];
        const extra = P.extra(u).filter(playable), core = P.core(u).filter(playable);
        const pool = i % 4 === 3 && extra.length ? extra : core;
        if (pool.length) plans.push(ex(U.pick(pool), i % 5 === 4 ? 4 : i % 2 ? 2 : 3));
      }
    });
    return base('final', 'Final practice exam', 'All chapters · pass at 80%', U.shuffle(plans),
      { requeue: false, adapt: false, test: true, chapters: C.chapters.map(c => c.id), ctx: S.ctx({ noCards: true }) });
  };

  /* Cram: a timed run for the night before the final. It never runs dry: the player asks for
     another batch whenever the queue gets short. Batches start with past mistakes and weak
     spots, then sweep every chapter in turn so a long session covers the whole course, and
     questions get harder as the clock runs down. Time only counts while the page is open. */
  S.CRAM = [10, 30, 60, 120, 300];
  S.cram = function (minutes) {
    minutes = S.CRAM.indexOf(minutes) >= 0 ? minutes : 30;
    const all = C.scope(C.chapters.map(c => c.id)).filter(playable);
    const byCh = C.chapters.map(ch => all.filter(L => L.ch === ch));
    const used = new Set();
    let round = 0, chi = 0;
    const fresh = function (Ls, n) {
      let left = Ls.filter(L => !used.has(L.id));
      if (left.length < n) { Ls.forEach(L => used.delete(L.id)); left = Ls.slice(); }   // whole pool seen: start a new pass
      return weightedSample(left, n);
    };
    const tierFor = function (L, frac) {
      const t = R.naturalTier(L.id) + (frac > 0.66 ? 1 : 0);
      return U.clamp(t, frac < 0.2 ? 2 : 3, 4);
    };
    const refill = function (frac) {
      frac = frac || 0;
      let pick = [];
      if (round === 0) {
        P.openMistakes().slice(0, minutes <= 10 ? 10 : 8).forEach(m => { const L = C.byId[m.lid]; if (L && playable(L)) pick.push([L, 'mistake']); });
        P.weakest(8).filter(playable).forEach(L => pick.push([L, 'review']));
      } else if (round % 3 === 0) {
        P.weakest(6).filter(playable).forEach(L => pick.push([L, 'review']));
      }
      // short sessions stay on the shakiest material; longer ones sweep chapter by chapter
      const n = Math.max(6, 24 - pick.length);
      if (minutes <= 10) fresh(all, n).forEach(L => pick.push([L, '']));
      else {
        for (let k = 0; k < n; k++) {
          const L = fresh(byCh[chi % byCh.length], 1)[0];
          chi++;
          if (L) pick.push([L, '']);
        }
      }
      const seen = new Set();
      pick = pick.filter(p => !seen.has(p[0].id) && seen.add(p[0].id));
      pick.forEach(p => used.add(p[0].id));
      let plans = U.shuffle(pick.map(p => ex(p[0], tierFor(p[0], frac), p[1])));
      const words = pick.map(p => p[0]).filter(L => L.type === 'vocab');
      if (words.length >= 4 && frac < 0.85) plans.splice(Math.floor(plans.length / 2), 0, { kind: 'match', Ls: words.slice(0, 6) });
      round++;
      return plans;
    };
    const label = minutes < 60 ? minutes + '-minute cram' : (minutes / 60) + '-hour cram';
    return base('cram', label, 'All chapters · timed', refill(0),
      { chapters: C.chapters.map(c => c.id), minutes, timeLimit: minutes * 60e3, refill, breakEvery: minutes >= 60 ? 25 * 60e3 : 0, ctx: S.ctx({ noCards: true }) });
  };

  /* Max: every word and grammar point in the course, chapter by chapter. Anything missed
     comes back a few questions later and keeps coming back until it is answered right
     twice in a row. Untimed, and the place is saved after every answer, so a run can span
     several sittings. state.maxRun = { left: [[lid, need, tier]], total, misses, t0 }. */
  S.MAX_NEED = 2;
  S.maxPool = function () {
    let out = [];
    C.chapters.forEach(function (ch) { out = out.concat(U.shuffle(C.scope([ch.id]).filter(playable))); });
    return out;
  };
  S.maxRun = function () {
    const run = RP.store.state.maxRun;
    return run && Array.isArray(run.left) && run.left.length && run.total ? run : null;
  };
  S.max = function (restart) {
    let run = restart ? null : S.maxRun();
    if (!run) {
      const pool = S.maxPool();
      run = RP.store.state.maxRun = {
        total: pool.length, misses: 0, t0: Date.now(),
        left: pool.map(L => [L.id, 0, U.clamp(R.naturalTier(L.id), 2, 3)])
      };
    }
    const plans = run.left.map(function (x) {
      const L = C.byId[x[0]];
      if (!L || !playable(L)) return null;
      return { L, tier: x[2] || 2, need: x[1] || 0, tag: x[1] ? 'retry' : '', extra: !!x[3] };
    }).filter(Boolean);
    const done = run.total - plans.filter(p => !p.extra).length;
    return base('max', 'Max review', 'Every word and grammar point · misses come back until mastered', plans,
      { chapters: C.chapters.map(c => c.id), mastery: true, fixing: true, adapt: false, done0: Math.max(0, done), total0: run.total, ctx: S.ctx({ noCards: true }) });
  };

  S.custom = function (opts) {
    let pool = [];
    if (opts.units && opts.units.length) opts.units.forEach(function (uid) { const u = C.unitById[uid]; if (u) pool = pool.concat(P.core(u), P.extra(u)); });
    else pool = C.scope(opts.chapters);
    pool = pool.filter(playable);
    const skills = opts.skills && opts.skills.length ? new Set(opts.skills) : null;
    const ctx = S.ctx({ skills, noCards: skills ? !skills.has('card') : false });
    let plans;
    if (skills) {
      // choose a tier each learnable can actually serve with the wanted formats
      pool = pool.filter(L => G.variants(L, ctx).some(v => skills.has(v.skill)));
      plans = weightedSample(pool, opts.n * 3).map(function (L) {
        const vs = G.variants(L, ctx).filter(v => skills.has(v.skill));
        if (!vs.length) return null;
        const natural = R.naturalTier(L.id);
        const tiers = U.uniq(vs.map(v => v.tier));
        const tier = tiers.sort((a, b) => Math.abs(a - natural) - Math.abs(b - natural))[0];
        return ex(L, tier);
      }).filter(Boolean).slice(0, opts.n);
    } else plans = fromPool(pool, opts.n);
    if (skills && skills.has('match') && plans.length >= 6) withMatches(plans, pool);
    return base('custom', 'Custom practice', U.plural(plans.length, 'question'), plans, { ctx, adapt: !skills, opts });
  };

  S.reading = function (L) {
    const steps = G.readingSteps(L).map(e => ({ kind: 'fixed', ex: e, L }));
    return base('reading', L.title, 'Reading · ' + L.ch.title, steps, { requeue: false, adapt: false, special: L, unit: L.unit, chapter: L.ch });
  };
  S.writing = function (L) {
    return base('writing', L.title, 'Writing · ' + L.ch.title, [{ kind: 'fixed', ex: G.writingStep(L), L }],
      { requeue: false, adapt: false, special: L, unit: L.unit, chapter: L.ch });
  };

  /* Turn a plan into a ready exercise (called by the player when the plan comes up). */
  S.realize = function (session, plan, bias) {
    if (plan.kind === 'fixed') return plan.ex;
    if (plan.kind === 'intro') return { type: 'intro', lid: plan.L.id, L: plan.L, untracked: true, noXp: true };
    if (plan.kind === 'guide') return { type: 'guide', unit: plan.unit, untracked: true, noXp: true };
    if (plan.kind === 'match') {
      const m = G.match(plan.Ls, session.ctx);
      if (m) return m;
      plan = { L: U.pick(plan.Ls), tier: 1 };
    }
    session.ctx.tts = RP.speech.available();
    let tier = U.clamp(plan.tier + (session.adapt ? bias || 0 : 0), 1, 4);
    if (plan.retry) tier = Math.max(1, Math.min(tier, plan.tier) - 1);
    // mastery runs: the first comeback after a miss is one step easier, the last one is at full difficulty
    if (session.mastery && plan.need >= S.MAX_NEED) tier = Math.max(1, plan.tier - 1);
    const e = G.make(plan.L, tier, session.ctx);
    if (e && plan.tag) e.tag = plan.tag;
    if (e && (plan.retry || plan.need)) e.tag = 'retry';
    return e;
  };
})(window.RP);
