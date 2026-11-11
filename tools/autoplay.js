/* Developer tool (not loaded by the app): plays the session that is on screen by clicking
   the real buttons, optionally answering wrong some of the time. Load it from the browser
   console while a lesson is open:
     const s = document.createElement('script'); s.src = 'tools/autoplay.js'; document.head.appendChild(s);
     await __auto({ wrong: 0.15 })                                                           */
window.__sleep = ms => new Promise(r => setTimeout(r, ms));
window.__auto = async function (opts) {
  opts = opts || {};
  const wrongRate = opts.wrong || 0, log = [];
  let steps = 0;
  const q = s => document.querySelector(s), qa = s => Array.from(document.querySelectorAll(s));
  const mainBtn = () => q('.play__actions .btn:last-child');
  const set = (el, v) => { el.value = v; el.dispatchEvent(new Event('input', { bubbles: true })); };
  while (location.hash === '#/play' && steps < (opts.max || 900)) {
    const cur = RP.play.peek && RP.play.peek();
    if (!cur) { await __sleep(40); steps++; continue; }
    const ex = cur.ex;
    if (cur.phase === 'feedback') { mainBtn().click(); await __sleep(12); continue; }
    steps++;
    const bad = Math.random() < wrongRate;
    log.push(ex.type + ':' + (ex.variant || ''));
    try {
      if (ex.type === 'intro' || ex.type === 'guide') mainBtn().click();
      else if (ex.type === 'choice') { const o = qa('.ex .opt'); o[bad ? (ex.answer + 1) % o.length : ex.answer].click(); mainBtn().click(); }
      else if (ex.type === 'type') {
        const own = ex.numeric ? ex.main : (ex.frame || ex.grammar || ex.strict || ex.lang === 'en') ? ex.accept[0] : ex.main;
        set(q('.ex .field'), bad ? 'zzz' : own); mainBtn().click();
      } else if (ex.type === 'order') {
        const toks = bad ? ex.tokens.slice().reverse() : ex.tokens;
        for (const t of toks) qa('.build__bank .tile').find(x => x.textContent === t).click();
        mainBtn().click();
      } else if (ex.type === 'spell') {
        const chars = ex.answer.toLowerCase().split('').filter(c => c !== ' ');
        if (bad) chars.reverse();
        for (const c of chars) qa('.spell__bank .tile').find(x => !x.disabled && x.textContent === c).click();
        mainBtn().click();
      } else if (ex.type === 'match') {
        for (const p of ex.pairs) {
          qa('.match__col:first-child .tile').find(x => x.lastChild.textContent === p.a.text && !x.disabled).click();
          qa('.match__col:last-child .tile').find(x => x.lastChild.textContent === p.b.text && !x.disabled).click();
        }
        await __sleep(420);
      } else if (ex.type === 'sort') {
        for (const c of ex.cards) {
          const idx = ex.buckets.findIndex(b => b.key === c.bucket);
          qa('.opts--buckets .opt')[bad ? (idx + 1) % ex.buckets.length : idx].click();
          await __sleep(bad ? 1200 : 480);
        }
      } else if (ex.type === 'fix') {
        qa('.fix .word')[ex.wrong].click();
        qa('.fix__opts .tile')[bad ? (ex.answer + 1) % ex.options.length : ex.answer].click();
        mainBtn().click();
      } else if (ex.type === 'table') { qa('.vtable .field').forEach((inp, i) => set(inp, bad ? 'x' : ex.rows[i].main)); mainBtn().click(); }
      else if (ex.type === 'card') { q('.card3d').click(); await __sleep(20); qa('.rate .btn')[bad ? 0 : 2].click(); }
      else if (ex.type === 'write') { set(q('.write textarea'), ex.model); mainBtn().click(); }
    } catch (e) {
      return { error: e.message, at: ex.type + ':' + ex.variant, lid: ex.lid, steps, html: ((q('.ex') || {}).innerHTML || '').slice(0, 700) };
    }
    await __sleep(12);
  }
  return { steps, hash: location.hash, kinds: [...new Set(log)].join(' ') };
};
