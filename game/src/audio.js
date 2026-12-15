// Synthesized WebAudio: chimes, buzzes and a quiet music-box loop.
// No audio files, no network — every sound is built from oscillators.

let ctx = null;
let master = null;
let musicTimer = null;
let noteIndex = 0;

// A slow pentatonic wander, gentle enough to think over.
const MELODY = [523.25, 587.33, 659.25, 783.99, 659.25, 587.33,
  523.25, 440.0, 523.25, 587.33, 659.25, 587.33, 523.25, 392.0];

export function ensureAudio() {
  if (ctx) {
    if (ctx.state === 'suspended') ctx.resume();
    return ctx;
  }
  try {
    ctx = new (window.AudioContext || window.webkitAudioContext)();
    master = ctx.createGain();
    master.gain.value = 0.5;
    master.connect(ctx.destination);
  } catch (err) {
    ctx = null;
  }
  return ctx;
}

function tone(freq, start, dur, type, gain, slideTo) {
  if (!ctx || !master) return;
  const osc = ctx.createOscillator();
  const env = ctx.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, start);
  if (slideTo) osc.frequency.exponentialRampToValueAtTime(slideTo, start + dur);
  env.gain.setValueAtTime(0, start);
  env.gain.linearRampToValueAtTime(gain, start + 0.015);
  env.gain.exponentialRampToValueAtTime(0.0001, start + dur);
  osc.connect(env);
  env.connect(master);
  osc.start(start);
  osc.stop(start + dur + 0.05);
}

export function playFind(streak) {
  if (!ensureAudio()) return;
  const base = 659.25 * Math.pow(1.0595, Math.min(3, streak - 1) * 2);
  const t = ctx.currentTime;
  tone(base, t, 0.35, 'sine', 0.22);
  tone(base * 1.5, t + 0.07, 0.4, 'sine', 0.16);
  tone(base * 2, t + 0.14, 0.3, 'triangle', 0.08);
}

export function playMiss() {
  if (!ensureAudio()) return;
  const t = ctx.currentTime;
  tone(196, t, 0.28, 'sawtooth', 0.07, 147);
  tone(98, t, 0.28, 'square', 0.04, 73.5);
}

export function playHint() {
  if (!ensureAudio()) return;
  const t = ctx.currentTime;
  [1318.5, 1568, 2093].forEach((f, i) => tone(f, t + i * 0.09, 0.5, 'sine', 0.1));
}

export function playClick() {
  if (!ensureAudio()) return;
  tone(880, ctx.currentTime, 0.08, 'triangle', 0.08);
}

export function playClear() {
  if (!ensureAudio()) return;
  const t = ctx.currentTime;
  [523.25, 659.25, 783.99, 1046.5].forEach((f, i) => {
    tone(f, t + i * 0.13, 0.7, 'triangle', 0.16);
    tone(f * 2, t + i * 0.13, 0.4, 'sine', 0.05);
  });
}

export function playFail() {
  if (!ensureAudio()) return;
  const t = ctx.currentTime;
  [392, 329.63, 261.63].forEach((f, i) => tone(f, t + i * 0.22, 0.6, 'triangle', 0.13));
}

export function setMuted(muted) {
  if (master) master.gain.value = muted ? 0 : 0.5;
}

export function startMusic() {
  if (!ensureAudio() || musicTimer) return;
  musicTimer = setInterval(() => {
    if (!ctx || ctx.state !== 'running') return;
    const freq = MELODY[noteIndex % MELODY.length];
    noteIndex += 1;
    tone(freq, ctx.currentTime, 1.1, 'sine', 0.035);
    tone(freq * 2, ctx.currentTime, 0.5, 'sine', 0.008); // music-box shimmer
    if (noteIndex % 4 === 0) tone(freq / 2, ctx.currentTime, 1.6, 'triangle', 0.025);
  }, 640);
}

export function stopMusic() {
  if (musicTimer) {
    clearInterval(musicTimer);
    musicTimer = null;
  }
}
