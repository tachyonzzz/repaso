/* Repaso — the main screens: Learn, a section page, Review, Progress, Settings. */
(function (RP) {
  'use strict';
  const U = RP.util, h = U.h, UI = RP.ui, C = RP.content, R = RP.srs, G = RP.game, S = RP.session, P = RP.progress, PL = RP.play;
  const SC = RP.screens = {};
  const st = () => RP.store.state;

  function startNext(unit) {
    const n = P.next(unit);
    PL.start(n.done ? S.practice(unit) : S.lesson(unit, n.level, n.lesson));
  }
  const unitHref = u => '#/unit/' + u.uid;
  const itemWord = u => (u.core.every(L => L.type === 'vocab') ? (u.kind === 'phrase' ? 'phrase' : 'word') : u.core.some(L => L.type === 'sent') ? 'sentence' : 'item');

  /* ================= Learn ================= */
  SC.learn = function (root, arg) {
    const ch = C.chById[arg] || C.chById[st().lastChapter] || P.suggestion().ch;
    st().lastChapter = ch.id;
    const cs = P.chapterStats(ch);

    const tabs = h('div.chtabs', { role: 'tablist', 'aria-label': 'Chapters' }, C.chapters.map(function (c) {
      const s = P.chapterStats(c);
      return h('a.chtab.hue-' + c.hue + (c === ch ? '.is-on' : ''), { href: '#/learn/' + c.id, role: 'tab', 'aria-selected': c === ch ? 'true' : 'false', title: c.name },
        h('span.chtab__n', String(c.n)), h('span.chtab__bar', h('i', { style: { width: Math.round(s.pct * 100) + '%' } })));
    }));

    const dueBtn = cs.due ? UI.btn('Review ' + cs.due + ' due', { small: true, icon: 'loop', onclick: () => PL.start(S.due([ch.id])) }) : null;
    const summary = h('section.card.chsum.hue-' + ch.hue,
      h('div.chsum__top',
        UI.ring(cs.pct, Math.round(cs.pct * 100) + '%', 72),
        h('div.chsum__text', h('p.eyebrow', ch.title), h('h1', ch.name), h('p.muted', ch.blurb))),
      h('div.chsum__stats',
        h('div', h('span.muted', 'Memory'), UI.tierBar(cs.tiers), UI.tierLegend(cs.tiers)),
        h('div.chsum__row', h('span', h('b', String(cs.solid)), ' of ' + cs.units + ' sections at level 3 or higher'),
          cs.testPassed ? h('span.chip.chip--good', 'Test passed · ' + cs.testBest + '%') : cs.testBest ? h('span.chip', 'Best test: ' + cs.testBest + '%') : null, dueBtn)));

    const list = function (title, units) {
      if (!units.length) return null;
      return h('section.unitgroup', h('h2', title), h('ol.units', units.map(unitRow)));
    };
    function unitRow(u) {
      const s = P.unitStats(u);
      const n = P.next(u);
      const label = s.level === 0 && s.lesson === 0 ? 'Start' : n.done ? 'Practice' : 'Continue';
      const row = h('li.unit',
        h('a.unit__main', { href: unitHref(u) },
          h('span.unit__badge.hue-' + ch.hue + (s.level >= 5 ? '.is-max' : ''), s.legend ? UI.icon('crown', 22) : h('b', String(s.level))),
          h('span.unit__text',
            h('span.unit__title', { lang: 'es' }, u.title),
            h('span.unit__en', u.en),
            h('span.unit__meta', UI.pips(s.level, s.legend), h('span', U.plural(s.n, itemWord(u)) + (s.mastery.due ? ' · ' + s.mastery.due + ' due' : ''))))),
        UI.btn(label, { small: true, kind: n.done ? null : 'primary', onclick: () => startNext(u), aria: label + ': ' + u.title }));
      return row;
    }
    function specialRow(u) {
      const s = P.unitStats(u);
      return h('li.unit',
        h('a.unit__main', { href: unitHref(u) },
          h('span.unit__badge.hue-' + ch.hue, UI.icon(u.special === 'reading' ? 'book' : 'pencil', 22)),
          h('span.unit__text', h('span.unit__title', { lang: 'es' }, u.title), h('span.unit__en', u.en),
            h('span.unit__meta', h('span', s.done + ' of ' + s.n + ' finished')))),
        UI.link('Open', unitHref(u), { small: true }));
    }
    function actionRow(icon, title, sub, label, fn, kind) {
      return h('li.unit', h('div.unit__main',
        h('span.unit__badge.hue-' + ch.hue, UI.icon(icon, 22)),
        h('span.unit__text', h('span.unit__title', title), h('span.unit__en', sub))),
        UI.btn(label, { small: true, kind, onclick: fn }));
    }

    const practice = h('section.unitgroup', h('h2', 'Práctica'), h('ol.units',
      ch.units.filter(u => u.special).map(specialRow),
      actionRow('layers', 'Mixed practice', 'Everything in the chapter, shakiest items first', 'Start', () => PL.start(S.mixed([ch]))),
      actionRow('loop', 'Chapter review', 'A share of every section, for before a quiz', 'Start', () => PL.start(S.chapterReview(ch))),
      actionRow('medal', 'Chapter test', 'One attempt per question. Pass at 80%.' + (cs.testBest ? ' Best: ' + cs.testBest + '%.' : ''), 'Take test', () => PL.start(S.test(ch)), 'ink')));

    const main = h('div.col-main', tabs, summary,
      list('Vocabulario', ch.units.filter(u => u.group === 'vocab')),
      list('Gramática', ch.units.filter(u => u.group === 'grammar')), practice);

    root.appendChild(h('div.cols', main, rail()));
    return null;
  };

  // right-hand column on Learn: what to do next, daily challenges, streak and level
  function rail() {
    const sug = P.suggestion();
    const sn = P.next(sug);
    const due = P.dueList().length;
    const lvl = G.level();
    const streak = G.streak();
    const quests = G.quests();
    return h('aside.col-rail',
      h('section.card.next',
        h('p.eyebrow', sn.done ? 'Keep it fresh' : st().last ? 'Pick up where you left off' : 'Start here'),
        h('h2', { lang: 'es' }, sug.title),
        h('p.muted', sug.ch.title + ' · ' + (sn.done ? 'all levels finished' : 'level ' + sn.level + ', ' + P.LEVEL_NAMES[sn.level].toLowerCase())),
        UI.btn(sn.done ? 'Practice' : 'Start lesson', { kind: 'primary', block: true, icon: 'right', onclick: () => startNext(sug) }),
        due ? UI.btn('Review ' + due + ' due', { block: true, icon: 'loop', onclick: () => PL.start(S.due()) }) : null),
      h('section.card',
        h('div.card__head', h('h2', 'Daily challenges'), h('a.textlink', { href: '#/challenges' }, 'All')),
        h('ul.quests', quests.map(q => h('li.quest' + (q.done ? '.is-done' : ''),
          h('div.quest__row', h('span', q.text), h('b', q.done ? 'Done' : q.prog + ' / ' + q.goal)), UI.meter(q.prog / q.goal, q.done ? 'meter--ok' : 'meter--brand'))))),
      h('section.card.me',
        h('div.me__row', h('span.me__k', UI.icon('flame', 18), 'Streak'), h('b', U.plural(streak, 'day')),
          h('span.muted', G.studiedToday() ? 'Studied today' : streak ? 'Study today to keep it' : 'Finish a lesson to start one')),
        h('div.me__row', h('span.me__k', UI.icon('star', 18), 'Level ' + lvl.n), h('b', U.fmt(st().xp) + ' XP'), UI.meter(lvl.pct, 'meter--brand'),
          h('span.muted', U.fmt(lvl.span - lvl.into) + ' XP to level ' + (lvl.n + 1)))));
  }

  /* ================= a section (unit) ================= */
  SC.unit = function (root, arg) {
    const u = C.unitById[arg];
    if (!u) { RP.go('learn'); return null; }
    st().lastChapter = u.ch.id;
    const ch = u.ch;
    const head = h('header.pagehead',
      h('a.textlink.back', { href: '#/learn/' + ch.id }, UI.icon('left', 16), ch.title),
      h('h1', { lang: 'es' }, u.title), h('p.muted', u.en));
    if (u.special) { root.appendChild(h('div.page', head, specialBody(u))); return null; }

    const s = P.unitStats(u);
    const n = P.next(u);
    let chosen = n.level;
    const per = s.per;
    const hasVocab = P.core(u).some(L => L.type === 'vocab');

    const startBtn = UI.btn('', { kind: 'primary', icon: 'right', onclick: go });
    const startNote = h('p.muted');
    const steps = h('ol.levels', [1, 2, 3, 4, 5].map(function (lv) {
      const done = lv <= s.level;
      return h('li', h('button.level' + (done ? '.is-done' : ''), { type: 'button', onclick: () => pick(lv), 'aria-pressed': 'false' },
        h('span.level__n', done ? UI.icon('check', 16) : String(lv)), h('span.level__name', P.LEVEL_NAMES[lv]), h('span.level__blurb', P.LEVEL_BLURB[lv])));
    }));
    function pick(lv) {
      chosen = lv;
      Array.prototype.forEach.call(steps.querySelectorAll('.level'), function (b, i) {
        b.classList.toggle('is-on', i + 1 === lv); b.setAttribute('aria-pressed', i + 1 === lv ? 'true' : 'false');
      });
      const k = lv === s.level + 1 ? s.lesson : 0;
      startBtn.lastChild.textContent = lv <= s.level ? 'Replay level ' + lv : lv === s.level + 1 ? (s.level === 0 && s.lesson === 0 ? 'Start level 1' : 'Continue level ' + lv) : 'Skip ahead to level ' + lv;
      startNote.textContent = lv > s.level + 1 ? 'Score 80% or better and levels 1 to ' + (lv - 1) + ' count as finished.'
        : lv <= s.level ? 'Replaying does not change your level. It still feeds your memory schedule.'
          : per > 1 ? 'Lesson ' + (k + 1) + ' of ' + per + ' in this level.' : 'One lesson finishes this level.';
    }
    function go() {
      const k = chosen === s.level + 1 ? s.lesson : U.int(per);
      PL.start(S.lesson(u, chosen, k));
    }

    const legendOpen = s.level >= 3;
    const side = h('div.unit-actions',
      UI.btn('Practice', { icon: 'layers', onclick: () => PL.start(S.practice(u)), title: 'A mixed set chosen from what you are shakiest on' }),
      hasVocab ? UI.btn('Flashcards', { icon: 'cards', onclick: () => PL.start(S.flash(u)) }) : null,
      UI.btn(s.legend ? 'Legendary (cleared)' : 'Legendary run', { icon: legendOpen ? 'crown' : 'lock', disabled: !legendOpen, onclick: () => PL.start(S.legend(u)),
        title: legendOpen ? '20 hard questions, 3 mistakes allowed' : 'Finish level 3 to unlock' }));

    const body = h('div.page', head,
      h('section.card.startcard.hue-' + ch.hue,
        h('div.startcard__top', h('div', h('p.eyebrow', s.level >= 5 ? 'All five levels finished' : 'Level ' + s.level + ' of 5 finished'), UI.pips(s.level, s.legend)),
          h('div.startcard__go', startBtn)),
        startNote, steps, side,
        legendOpen ? null : h('p.muted.small', 'Legendary run unlocks when you finish level 3.')),
      h('section.card',
        h('div.card__head', h('h2', 'Memory'), s.mastery.due ? UI.btn('Review ' + s.mastery.due + ' due', { small: true, icon: 'loop', onclick: () => PL.start(S.practice(u)) }) : null),
        UI.tierBar(s.mastery.tiers), UI.tierLegend(s.mastery.tiers),
        h('p.muted.small', 'Items move up when you answer them correctly after a gap, and drop back when you miss them. The top tiers need recall (typing, spelling, building), not just multiple choice.')),
      u.guide ? h('section.card', h('h2', 'Guide'), UI.guide(u)) : null,
      h('section.card', h('h2', itemsTitle(u)), wordList(u)));
    root.appendChild(body);
    pick(chosen);
    return null;
  };

  function itemsTitle(u) {
    const core = P.core(u);
    if (core.every(L => L.type === 'vocab')) return 'Words in this section (' + core.length + ')';
    if (core.every(L => L.type === 'sent')) return 'Sentences in this section (' + core.length + ')';
    return 'What this section covers (' + core.length + ')';
  }
  function wordList(u) {
    const rows = P.core(u).map(function (L) {
      const t = C.label(L), tier = R.tier(L.id), acc = R.accuracy(L.id);
      return h('li', UI.audio(L.type === 'cell' ? '' : (L.say || t.es)), h('span.es', { lang: 'es' }, t.es), h('span.en', t.en),
        h('span.tierchip.tier-' + tier, R.TIERS[tier]), h('span.muted.acc', acc == null ? '' : Math.round(acc * 100) + '%'));
    });
    const extra = P.extra(u);
    return h('div', h('ul.wordlist.wordlist--full', rows),
      extra.length ? h('p.muted.small', 'Plus ' + U.plural(extra.length, 'practice sentence') + ' and dialog' + (extra.length === 1 ? '' : 's') + ' built from these words.') : null);
  }
  function specialBody(u) {
    const us = RP.store.unit(u.uid);
    const done = us.done || {};
    return h('section.card', h('ol.units', u.all.map(function (L) {
      const score = done[L.id];
      const reading = u.special === 'reading';
      return h('li.unit', h('div.unit__main',
        h('span.unit__badge.hue-' + u.ch.hue, score != null ? UI.icon('check', 22) : UI.icon(reading ? 'book' : 'pencil', 22)),
        h('span.unit__text', h('span.unit__title', L.title),
          h('span.unit__en', reading ? U.plural(L.questions.length, 'question') : L.task),
          score != null ? h('span.unit__meta', h('span', reading ? 'Best: ' + score + '%' : 'Checklist: ' + score + '%')) : null)),
        UI.btn(score != null ? 'Again' : 'Start', { small: true, kind: score != null ? null : 'primary', onclick: () => PL.start(reading ? S.reading(L) : S.writing(L)) }));
    })));
  }

  /* ================= Review ================= */
  SC.review = function (root) {
    const due = P.dueList();
    const open = P.openMistakes();
    const weak = P.weakest(15);
    const pref = st().reviewPrefs || (st().reviewPrefs = { chapters: C.chapters.map(c => c.id), n: 20, skills: [] });
    pref.chapters = pref.chapters.filter(id => C.chById[id]);

    const dueBy = C.chapters.map(c => ({ c, n: due.filter(L => L.ch === c).length })).filter(x => x.n);
    const row = (icon, title, sub, btn) => h('li.unit', h('div.unit__main', h('span.unit__badge', UI.icon(icon, 22)),
      h('span.unit__text', h('span.unit__title', title), h('span.unit__en', sub))), btn);

    const chips = function (list, selected, onchange, label) {
      return h('div.chips', { role: 'group', 'aria-label': label }, list.map(function (it) {
        const b = h('button.chipbtn' + (selected.indexOf(it.id) >= 0 ? '.is-on' : ''), { type: 'button', 'aria-pressed': selected.indexOf(it.id) >= 0 ? 'true' : 'false' }, it.label);
        b.addEventListener('click', function () {
          const at = selected.indexOf(it.id);
          if (at >= 0) selected.splice(at, 1); else selected.push(it.id);
          b.classList.toggle('is-on', at < 0); b.setAttribute('aria-pressed', at < 0 ? 'true' : 'false');
          RP.store.saveSoon();
          if (onchange) onchange();
        });
        return b;
      }));
    };
    const lengths = h('div.seg', { role: 'group', 'aria-label': 'Number of questions' }, [10, 20, 40, 60].map(function (n) {
      const b = h('button.seg__btn' + (pref.n === n ? '.is-on' : ''), { type: 'button' }, String(n));
      b.addEventListener('click', function () { pref.n = n; Array.prototype.forEach.call(lengths.children, x => x.classList.toggle('is-on', x === b)); RP.store.saveSoon(); });
      return b;
    }));
    const skillList = Object.keys(RP.gen.SKILLS).filter(k => k !== 'read' && k !== 'write' && (k !== 'listen' || RP.speech.canSpeak())).map(k => ({ id: k, label: RP.gen.SKILLS[k] }));
    const startCustom = function () {
      if (!pref.chapters.length) return UI.toast('Pick at least one chapter.', { icon: 'info' });
      const sess = pref.skills.length ? S.custom({ chapters: pref.chapters.slice(), skills: pref.skills.slice(), n: pref.n })
        : S.mixed(pref.chapters.map(id => C.chById[id]).sort((a, b) => a.n - b.n), pref.n);
      PL.start(sess);
    };

    root.appendChild(h('div.page',
      h('header.pagehead', h('h1', 'Review'), h('p.muted', 'Short sessions built from what your memory needs right now.')),
      h('section.card', h('ol.units',
        row('clock', due.length ? U.plural(due.length, 'item') + ' due' : 'Nothing is due right now',
          due.length ? dueBy.map(x => 'Ch. ' + x.c.n + ': ' + x.n).join(' · ') : 'Items come due on a widening schedule: a minute, 8 minutes, 4 hours, a day, 3 days, a week…',
          UI.btn('Review', { small: true, kind: 'primary', disabled: !due.length, onclick: () => PL.start(S.due()) })),
        row('loop', open.length ? U.plural(open.length, 'mistake') + ' to fix' : 'No open mistakes',
          open.length ? 'Get each one right here and it leaves the list.' : 'Anything you miss in a lesson is saved here until you fix it.',
          UI.btn('Fix', { small: true, kind: open.length ? 'primary' : null, disabled: !open.length, onclick: () => PL.start(S.mistakes()) })),
        row('target', 'Weak spots', weak.length ? 'The ' + weak.length + ' items you miss most often.' : 'Shows up once you have answered a few things more than once.',
          UI.btn('Practice', { small: true, disabled: weak.length < 3, onclick: () => PL.start(S.weak()) })))),
      h('section.card',
        h('h2', 'Build your own review'),
        h('p.muted', 'Mix chapters for a cumulative review, or drill one kind of exercise.'),
        h('h3.label', 'Chapters'), chips(C.chapters.map(c => ({ id: c.id, label: 'Ch. ' + c.n })), pref.chapters, null, 'Chapters'),
        h('h3.label', 'Exercise types ', h('span.muted', '(none selected = all, matched to your level)')), chips(skillList, pref.skills, null, 'Exercise types'),
        h('h3.label', 'Questions'), lengths,
        h('div.card__foot', UI.btn('Start review', { kind: 'primary', icon: 'right', onclick: startCustom }))),
      open.length ? h('section.card', h('h2', 'Open mistakes'),
        h('ul.wordlist.wordlist--full', open.slice(0, 30).map(function (m) {
          const L = C.byId[m.lid], t = C.label(L);
          return h('li', UI.audio(L.type === 'cell' ? '' : (L.say || t.es)), h('span.es', { lang: 'es' }, t.es), h('span.en', t.en),
            h('span.muted.acc', m.given && m.given !== '(skipped)' ? 'you: ' + m.given : ''));
        })), open.length > 30 ? h('p.muted.small', 'And ' + (open.length - 30) + ' more.') : null) : null));
    return null;
  };

  /* ================= Progress ================= */
  SC.progress = function (root) {
    const lvl = G.level(), tot = P.totals(), s = st();
    const days = [];
    const today = U.dayKey();
    for (let i = 13; i >= 0; i--) { const k = U.shiftDay(today, -i); days.push({ k, d: s.days[k] || { xp: 0, lessons: 0, ok: 0, total: 0 } }); }
    const maxXp = Math.max(50, Math.max.apply(null, days.map(x => x.d.xp)));
    const dayName = k => ['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'][new Date(k.split('-')[0], k.split('-')[1] - 1, k.split('-')[2]).getDay()];

    // accuracy by exercise type, from the answer log
    const bySkill = {};
    s.log.forEach(function (e) { const k = e.s || 'choice'; const b = bySkill[k] || (bySkill[k] = { ok: 0, n: 0 }); b.n++; b.ok += e.ok; });
    const skills = Object.keys(bySkill).filter(k => bySkill[k].n >= 5).sort((a, b) => bySkill[b].n - bySkill[a].n);
    const allTime = U.sum(Object.keys(s.days).map(k => s.days[k].total || 0));
    const allOk = U.sum(Object.keys(s.days).map(k => s.days[k].ok || 0));
    const minutes = Math.round(U.sum(Object.keys(s.days).map(k => s.days[k].ms || 0)) / 60000);
    const ach = G.achievements();
    const got = ach.filter(a => a.got).length;
    const bests = s.bests;
    const bestRows = [['Longest run of correct answers', bests.combo], ['Most XP in one day', bests.dayXp], ['Speed Round', bests.speed], ['Match Rush (seconds left)', bests.rush],
      ['Survival', bests.survival], ['Verb Sprint', bests.sprint]].filter(r => r[1] != null);

    root.appendChild(h('div.page',
      h('header.pagehead', h('h1', 'Progress')),
      h('section.card.overview',
        h('div.overview__lvl', UI.ring(lvl.pct, String(lvl.n), 84), h('div', h('p.eyebrow', 'Level'), h('p.big', U.fmt(s.xp) + ' XP'), h('p.muted', U.fmt(lvl.span - lvl.into) + ' XP to level ' + (lvl.n + 1)))),
        h('dl.ledger.ledger--tight',
          h('div', h('dt', 'Streak'), h('dd', U.plural(G.streak(), 'day'), h('span.muted', ' · best ' + s.streak.best))),
          h('div', h('dt', 'Words at Familiar or better'), h('dd', tot.learned + ' of ' + tot.words)),
          h('div', h('dt', 'Words mastered'), h('dd', String(tot.mastered))),
          h('div', h('dt', 'Questions answered'), h('dd', U.fmt(allTime), allTime ? h('span.muted', ' · ' + U.pct(allOk, allTime) + '% correct') : null)),
          h('div', h('dt', 'Time studying'), h('dd', minutes >= 60 ? Math.floor(minutes / 60) + ' h ' + (minutes % 60) + ' min' : minutes + ' min')))),
      h('section.card', h('h2', 'Last 14 days'),
        h('div.days', { role: 'img', 'aria-label': 'XP earned on each of the last 14 days' }, days.map(x => h('div.day' + (x.k === today ? '.is-today' : ''),
          { title: x.k + ': ' + x.d.xp + ' XP, ' + U.plural(x.d.lessons || 0, 'session') },
          h('span.day__v', x.d.xp ? String(x.d.xp) : ''), h('span.day__bar', h('i', { style: { height: Math.round(100 * x.d.xp / maxXp) + '%' } })), h('span.day__k', dayName(x.k))))),
        h('p.muted.small', 'XP per day. XP comes from correct answers, weighted toward harder recall and toward items that were new or due.')),
      h('section.card', h('h2', 'Memory by chapter'),
        h('ul.chrows', C.chapters.map(function (c) {
          const cs = P.chapterStats(c);
          return h('li', h('a.chrows__name', { href: '#/learn/' + c.id }, h('b', c.title), h('span.muted', c.name)), UI.tierBar(cs.tiers),
            h('span.muted.chrows__n', (cs.tiers[2] + cs.tiers[3] + cs.tiers[4]) + ' / ' + cs.n));
        })), UI.tierLegend(tot.tiers), h('p.muted.small', 'The legend counts vocabulary only. Chapter bars include grammar points.')),
      skills.length ? h('section.card', h('h2', 'Accuracy by exercise type'),
        h('ul.skillrows', skills.map(k => h('li', h('span', RP.gen.SKILLS[k] || k), UI.meter(bySkill[k].ok / bySkill[k].n, 'meter--ok'),
          h('b', U.pct(bySkill[k].ok, bySkill[k].n) + '%'), h('span.muted', bySkill[k].n + ' answers')))),
        h('p.muted.small', 'From your last ' + U.fmt(s.log.length) + ' answers.')) : null,
      bestRows.length ? h('section.card', h('h2', 'Personal bests'), h('dl.ledger.ledger--tight', bestRows.map(r => h('div', h('dt', r[0]), h('dd', String(r[1])))))) : null,
      h('section.card', h('div.card__head', h('h2', 'Achievements'), h('span.muted', got + ' of ' + ach.length)),
        h('ul.ach', ach.sort((a, b) => (b.got ? 1 : 0) - (a.got ? 1 : 0) || b.value / b.goal - a.value / a.goal).map(a => h('li.ach__item' + (a.got ? '.is-got' : ''),
          h('span.ach__icon', UI.icon(a.got ? a.icon : 'lock', 22)),
          h('span.ach__text', h('b', a.name), h('span.muted', a.desc), a.got ? null : UI.meter(a.value / a.goal, 'meter--thin'),
            a.got ? null : h('span.muted.small', U.fmt(a.value) + ' / ' + U.fmt(a.goal)))))))));
    return null;
  };

  /* ================= Settings ================= */
  SC.settings = function (root) {
    const set = st().settings;
    const save = function () { RP.store.save(); RP.applyTheme(); };
    const seg = function (key, options, after) {
      const wrap = h('div.seg', { role: 'group' });
      options.forEach(function (o) {
        const b = h('button.seg__btn' + (set[key] === o[0] ? '.is-on' : ''), { type: 'button', 'aria-pressed': set[key] === o[0] ? 'true' : 'false' }, o[1]);
        b.addEventListener('click', function () {
          set[key] = o[0];
          Array.prototype.forEach.call(wrap.children, x => { x.classList.toggle('is-on', x === b); x.setAttribute('aria-pressed', x === b ? 'true' : 'false'); });
          save(); if (after) after();
        });
        wrap.appendChild(b);
      });
      return wrap;
    };
    const toggle = function (key, after) {
      const b = h('button.switch' + (set[key] ? '.is-on' : ''), { type: 'button', role: 'switch', 'aria-checked': set[key] ? 'true' : 'false' }, h('i'));
      b.addEventListener('click', function () { set[key] = !set[key]; b.classList.toggle('is-on', set[key]); b.setAttribute('aria-checked', set[key] ? 'true' : 'false'); save(); if (after) after(); });
      return b;
    };
    const item = (title, sub, control) => h('div.setting', h('div.setting__text', h('b', title), sub ? h('span.muted', sub) : null), control);

    const voices = RP.speech.voices;
    const voiceSel = h('select.select', { 'aria-label': 'Spanish voice' }, h('option', { value: '' }, 'Best available'), voices.map(v => h('option', { value: v.name, selected: set.voice === v.name }, v.name + ' (' + v.lang + ')')));
    voiceSel.addEventListener('change', function () { set.voice = voiceSel.value; save(); RP.speech.say('Hola. ¿Cómo estás?'); });
    const fileInput = h('input', { type: 'file', accept: 'application/json,.json', hidden: true });
    fileInput.addEventListener('change', function () {
      const f = fileInput.files[0];
      if (!f) return;
      const reader = new FileReader();
      reader.onload = function () {
        try { RP.store.importText(String(reader.result)); RP.applyTheme(); UI.toast('Backup restored.', { icon: 'check', kind: 'good' }); RP.render(); }
        catch (e) { UI.modal({ title: 'That file could not be restored', body: 'Choose a backup file that was saved from Repaso.' }); }
      };
      reader.readAsText(f);
      fileInput.value = '';
    });
    const exportData = function () {
      const blob = new Blob([RP.store.exportText()], { type: 'application/json' });
      const a = h('a', { href: URL.createObjectURL(blob), download: 'repaso-backup-' + U.dayKey() + '.json' });
      document.body.appendChild(a); a.click(); a.remove();
      setTimeout(() => URL.revokeObjectURL(a.href), 2000);
      UI.toast('Backup saved to your downloads.', { icon: 'check' });
    };
    const reset = function () {
      UI.confirm('Erase all progress?', 'This removes your XP, levels, memory schedule, mistakes and achievements on this device. It cannot be undone. Your settings stay.', 'Erase everything', 'bad')
        .then(function (yes) { if (yes) { RP.store.reset(); UI.toast('Progress erased.', { icon: 'info' }); RP.render(); } });
    };

    const who = RP.store.profile();
    const changePin = function () {
      const input = h('input.field.field--pin', { type: 'password', inputmode: 'numeric', maxlength: '4', autocomplete: 'off', 'aria-label': 'New 4-digit PIN', placeholder: '••••' });
      UI.modal({ title: who.pin ? 'Change or remove your PIN' : 'Add a PIN', body: h('div.typebox', h('p.modal__body', 'Type 4 digits, or leave it empty to have no PIN. A PIN only keeps other people on this computer out of your profile.'), input),
        actions: [{ label: 'Cancel', value: false }, { label: 'Save', kind: 'primary', value: true }],
        onclose(v) {
          if (!v) return;
          if (input.value && !/^\d{4}$/.test(input.value)) return UI.toast('A PIN is exactly 4 digits. Nothing was changed.', { icon: 'info' });
          RP.store.setPin(input.value); UI.toast(input.value ? 'PIN saved.' : 'PIN removed.', { icon: 'check' }); RP.render();
        } });
      setTimeout(() => input.focus(), 60);
    };
    const removeProfile = function () {
      UI.confirm('Delete the profile ' + who.name + '?', 'This erases the profile and all of its progress on this device. It cannot be undone. Save a backup first if you might want it back.', 'Delete profile', 'bad')
        .then(function (yes) { if (yes) { RP.store.deleteProfile(who.id); RP.applyTheme(); RP.render(); } });
    };

    root.appendChild(h('div.page',
      h('header.pagehead', h('h1', 'Settings')),
      who ? h('section.card', h('h2', 'Profile'),
        h('div.setting.setting--first', h('div.side__who', RP.avatar(who, 'lg'), h('div.setting__text', h('b', who.cloud ? who.cloud.email : who.name),
          h('span.muted', who.cloud ? 'Account · ' + RP.cloud.label() : who.pin ? 'This device only · protected with a PIN' : 'This device only · no PIN'))),
          UI.btn('Sign out', { small: true, onclick: RP.signOut })),
        who.cloud ? h('p.muted.small', 'Your progress is saved to your account a few seconds after every change. Sign in with the same email on any device to continue. Signing out removes the local copy from this device.')
          : h('p.muted.small', 'This profile lives only in this browser. Sign out to switch to another profile on this device.'),
        who.cloud ? null : h('div.btnrow', UI.btn(who.pin ? 'Change PIN' : 'Add a PIN', { small: true, onclick: changePin }), UI.btn('Delete profile', { small: true, kind: 'bad', onclick: removeProfile }))) : null,
      h('section.card', h('h2', 'Appearance'),
        item('Theme', null, seg('theme', [['system', 'Match device'], ['light', 'Light'], ['dark', 'Dark']])),
        item('Motion', 'Tile movement, card flips and confetti.', toggle('motion'))),
      h('section.card', h('h2', 'Sound'),
        item('Sound effects', 'Short tones for right and wrong answers.', toggle('sound', () => RP.sfx('ok'))),
        item('Spanish audio', RP.speech.supported ? (voices.length ? 'Reads words and sentences aloud and turns on listening questions.' : 'This browser has no Spanish voice installed, so listening questions are hidden.') : 'This browser cannot read text aloud, so listening questions are hidden.',
          toggle('tts', () => { if (set.tts) RP.speech.say('Hola'); })),
        voices.length ? item('Voice', U.plural(voices.length, 'Spanish voice') + ' on this device.', voiceSel) : null,
        voices.length ? item('Speaking speed', null, seg('rate', [[0.8, 'Slower'], [1, 'Normal'], [1.15, 'Faster']], () => RP.speech.say('Buenos días. ¿Cómo estás?'))) : null),
      h('section.card', h('h2', 'Learning'),
        item('Lesson length', 'About 9, 14 or 22 questions before review and retries.', seg('length', [['short', 'Short'], ['normal', 'Normal'], ['long', 'Long']])),
        item('Require accents', 'Off: a missing accent is accepted with a reminder. On: it counts as wrong everywhere. Level 5 and legendary runs always require them.', toggle('strictAccents')),
        item('Practice vosotros', 'Your sheets list vosotros forms (sois, estáis, jugáis). Turn this off if your class skips them.', toggle('vosotros'))),
      h('section.card', h('h2', 'Your data'),
        h('p.muted', who && who.cloud ? 'Your account keeps your progress for you. A backup file is optional: restoring one here replaces your current progress and is then saved to your account.' : 'Progress is saved in this browser on this device, under your profile. It does not follow you to another computer by itself: save a backup here and restore it there.'),
        h('div.btnrow', UI.btn('Save a backup', { onclick: exportData }), UI.btn('Restore a backup', { onclick: () => fileInput.click() }), fileInput,
          UI.btn('Erase progress', { kind: 'bad', onclick: reset }))),
      h('section.card', h('h2', 'About the content'),
        h('p.muted', 'Every word and phrase comes from the Capítulo 1 to 6 vocabulary sheets, including the ser, estar and jugar tables and the ser vs. estar rules. Verb drills apply the standard present-tense patterns to the verbs on those lists. Practice sentences, dialogs and readings are written with those words plus names and numbers. The South America map in the Final tab is general geography, not from the sheets.'),
        h('p.muted', C.chapters.length + ' chapters · ' + C.vocab.length + ' words and phrases · ' + C.all.filter(L => L.type === 'sent' || L.type === 'dialog').length + ' practice sentences and dialogs · ' + Object.keys(RP.gen.families).reduce((n, f) => n + RP.gen.families[f].variants.length, 0) + ' kinds of exercise.'))));
    return null;
  };
})(window.RP);
