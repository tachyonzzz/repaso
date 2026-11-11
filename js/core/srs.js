/* Repaso — spaced repetition and mastery.
   Every learnable (a word, a phrase, a sentence, a grammar point) has a stage 0-8.
   A correct answer moves it up one stage and pushes its next review further out;
   a miss drops it two stages and brings it back within a minute.
   Recognition alone (multiple choice) cannot push a word past "familiar":
   the higher stages need recall (spelling, typing, building). */
(function (RP) {
  'use strict';
  const U = RP.util;
  const MIN = 60e3, HOUR = 36e5, DAY = 864e5;
  const INTERVAL = [0, 1 * MIN, 8 * MIN, 4 * HOUR, 1 * DAY, 3 * DAY, 7 * DAY, 16 * DAY, 40 * DAY];
  const TIER_OF = [0, 1, 1, 2, 3, 3, 4, 4, 4];
  const STRENGTH = [0, 0.15, 0.3, 0.5, 0.7, 0.85, 1, 1, 1];
  const CAP_BY_TIER = [3, 3, 5, 8, 8]; // highest stage reachable through each exercise tier

  const R = RP.srs = {
    INTERVAL,
    TIERS: ['New', 'Learning', 'Familiar', 'Strong', 'Mastered'],
    get(id) { return RP.store.state.items[id] || null; },
    rec(id) {
      const items = RP.store.state.items;
      if (!items[id]) items[id] = { st: 0, due: 0, seen: 0, ok: 0, bad: 0, last: 0, lapses: 0 };
      return items[id];
    },
    stage(id) { const r = R.get(id); return r ? r.st : 0; },
    tier(id) { return TIER_OF[R.stage(id)]; },
    strength(id) { return STRENGTH[R.stage(id)]; },
    seen(id) { const r = R.get(id); return !!r && r.seen > 0; },
    isDue(id, now) {
      const r = R.get(id);
      return !!r && r.st > 0 && (now || Date.now()) >= r.due;
    },
    // 0 = not due; grows the longer an item has been overdue relative to its interval
    urgency(id, now) {
      const r = R.get(id);
      if (!r || r.st === 0) return 0;
      now = now || Date.now();
      if (now < r.due) return 0;
      return 1 + (now - r.due) / Math.max(MIN, INTERVAL[r.st]);
    },
    accuracy(id) {
      const r = R.get(id);
      return r && (r.ok + r.bad) ? r.ok / (r.ok + r.bad) : null;
    },
    /* Record an answer. tier: 1 recognise, 2 cued, 3 recall, 4 apply. */
    answer(id, ok, tier, now) {
      now = now || Date.now();
      const r = R.rec(id);
      const before = r.st, wasNew = r.seen === 0;
      const wasDue = r.st > 0 && now >= r.due;
      r.seen++;
      if (ok) {
        r.ok++;
        const early = r.st > 0 && now < r.last + INTERVAL[r.st] * 0.5;
        const cap = CAP_BY_TIER[U.clamp(tier || 1, 0, 4)];
        if (!early && r.st < cap) r.st++;
        if (!early || r.st !== before) r.due = now + INTERVAL[r.st];
        r.last = now;
      } else {
        r.bad++;
        if (r.st >= 3) r.lapses++;
        r.st = r.st <= 1 ? 1 : Math.max(1, r.st - 2);
        r.due = now + MIN;
        r.last = now;
      }
      return {
        before, after: r.st, wasNew, wasDue,
        tierBefore: TIER_OF[before], tierAfter: TIER_OF[r.st]
      };
    },
    /* Which exercise tier suits this item right now (before adaptive bias). */
    naturalTier(id) {
      const st = R.stage(id);
      if (st <= 1) return 1;
      if (st === 2) return 2;
      if (st <= 4) return 3;
      return U.chance(0.5) ? 4 : 3;
    },
    summary(ids) {
      const out = { n: ids.length, tiers: [0, 0, 0, 0, 0], due: 0, strength: 0, seen: 0 };
      const now = Date.now();
      ids.forEach(function (id) {
        const st = R.stage(id);
        out.tiers[TIER_OF[st]]++;
        out.strength += STRENGTH[st];
        if (R.seen(id)) out.seen++;
        if (R.isDue(id, now)) out.due++;
      });
      out.strength = ids.length ? out.strength / ids.length : 0;
      return out;
    }
  };
})(window.RP);
