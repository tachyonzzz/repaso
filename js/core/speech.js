/* Repaso — audio. Spanish text-to-speech through the browser's built-in voices
   (no microphone is ever used), plus a few synthesised interface sounds. */
(function (RP) {
  'use strict';
  const has = typeof window !== 'undefined' && 'speechSynthesis' in window && typeof SpeechSynthesisUtterance !== 'undefined';
  const PREFER = ['es-MX', 'es-US', 'es-419', 'es-ES'];

  const SP = RP.speech = {
    supported: has,
    voices: [],
    muteUntil: 0,   // "can't listen now" pauses listening exercises for a while
    init() {
      if (!has) return;
      const load = function () {
        SP.voices = window.speechSynthesis.getVoices().filter(v => /^es([-_]|$)/i.test(v.lang));
      };
      load();
      window.speechSynthesis.addEventListener && window.speechSynthesis.addEventListener('voiceschanged', load);
    },
    // true when listening exercises can be offered
    available() {
      return has && SP.voices.length > 0 && RP.store.state.settings.tts && Date.now() > SP.muteUntil;
    },
    canSpeak() { return has && SP.voices.length > 0 && RP.store.state.settings.tts; },
    voice() {
      const want = RP.store.state.settings.voice;
      if (want) { const v = SP.voices.find(x => x.name === want); if (v) return v; }
      const score = function (v) {
        const lang = v.lang.replace('_', '-');
        let s = PREFER.indexOf(lang); s = s < 0 ? 10 : s;
        if (/google|premium|enhanced|natural|siri/i.test(v.name)) s -= 0.5;
        if (/compact|eloquence|espeak/i.test(v.name + v.voiceURI)) s += 5;
        return s;
      };
      return SP.voices.slice().sort((a, b) => score(a) - score(b))[0] || null;
    },
    clean(text) {
      return String(text).replace(/\/a\b/g, '').replace(/_{2,}/g, ', ').replace(/[#()·]/g, ' ').replace(/…|\.\.\./g, ' ').replace(/\s+/g, ' ').trim();
    },
    say(text, opts) {
      if (!SP.canSpeak() || !text) return false;
      opts = opts || {};
      const synth = window.speechSynthesis;
      synth.cancel();
      const voice = SP.voice();
      // long passages are queued sentence by sentence (some browsers cut off long utterances)
      const parts = SP.clean(text).match(/[^.!?]+[.!?]*/g) || [SP.clean(text)];
      parts.forEach(function (part) {
        if (!part.trim()) return;
        const u = new SpeechSynthesisUtterance(part.trim());
        if (voice) { u.voice = voice; u.lang = voice.lang; } else u.lang = 'es-MX';
        u.rate = (opts.slow ? 0.6 : 0.92) * (RP.store.state.settings.rate || 1);
        synth.speak(u);
      });
      return true;
    },
    stop() { if (has) window.speechSynthesis.cancel(); }
  };

  /* ---------- interface sounds ---------- */
  let ctx = null;
  function tone(freq, start, dur, type, gain) {
    const o = ctx.createOscillator(), g = ctx.createGain();
    o.type = type || 'sine';
    o.frequency.value = freq;
    const t0 = ctx.currentTime + start;
    g.gain.setValueAtTime(0.0001, t0);
    g.gain.exponentialRampToValueAtTime(gain || 0.12, t0 + 0.012);
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    o.connect(g); g.connect(ctx.destination);
    o.start(t0); o.stop(t0 + dur + 0.02);
  }
  const SOUNDS = {
    ok() { tone(660, 0, 0.12, 'triangle'); tone(990, 0.09, 0.18, 'triangle'); },
    bad() { tone(220, 0, 0.16, 'sawtooth', 0.06); tone(165, 0.1, 0.22, 'sawtooth', 0.06); },
    tap() { tone(520, 0, 0.05, 'triangle', 0.05); },
    pair() { tone(784, 0, 0.09, 'triangle', 0.09); },
    done() { [523, 659, 784, 1047].forEach((f, i) => tone(f, i * 0.09, 0.22, 'triangle')); },
    level() { [523, 659, 784, 1047, 1319].forEach((f, i) => tone(f, i * 0.07, 0.3, 'triangle')); },
    tick() { tone(880, 0, 0.04, 'square', 0.03); }
  };
  RP.sfx = function (name) {
    if (!RP.store.state.settings.sound) return;
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return;
    try {
      if (!ctx) ctx = new AC();
      if (ctx.state === 'suspended') ctx.resume();
      SOUNDS[name] && SOUNDS[name]();
    } catch (e) { /* audio is optional */ }
  };
})(window.RP);
