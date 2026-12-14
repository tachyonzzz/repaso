/* Repaso — shared helpers. Everything hangs off one global namespace, RP. */
window.RP = window.RP || {};
(function (RP) {
  'use strict';
  const U = RP.util = {};

  /* ---------- randomness (swappable for tests) ---------- */
  U.random = Math.random;
  U.int = n => Math.floor(U.random() * n);
  U.pick = a => a[U.int(a.length)];
  U.chance = p => U.random() < p;
  U.shuffle = function (arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = U.int(i + 1);
      const t = a[i]; a[i] = a[j]; a[j] = t;
    }
    return a;
  };
  U.sample = (a, n) => U.shuffle(a).slice(0, n);
  U.hash = function (s) {
    let h = 2166136261;
    for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); }
    return h >>> 0;
  };
  U.seeded = function (seed) {
    let a = seed >>> 0;
    return function () {
      a = (a + 0x6D2B79F5) | 0;
      let t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  };
  U.seededShuffle = function (arr, seed) {
    const r = U.seeded(seed), a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(r() * (i + 1));
      const t = a[i]; a[i] = a[j]; a[j] = t;
    }
    return a;
  };

  /* ---------- collections ---------- */
  U.uniq = a => Array.from(new Set(a));
  U.uniqBy = function (a, f) {
    const seen = new Set();
    return a.filter(x => { const k = f(x); if (seen.has(k)) return false; seen.add(k); return true; });
  };
  U.clamp = (x, lo, hi) => Math.max(lo, Math.min(hi, x));
  U.sum = a => a.reduce((s, x) => s + x, 0);
  U.chunk = function (a, size) {
    const out = [];
    for (let i = 0; i < a.length; i += size) out.push(a.slice(i, i + size));
    return out;
  };
  U.range = (a, b) => { const out = []; for (let i = a; i <= b; i++) out.push(i); return out; };

  /* ---------- text ---------- */
  U.fold = s => s.normalize('NFD').replace(/[̀-ͯ]/g, '');
  U.slug = s => U.fold(String(s).toLowerCase()).replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');
  U.lev = function (a, b) {
    if (a === b) return 0;
    if (!a.length) return b.length;
    if (!b.length) return a.length;
    let prev = [];
    for (let j = 0; j <= b.length; j++) prev[j] = j;
    for (let i = 1; i <= a.length; i++) {
      const cur = [i];
      for (let j = 1; j <= b.length; j++) {
        cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
      }
      prev = cur;
    }
    return prev[b.length];
  };
  U.cap = s => s ? s.charAt(0).toUpperCase() + s.slice(1) : s;
  U.plural = (n, one, many) => n + ' ' + (n === 1 ? one : (many || one + 's'));
  U.fmt = n => Math.round(n).toLocaleString('en-US');
  U.pct = (a, b) => b ? Math.round(100 * a / b) : 0;
  U.clock = function (ms) {
    const s = Math.max(0, Math.round(ms / 1000));
    if (s >= 3600) return Math.floor(s / 3600) + ':' + String(Math.floor(s / 60) % 60).padStart(2, '0') + ':' + String(s % 60).padStart(2, '0');
    return Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0');
  };

  /* ---------- dates ---------- */
  U.dayKey = function (d) {
    d = d || new Date();
    return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
  };
  U.shiftDay = function (key, n) {
    const p = key.split('-').map(Number);
    const d = new Date(p[0], p[1] - 1, p[2] + n);
    return U.dayKey(d);
  };
  U.dayDiff = function (a, b) {
    const pa = a.split('-').map(Number), pb = b.split('-').map(Number);
    return Math.round((new Date(pb[0], pb[1] - 1, pb[2]) - new Date(pa[0], pa[1] - 1, pa[2])) / 864e5);
  };

  /* ---------- DOM ---------- */
  // h('button.btn.btn--primary', { onclick: fn, 'aria-label': 'x' }, 'Text', childNode)
  U.h = function (spec, attrs) {
    const parts = spec.split('.');
    const el = document.createElement(parts[0] || 'div');
    if (parts.length > 1) el.className = parts.slice(1).join(' ');
    let i = 1;
    if (attrs && typeof attrs === 'object' && !attrs.nodeType && !Array.isArray(attrs)) {
      i = 2;
      for (const k in attrs) {
        const v = attrs[k];
        if (v == null || v === false) continue;
        if (k === 'class') el.className = (el.className ? el.className + ' ' : '') + v;
        else if (k === 'html') el.innerHTML = v;
        else if (k === 'text') el.textContent = v;
        else if (k === 'style' && typeof v === 'object') Object.assign(el.style, v);
        else if (k.slice(0, 2) === 'on' && typeof v === 'function') el.addEventListener(k.slice(2), v);
        else if (v === true) el.setAttribute(k, '');
        else el.setAttribute(k, v);
      }
    }
    for (; i < arguments.length; i++) U.append(el, arguments[i]);
    return el;
  };
  U.append = function (el, kid) {
    if (kid == null || kid === false) return;
    if (Array.isArray(kid)) { kid.forEach(k => U.append(el, k)); return; }
    el.appendChild(kid.nodeType ? kid : document.createTextNode(String(kid)));
  };
  U.clear = function (el) { while (el.firstChild) el.removeChild(el.firstChild); return el; };
  U.esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

  // FLIP helper: animate elements from their old position to their new one.
  U.flip = function (els, mutate) {
    const before = els.map(e => e.getBoundingClientRect());
    mutate();
    if (!RP.motion || !RP.motion()) return;
    els.forEach(function (e, i) {
      const a = before[i], b = e.getBoundingClientRect();
      const dx = a.left - b.left, dy = a.top - b.top;
      if (!dx && !dy) return;
      e.animate(
        [{ transform: 'translate(' + dx + 'px,' + dy + 'px)' }, { transform: 'translate(0,0)' }],
        { duration: 180, easing: 'cubic-bezier(.2,.8,.2,1)' }
      );
    });
  };
})(window.RP);
