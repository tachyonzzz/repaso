/* Repaso — the lesson player and the results screen.
   The player walks a session's plan queue: build the exercise, mount its widget, grade,
   record (memory, log, mistakes, XP), re-queue misses, adapt difficulty, finish. */
(function (RP) {
  'use strict';
  const U = RP.util, h = U.h, UI = RP.ui, C = RP.content, R = RP.srs, G = RP.game, S = RP.session, P = RP.progress;
  const PL = RP.play = { session: null, state: null, last: null };
  const TAGS = { new: 'New', review: 'Review', retry: 'Try again', mistake: 'Past mistake' };
  const countable = p => p.kind !== 'intro' && p.kind !== 'guide';

  PL.start = function (session) {
    if (!session || !session.plans.length) { UI.toast('Nothing to practice here yet.', { icon: 'info' }); return; }
    PL.session = session;
    PL.state = {
      queue: session.plans.slice(), i: 0, total: session.total0 || session.plans.filter(countable).length, cleared: session.done0 || 0,
      firstTotal: 0, firstRight: 0, misses: 0, combo: 0, maxCombo: 0, xp: 0, t0: Date.now(),
      missed: [], recent: [], fixed: 0, ups: 0, met: 0, failed: false, score: 0,
      active: 0, nextBreak: session.breakEvery || 0   // timed sessions: time counted while studying
    };
    PL.from = /^#\/(play|results)/.test(location.hash) ? ((PL.last && PL.last.from) || '#/learn') : (location.hash || '#/learn');
    RP.go('play');
  };

  /* ================= player ================= */
  PL.mount = function (root) {
    const session = PL.session, st = PL.state;
    if (!session || !st) { RP.go('learn'); return null; }
    let cur = null, phase = 'answer', ready = false, alive = true;
    const timed = !!session.timeLimit;
    const AWAY = 3 * 60e3;   // no taps or keys for this long: the clock stops until they come back
    let paused = false, lastTick = Date.now(), lastAct = Date.now(), ticker = null;
    const mastery = !!session.mastery;
    const clockEl = timed ? h('div.play__clock', { role: 'timer', 'aria-label': 'Time left' }) : mastery ? h('div.play__clock', { 'aria-live': 'off' }) : null;

    const fill = h('div.bar__fill');
    const comboEl = h('div.play__combo', { hidden: true });
    const body = h('main.play__body');
    const msg = h('div.fb', { hidden: true });
    const skipBtn = UI.btn('Skip', { kind: 'ghost', onclick: () => skip() });
    const mainBtn = UI.btn('Check', { kind: 'primary', onclick: () => primary() });
    const foot = h('footer.play__foot', h('div.play__foot-in', msg, h('div.play__actions', skipBtn, mainBtn)));
    const el = h('div.play',
      h('header.play__top',
        UI.btn('', { kind: 'ghost', icon: 'x', aria: 'Leave session', onclick: quit }),
        h('div.bar', { role: 'progressbar', 'aria-label': timed ? 'Time used' : 'Session progress' }, fill),
        comboEl, clockEl),
      h('p.play__title', h('b', session.title), session.sub ? ' · ' + session.sub : ''),
      body, foot);
    root.appendChild(el);

    const api = {
      ready(v) { ready = !!v; if (phase === 'answer') mainBtn.disabled = !ready; },
      auto(res) { if (phase === 'answer') settle(res); },
      say(text) { RP.speech.say(text); }
    };
    function bias() {
      if (!session.adapt || st.recent.length < 6) return 0;
      const acc = U.sum(st.recent) / st.recent.length;
      return acc >= 0.875 ? 1 : acc <= 0.5 ? -1 : 0;
    }
    /* ----- the clock for timed sessions ----- */
    function tick() {
      const now = Date.now();
      const away = now - lastAct > AWAY;
      if (!paused && !away && !document.hidden) st.active += now - lastTick;
      lastTick = now;
      if (!clockEl) return;
      const left = Math.max(0, session.timeLimit - st.active);
      clockEl.textContent = paused ? 'Paused' : away ? 'Paused while you are away' : left > 0 ? U.clock(left) + ' left' : 'Time is up: finish this one';
      clockEl.classList.toggle('is-low', left > 0 && left <= 60e3);
      fill.style.width = Math.round(100 * Math.min(1, st.active / session.timeLimit)) + '%';
    }
    const onVis = function () { if (document.hidden) tick(); else lastTick = Date.now(); };
    const onAct = function () { if (Date.now() - lastAct > AWAY) lastTick = Date.now(); lastAct = Date.now(); };
    if (timed) {
      ticker = setInterval(tick, 1000);
      document.addEventListener('visibilitychange', onVis);
      document.addEventListener('pointerdown', onAct, true);
      document.addEventListener('keydown', onAct, true);
    }
    function stopClock() {
      if (!timed) return;
      tick();
      clearInterval(ticker);
      document.removeEventListener('visibilitychange', onVis);
      document.removeEventListener('pointerdown', onAct, true);
      document.removeEventListener('keydown', onAct, true);
    }
    function showBreak() {
      paused = true; tick();
      const done = Math.round(st.active / 60e3);
      const el = h('div.cram-break',
        h('p.eyebrow', 'Break'),
        h('h2', done + ' minutes done'),
        h('p.muted', 'Stand up, drink some water and look away from the screen for five minutes. The clock is paused until you press Keep going.'),
        st.firstTotal ? h('p', U.plural(st.firstTotal, 'question') + ' so far, ' + U.pct(st.firstRight, st.firstTotal) + '% right on the first try.') : null);
      cur = { plan: { kind: 'break' }, ex: { type: 'break', untracked: true, noXp: true }, widget: { el, passive: true, check() {}, reveal() {} }, t0: Date.now() };
      phase = 'answer'; ready = true;
      U.clear(body); body.appendChild(h('section.ex', el));
      foot.className = 'play__foot'; msg.hidden = true;
      skipBtn.hidden = true; mainBtn.hidden = false; mainBtn.disabled = false;
      mainBtn.className = 'btn btn--primary'; mainBtn.lastChild.textContent = 'Keep going';
      mainBtn.focus();
    }

    function paintProgress() {
      if (timed) { tick(); comboEl.hidden = st.combo < 3; if (st.combo >= 3) { U.clear(comboEl); comboEl.appendChild(UI.icon('flame', 18)); comboEl.appendChild(h('b', String(st.combo))); } return; }
      fill.style.width = Math.round(100 * Math.min(1, st.cleared / Math.max(1, st.total))) + '%';
      if (mastery) clockEl.textContent = U.fmt(st.cleared) + ' of ' + U.fmt(st.total) + ' mastered';
      comboEl.hidden = st.combo < 3;
      if (st.combo >= 3) { U.clear(comboEl); comboEl.appendChild(UI.icon('flame', 18)); comboEl.appendChild(h('b', String(st.combo))); }
    }

    function next() {
      if (!alive) return;
      if (timed) {
        tick();
        if (st.active >= session.timeLimit) return finish();
        if (session.breakEvery && st.active >= st.nextBreak) { st.nextBreak += session.breakEvery; if (session.timeLimit - st.active > 5 * 60e3) return showBreak(); }
        if (st.queue.length - st.i < 4) st.queue = st.queue.concat(session.refill(st.active / session.timeLimit));
      }
      if (st.failed || st.i >= st.queue.length) return finish();
      const plan = st.queue[st.i];
      let ex = null;
      try { ex = S.realize(session, plan, bias()); } catch (e) { console.error(e); }
      if (!ex) { resolve(plan); st.i++; return next(); }
      show(plan, ex);
    }

    function show(plan, ex) {
      const widget = RP.widgets[ex.type](ex, api);
      cur = { plan, ex, widget, t0: Date.now() };
      phase = 'answer'; ready = false;
      U.clear(body);
      foot.className = 'play__foot';
      msg.hidden = true; U.clear(msg);
      if (ex.passage) body.appendChild(passage(ex.passage));
      const head = h('div.ex__head', h('p.ex__label', (ex.prompt && ex.prompt.label) || ''), ex.tag && TAGS[ex.tag] ? h('span.chip.chip--' + ex.tag, TAGS[ex.tag]) : null);
      const box = h('section.ex.ex--' + ex.type, widget.passive ? null : head, widget.passive ? null : UI.prompt(ex.prompt), widget.el);
      body.appendChild(box);
      body.scrollTop = 0; window.scrollTo(0, 0);
      const listening = !!(ex.prompt && ex.prompt.audioOnly);
      skipBtn.hidden = !!widget.passive || !!widget.selfChecking && !listening;
      skipBtn.lastChild.textContent = listening ? "Can't listen now" : 'Skip';
      mainBtn.hidden = !!widget.selfChecking;
      mainBtn.className = 'btn btn--primary';
      mainBtn.lastChild.textContent = widget.passive ? 'Continue' : 'Check';
      mainBtn.disabled = !widget.passive;
      paintProgress();
      if (ex.prompt && ex.prompt.say && (ex.prompt.audioOnly || ex.prompt.lang === 'es')) setTimeout(() => { if (alive && cur && cur.ex === ex) RP.speech.say(ex.prompt.say); }, 280);
      if (widget.focus) setTimeout(() => { if (alive && cur && cur.ex === ex) widget.focus(); }, 60);
    }

    function passage(p) {
      const text = p.lines.map(l => l[1]).join(' ');
      return h('details.passage', { open: true },
        h('summary', h('span', p.title), h('span.muted', 'Reading passage')),
        h('div.passage__body', { lang: 'es' }, p.lines.map(l => h('p', l[0] ? h('b.passage__who', l[0] + ' ') : null, l[1]))),
        UI.audio(text) ? h('div.passage__tools', UI.audio(text), h('span.muted', 'Listen to the passage')) : null);
    }

    function primary() {
      if (!cur) return;
      if (phase === 'feedback') return advance();
      if (cur.widget.passive) return advance();
      if (!ready) return;
      const res = cur.widget.check();
      if (res) settle(res);
    }
    function skip() {
      if (!cur || phase !== 'answer') return;
      const ex = cur.ex;
      if (ex.prompt && ex.prompt.audioOnly) {
        RP.speech.stop();
        RP.speech.muteUntil = Date.now() + 15 * 60e3;
        UI.toast('Listening questions are off for 15 minutes.', { icon: 'speaker' });
        const again = S.realize(session, Object.assign({}, cur.plan, { kind: cur.plan.kind === 'fixed' ? 'fixed' : cur.plan.kind }), bias());
        if (again && !(again.prompt && again.prompt.audioOnly)) return show(cur.plan, again);
        if (mastery) { later(cur.plan, 8); saveRun(true); } else resolve(cur.plan);
        st.i++; return next();
      }
      const correct = ex.type === 'choice' ? (ex.main || ex.options[ex.answer].text) : ex.type === 'table' ? ex.rows.map(r => r.main).join(', ') : (ex.full || ex.main || ex.model || '');
      settle({ ok: false, correct, given: '(skipped)', skipped: true,
        detail: ex.type === 'table' ? ex.rows.map(r => ({ lid: r.lid, ok: false })) : undefined,
        rows: ex.type === 'table' ? ex.rows.map(r => ({ ok: false, main: r.main })) : undefined });
    }

    function resolve(plan) { if (!plan.done && countable(plan)) { plan.done = true; if (!plan.extra) st.cleared++; } }
    function later(plan, gap) { st.queue.splice(Math.min(st.queue.length, st.i + (gap || 4) + U.int(gap ? 4 : 2)), 0, plan); }
    /* Max review: judge the plan's own item on its own. A sorting question holds several
       words; a slip on a different card must not count against this one. Any other card
       that was missed comes back too, until it is answered right twice in a row. */
    function master(plan, res, ex) {
      const mine = res.detail && plan.L ? res.detail.find(d => d.lid === plan.L.id) : null;
      const ok = mine ? mine.ok : res.ok;
      if (ok) {
        if (plan.need > 1) { plan.need--; later(plan, 8); }   // right once after a miss: once more, further out
        else resolve(plan);
      } else { plan.need = S.MAX_NEED; soon(plan); }
      (res.detail || []).forEach(function (d) {
        if (d.ok || (plan.L && d.lid === plan.L.id) || !C.byId[d.lid]) return;
        const ahead = st.queue.slice(st.i + 1).find(p => p.L && p.L.id === d.lid && !p.done);
        if (ahead) ahead.need = S.MAX_NEED;
        else soon({ L: C.byId[d.lid], tier: Math.max(2, ex.tier || 2), need: S.MAX_NEED, extra: true, tag: 'retry' });
      });
    }
    function soon(plan) { st.queue.splice(Math.min(st.queue.length, st.i + 3 + U.int(3)), 0, plan); }
    // Max review: keep the rest of the run in the saved state so it picks up where it stopped
    function saveRun(ok) {
      const run = RP.store.state.maxRun;
      if (!run) return;
      if (!ok) run.misses = (run.misses || 0) + 1;
      run.left = st.queue.slice(st.i + 1).filter(p => p.L && !p.done).map(p => [p.L.id, p.need || 0, p.tier, p.extra ? 1 : 0]);
    }

    function settle(res) {
      const ex = cur.ex, plan = cur.plan, now = Date.now();
      phase = 'feedback';
      cur.widget.reveal(res);
      const first = mastery ? !plan.need && !plan.seen : !plan.retry;
      plan.seen = true;
      const details = ex.untracked ? [] : (res.detail || [{ lid: ex.lid, ok: res.ok }]);
      const infos = details.map(function (d) {
        const info = R.answer(d.lid, d.ok, ex.tier, now);
        RP.store.state.log.push({ t: now, lid: d.lid, ok: d.ok ? 1 : 0, v: ex.variant, s: ex.skill, tier: ex.tier, ms: now - cur.t0 });
        if (!d.ok) {
          if (!res.soft) RP.store.state.mistakes.push({ lid: d.lid, t: now, given: res.given || '', correct: res.correct || '', tier: ex.tier, fixed: false });
          if (st.missed.indexOf(d.lid) < 0) st.missed.push(d.lid);
        } else if (session.fixing) {
          let any = false;
          RP.store.state.mistakes.forEach(m => { if (m.lid === d.lid && !m.fixed) { m.fixed = true; any = true; } });
          if (any) { st.fixed++; RP.store.count('fixed'); G.bump('fixed'); }
        }
        if (d.ok && info.tierAfter > info.tierBefore) st.ups++;
        if (info.wasNew && C.byId[d.lid] && C.byId[d.lid].type === 'vocab') st.met++;
        return Object.assign({ lid: d.lid, ok: d.ok }, info);
      });
      let xp = G.onAnswer({ ex, ok: res.ok, first, infos });
      if (ex.type === 'write') { const extra = Math.round((res.score || 0) / 5); G.addXp(extra); xp += extra; st.score = res.score || 0; }
      st.xp += xp;
      if (first && !ex.noXp) { st.firstTotal++; if (res.ok) st.firstRight++; st.recent.push(res.ok ? 1 : 0); if (st.recent.length > 8) st.recent.shift(); }
      if (res.ok) {
        st.combo++; st.maxCombo = Math.max(st.maxCombo, st.combo);
        if (!mastery) resolve(plan);
        if (st.combo === 5 || st.combo === 10 || st.combo === 20) UI.toast(st.combo + ' in a row', { icon: 'flame', ms: 1800 });
      } else {
        st.combo = 0; st.misses++;
        if (session.maxMiss != null && st.misses > session.maxMiss) st.failed = true;
        if (mastery) { /* handled below */ }
        else if (!session.requeue) resolve(plan);
        else if (res.detail) {
          resolve(plan);
          res.detail.filter(d => !d.ok && C.byId[d.lid]).forEach(function (d) {
            st.total++;
            later({ L: C.byId[d.lid], tier: Math.max(1, ex.tier || 1), retry: 1 });
          });
        } else if ((plan.retry || 0) < 2 && plan.L) { plan.retry = (plan.retry || 0) + 1; later(plan); }
        else resolve(plan);
      }
      if (mastery) { master(plan, res, ex); saveRun(res.ok); }
      RP.store.saveSoon();
      paintProgress();
      if (res.self) { RP.sfx(res.ok ? 'ok' : 'tap'); return advance(); }
      RP.sfx(res.ok ? 'ok' : 'bad');
      feedback(res, xp);
    }

    function feedback(res, xp) {
      const ex = cur.ex;
      U.clear(msg);
      const writing = ex.type === 'write';
      const title = res.ok ? (writing ? 'Checklist complete' : U.pick(['Correct', 'That is right', 'Yes', 'Correct'])) : writing ? 'Not everything is there yet' : res.skipped ? 'Here is the answer' : 'Not quite';
      msg.appendChild(h('div.fb__head', UI.icon(res.ok ? 'check' : 'x', 22), h('strong', title), xp ? h('span.fb__xp', '+' + xp + ' XP') : null));
      if (writing) msg.appendChild(h('p.fb__note', res.checks.filter(Boolean).length + ' of ' + res.checks.length + ' checklist items · ' + U.plural(res.words, 'word') + '. Compare yours with the model answer above.'));
      else if (!res.ok && res.correct) {
        const lines = String(res.correct).split('\n');
        msg.appendChild(h('div.fb__answer', h('span.fb__k', lines.length > 1 ? 'Correct sorting' : 'Answer'),
          lines.length > 1 ? h('ul', lines.map(l => h('li', { lang: 'es' }, l))) : h('b', lines[0])));
      } else if (res.ok && ex.main && ex.type === 'choice' && ex.prompt && /_____/.test(ex.prompt.text || '')) msg.appendChild(h('p.fb__note', { lang: 'es' }, ex.main));
      [res.note, ex.after, ex.explain].forEach(function (t) { if (t) msg.appendChild(h('p.fb__note', t)); });
      msg.hidden = false;
      foot.className = 'play__foot ' + (res.ok ? 'is-ok' : 'is-bad');
      skipBtn.hidden = true;
      mainBtn.hidden = false;
      mainBtn.disabled = false;
      mainBtn.className = 'btn ' + (res.ok ? 'btn--ok' : 'btn--bad');
      mainBtn.lastChild.textContent = st.failed ? 'See results' : 'Continue';
      mainBtn.focus();
      if (ex.sayAfter && !(ex.prompt && ex.prompt.audioOnly && !res.ok)) setTimeout(() => { if (alive) RP.speech.say(ex.sayAfter); }, 200);
      UI.flushPending();
    }

    function advance() {
      if (!cur) return;
      RP.speech.stop();
      if (cur.plan.kind === 'break') { paused = false; lastTick = lastAct = Date.now(); cur = null; return next(); }
      if (cur.widget.passive) resolve(cur.plan);
      st.i++;
      cur = null;
      next();
    }

    function finish() {
      alive = false;
      stopClock();
      if (mastery) saveRun(true);
      const sum = { total: st.firstTotal, right: st.firstRight, ms: timed ? st.active : Date.now() - st.t0, maxCombo: st.maxCombo, xp: st.xp, failed: st.failed, fixed: st.fixed, score: st.score };
      const before = G.level().n;
      const out = G.finish(session, sum);
      if (session.arcade) {
        const a = G.finishArcade(session.arcade, session.scopeKey, sum.right, false, true);
        a.bests.forEach(b => out.bests.push('Survival: ' + b.toLowerCase()));
        out.arcadeBest = a.best;
      }
      PL.last = { session, sum, out, missed: st.missed.slice(), ups: st.ups, met: st.met, leveled: G.level().n > before, from: PL.from };
      PL.session = null; PL.state = null;
      RP.sfx(st.failed ? 'bad' : 'done');
      RP.go('results');
    }

    function quit() {
      const leave = function () { alive = false; stopClock(); RP.speech.stop(); RP.store.save(); PL.session = null; PL.state = null; location.hash = PL.from && !/^#\/(play|results)/.test(PL.from) ? PL.from : '#/learn'; };
      if (!st.firstTotal) return leave();
      if (mastery) {
        UI.confirm('Stop here for now?', 'Your place is saved. Start Max review again from the Final tab to pick up where you left off.', 'Save and stop', 'bad').then(yes => { if (yes && alive) finish(); });
        return;
      }
      if (timed) {
        UI.confirm('End this cram session now?', 'You will see your results. Everything you answered is already saved.', 'End session', 'bad').then(yes => { if (yes && alive) finish(); });
        return;
      }
      UI.confirm('Leave this session?', 'Your answers so far are saved, but the session will not count as finished.', 'Leave', 'bad').then(yes => { if (yes) leave(); });
    }

    function onKey(e) {
      if (!alive || document.querySelector('.modal-back')) return;
      if (e.key === 'Escape') { quit(); return; }
      const inField = /^(INPUT|TEXTAREA)$/.test(e.target.tagName);
      if (e.key === 'Enter') {
        if (e.target.tagName === 'BUTTON' && e.target !== mainBtn && phase === 'answer' && !ready) return;
        e.preventDefault();
        if (cur && cur.widget.selfChecking && phase === 'answer') { if (cur.widget.key) cur.widget.key(e); return; }
        primary();
        return;
      }
      if (inField || phase !== 'answer' || !cur || !cur.widget.key) return;
      if (e.ctrlKey || e.metaKey || e.altKey) return;
      if (cur.widget.key(e)) e.preventDefault();
    }
    document.addEventListener('keydown', onKey);
    PL.peek = () => (cur ? { ex: cur.ex, phase } : null); // read-only hook used by automated walkthroughs
    next();
    return function unmount() { alive = false; stopClock(); document.removeEventListener('keydown', onKey); RP.speech.stop(); };
  };

  /* ================= results ================= */
  function again(session) {
    const chs = (session.chapters || []).map(id => C.chById[id]).filter(Boolean);
    switch (session.kind) {
      case 'lesson': { const n = P.next(session.unit); return n.done ? S.practice(session.unit) : S.lesson(session.unit, n.level, n.lesson); }
      case 'practice': return S.practice(session.unit);
      case 'legend': return S.legend(session.unit);
      case 'flash': return S.flash(session.unit);
      case 'due': return S.due();
      case 'mistakes': return S.mistakes();
      case 'weak': return S.weak();
      case 'mixed': return S.mixed(chs.length ? chs : C.chapters);
      case 'review': return S.chapterReview(session.chapter);
      case 'test': return S.test(session.chapter);
      case 'final': return S.final();
      case 'cram': return S.cram(session.minutes);
      case 'max': return S.maxRun() ? S.max() : null;
      case 'custom': return S.custom(session.opts);
      case 'survival': return RP.arcade.survivalSession(session.chapters);
      default: return null;
    }
  }

  PL.results = function (root) {
    const data = PL.last;
    if (!data) { RP.go('learn'); return null; }
    const session = data.session, sum = data.sum, out = data.out;
    const acc = sum.total ? Math.round(100 * sum.right / sum.total) : 100;
    const totalXp = sum.xp + out.bonus;
    let head, sub = session.title + (session.sub ? ' · ' + session.sub : '');
    let party = false;
    if (session.kind === 'legend') { head = sum.failed ? 'Run over' : 'Legendary run cleared'; party = !sum.failed; }
    else if (session.kind === 'test' || session.kind === 'final') { head = out.test.passed ? (session.kind === 'final' ? 'Final practice passed: ' : 'Test passed: ') + out.test.score + '%' : 'Not yet: ' + out.test.score + '%'; party = out.test.passed; }
    else if (session.kind === 'survival') head = 'Survival: ' + sum.right + ' correct';
    else if (session.kind === 'writing') head = 'Writing saved';
    else if (session.kind === 'max') { head = out.max.complete ? 'Max review complete' : 'Max review saved'; party = out.max.complete; }
    else if (session.kind === 'cram') head = sum.ms >= session.timeLimit - 2000 ? 'Cram session complete' : 'Cram session saved';
    else if (acc === 100 && sum.total >= 5) { head = 'No mistakes'; party = true; }
    else if (acc >= 90) head = 'Strong session';
    else if (acc >= 70) head = 'Solid progress';
    else head = 'Tough set, and that is where the learning is';
    if (out.unit && out.unit.leveled) party = true;

    const xpEl = h('b', '0');
    const ledger = h('dl.ledger',
      h('div', h('dt', 'XP earned'), h('dd', '+', xpEl)),
      sum.total ? h('div', h('dt', 'Accuracy'), h('dd', acc + '%', h('span.muted', ' (' + sum.right + ' of ' + sum.total + ' on the first try)'))) : null,
      h('div', h('dt', 'Time'), h('dd', U.clock(sum.ms))),
      sum.maxCombo >= 3 ? h('div', h('dt', 'Longest run'), h('dd', sum.maxCombo + ' in a row')) : null,
      data.met ? h('div', h('dt', 'New words met'), h('dd', String(data.met))) : null,
      data.ups ? h('div', h('dt', 'Moved up a mastery tier'), h('dd', U.plural(data.ups, 'item'))) : null,
      sum.fixed ? h('div', h('dt', 'Mistakes fixed'), h('dd', String(sum.fixed))) : null);

    const notes = out.notes.concat(out.bests.map(b => ({ text: b, xp: 0 })));
    const lvl = G.level();
    const wrap = h('div.results',
      h('p.eyebrow', sub),
      h('h1.results__head', head),
      session.kind === 'test' || session.kind === 'final' ? h('p.muted', out.test.passed ? 'Best score so far: ' + out.test.best + '%.' : 'You need 80% to pass. Review what you missed and try again.') : null,
      session.kind === 'legend' && sum.failed ? h('p.muted', 'A legendary run allows 3 mistakes. Practice the section and try again.') : null,
      session.kind === 'survival' ? h('p.muted', 'Your best for these chapters: ' + out.arcadeBest + ' correct.') : null,
      session.kind === 'cram' ? h('p.muted', sum.ms >= session.timeLimit - 2000 ? 'Everything you answered is saved in your memory schedule. Get some sleep: it locks in what you studied.'
        : 'You stopped with ' + U.clock(session.timeLimit - sum.ms) + ' left. Everything you answered is saved.') : null,
      session.kind === 'max' ? h('p.muted', out.max.complete ? 'Every word and grammar point in the course, each one answered right, and every miss answered right twice in a row. ' + U.plural(out.max.misses, 'miss', 'misses') + ' along the way.'
        : U.fmt(out.max.done) + ' of ' + U.fmt(out.max.total) + ' mastered. Your place is saved: open Max review in the Final tab to carry on.') : null,
      ledger,
      notes.length ? h('ul.bonus', notes.map(n => h('li', UI.icon('star', 16), h('span', n.text), n.xp ? h('b', '+' + n.xp + ' XP') : null))) : null,
      h('div.levelrow', h('span.levelrow__n', 'Level ' + lvl.n), UI.meter(lvl.pct, 'meter--brand'), h('span.muted', U.fmt(lvl.into) + ' / ' + U.fmt(lvl.span) + ' XP')));

    if (session.kind === 'lesson' && out.unit) {
      const us = P.unitStats(session.unit);
      wrap.appendChild(h('div.results__unit', h('div', h('b', session.unit.title), h('span.muted', us.level >= 5 ? 'All five levels finished' : 'Level ' + us.level + ' of 5 finished' + (us.per > 1 ? ' · lesson ' + us.lesson + ' of ' + us.per + ' in the next' : ''))), UI.pips(us.level, us.legend)));
    }
    if (data.missed.length) {
      const list = data.missed.map(id => C.byId[id]).filter(Boolean).slice(0, 14);
      wrap.appendChild(h('section.results__missed', h('h2', 'Worth another look'),
        h('ul.wordlist', list.map(function (L) { const t = C.label(L); return h('li', UI.audio(L.say || t.es), h('span.es', { lang: 'es' }, t.es), h('span.en', t.en)); })),
        data.missed.length > list.length ? h('p.muted', 'And ' + (data.missed.length - list.length) + ' more.') : null));
    }

    const actions = h('div.results__actions');
    const nextSession = session.kind === 'legend' && !sum.failed ? null : again(session);
    const back = () => { location.hash = data.from && !/play|results/.test(data.from) ? data.from : '#/learn'; };
    if (data.missed.length && session.kind !== 'mistakes') {
      actions.appendChild(UI.btn('Practice what I missed', { icon: 'loop', onclick: () => PL.start(S.fromLids(data.missed)) }));
    }
    actions.appendChild(UI.btn('Done', { onclick: back }));
    if (nextSession && nextSession.plans.length) {
      const label = session.kind === 'lesson' ? (P.next(session.unit).done ? 'Keep practicing' : 'Next lesson')
        : session.kind === 'test' || session.kind === 'final' || (session.kind === 'legend' && sum.failed) ? 'Try again' : session.kind === 'survival' ? 'Play again' : 'Keep going';
      const b = UI.btn(label, { kind: 'primary', icon: 'right', onclick: () => PL.start(nextSession) });
      actions.appendChild(b);
      setTimeout(() => b.focus({ preventScroll: true }), 50);
    }
    wrap.appendChild(actions);
    root.appendChild(h('div.results-wrap', wrap));
    UI.count(xpEl, totalXp, 800);
    if (party || data.leveled) UI.confetti();
    UI.flushPending();
    const onKey = function (e) { if (e.key === 'Escape') back(); };
    document.addEventListener('keydown', onKey);
    return function () { document.removeEventListener('keydown', onKey); };
  };
})(window.RP);
