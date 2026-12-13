// Emberfall Spire — WebAudio-synthesised sound effects. No audio files.
'use strict';

const Sound = (() => {
  let ctx = null;
  let muted = false;

  function ensure() {
    if (!ctx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return null;
      ctx = new AC();
    }
    if (ctx.state === 'suspended') ctx.resume();
    return ctx;
  }

  function tone(freq, dur, type, vol, slideTo, delay) {
    if (muted) return;
    const ac = ensure();
    if (!ac) return;
    const t0 = ac.currentTime + (delay || 0);
    const osc = ac.createOscillator();
    const gain = ac.createGain();
    osc.type = type || 'sine';
    osc.frequency.setValueAtTime(freq, t0);
    if (slideTo) osc.frequency.exponentialRampToValueAtTime(Math.max(30, slideTo), t0 + dur);
    gain.gain.setValueAtTime(vol || 0.12, t0);
    gain.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    osc.connect(gain).connect(ac.destination);
    osc.start(t0);
    osc.stop(t0 + dur + 0.02);
  }

  function noise(dur, vol, filterFreq, delay) {
    if (muted) return;
    const ac = ensure();
    if (!ac) return;
    const t0 = ac.currentTime + (delay || 0);
    const len = Math.max(1, Math.floor(ac.sampleRate * dur));
    const buffer = ac.createBuffer(1, len, ac.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < len; i++) data[i] = (Math.random() * 2 - 1) * (1 - i / len);
    const src = ac.createBufferSource();
    src.buffer = buffer;
    const filter = ac.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.value = filterFreq || 1200;
    const gain = ac.createGain();
    gain.gain.setValueAtTime(vol || 0.15, t0);
    gain.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    src.connect(filter).connect(gain).connect(ac.destination);
    src.start(t0);
  }

  return {
    unlock() { ensure(); },
    toggleMute() { muted = !muted; return muted; },
    get muted() { return muted; },
    click() { tone(660, 0.07, 'triangle', 0.08); },
    draw() { noise(0.12, 0.05, 2600); },
    playCard() { tone(440, 0.14, 'triangle', 0.1, 720); noise(0.1, 0.04, 3000); },
    attack() { noise(0.22, 0.2, 900); tone(160, 0.2, 'sawtooth', 0.1, 60); },
    bigAttack() { noise(0.4, 0.28, 700); tone(110, 0.42, 'sawtooth', 0.16, 40); },
    block() { tone(300, 0.16, 'square', 0.06, 380); },
    hurt() { tone(220, 0.22, 'sawtooth', 0.12, 110); },
    heal() { tone(523, 0.18, 'sine', 0.1); tone(784, 0.26, 'sine', 0.1, null, 0.1); },
    coin() { tone(988, 0.1, 'square', 0.06); tone(1319, 0.22, 'square', 0.06, null, 0.07); },
    relic() { [523, 659, 784, 1047].forEach((f, i) => tone(f, 0.24, 'triangle', 0.1, null, i * 0.09)); },
    enemyDie() { tone(392, 0.3, 'sawtooth', 0.1, 65); noise(0.3, 0.12, 600); },
    victory() { [523, 659, 784, 1047, 1319].forEach((f, i) => tone(f, 0.34, 'triangle', 0.12, null, i * 0.13)); },
    defeat() { [392, 330, 262, 196].forEach((f, i) => tone(f, 0.42, 'triangle', 0.12, null, i * 0.2)); },
    turnStart() { tone(587, 0.12, 'triangle', 0.07, 880); },
    burnTick() { noise(0.28, 0.09, 1800); tone(880, 0.2, 'sine', 0.05, 440); },
    denied() { tone(196, 0.16, 'square', 0.07, 147); },
  };
})();
