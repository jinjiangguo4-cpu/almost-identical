// Synthesized sound: no audio files, just oscillators shaped into
// chimes, buzzes and a soft music-box loop under the hunt.
let ctx = null;
let master = null;
let muted = false;
let musicTimer = null;
let musicStep = 0;

export function ensureAudio() {
  if (ctx) {
    if (ctx.state === 'suspended') ctx.resume();
    return ctx;
  }
  const AC = window.AudioContext || window.webkitAudioContext;
  if (!AC) return null;
  ctx = new AC();
  master = ctx.createGain();
  master.gain.value = muted ? 0 : 0.9;
  // A gentle compressor keeps stacked chimes from clipping.
  const glue = ctx.createDynamicsCompressor();
  glue.threshold.value = -18;
  glue.ratio.value = 6;
  master.connect(glue).connect(ctx.destination);
  return ctx;
}

export function isMuted() {
  return muted;
}

export function toggleMute() {
  muted = !muted;
  if (master) master.gain.value = muted ? 0 : 0.9;
  return muted;
}

function tone(freq, { type = 'sine', at = 0, dur = 0.25, gain = 0.16, slideTo = null } = {}) {
  if (!ctx || muted) return;
  const t0 = ctx.currentTime + at;
  const osc = ctx.createOscillator();
  const env = ctx.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, t0);
  if (slideTo) osc.frequency.exponentialRampToValueAtTime(slideTo, t0 + dur);
  env.gain.setValueAtTime(0, t0);
  env.gain.linearRampToValueAtTime(gain, t0 + 0.012);
  env.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
  osc.connect(env).connect(master);
  osc.start(t0);
  osc.stop(t0 + dur + 0.05);
}

// A find rings a little higher each time the streak grows.
export function soundFind(streak = 0) {
  const base = 660 * Math.pow(2, Math.min(streak, 6) / 12);
  tone(base, { type: 'triangle', dur: 0.32, gain: 0.2 });
  tone(base * 1.5, { type: 'sine', at: 0.07, dur: 0.36, gain: 0.16 });
  tone(base * 2, { type: 'sine', at: 0.14, dur: 0.3, gain: 0.08 });
}

export function soundMiss() {
  tone(150, { type: 'square', dur: 0.22, gain: 0.07, slideTo: 105 });
  tone(75, { type: 'triangle', dur: 0.24, gain: 0.1 });
}

export function soundHint() {
  [880, 1174, 1568].forEach((f, i) => tone(f, { type: 'sine', at: i * 0.09, dur: 0.4, gain: 0.09 }));
}

export function soundClick() {
  tone(520, { type: 'triangle', dur: 0.09, gain: 0.08 });
}

export function soundTick() {
  tone(1050, { type: 'sine', dur: 0.07, gain: 0.06 });
}

export function soundCleared(stars = 1) {
  const notes = [523, 659, 784, 1046, 784, 1046, 1318];
  notes.forEach((f, i) => tone(f, { type: 'triangle', at: i * 0.13, dur: 0.5, gain: 0.15 }));
  if (stars === 3) tone(1568, { type: 'sine', at: notes.length * 0.13, dur: 0.8, gain: 0.12 });
}

export function soundFailed() {
  [392, 330, 262].forEach((f, i) => tone(f, { type: 'triangle', at: i * 0.22, dur: 0.5, gain: 0.13 }));
}

// A slow music-box arpeggio in C major pentatonic, quiet enough to
// think over. Starts on first interaction, stops on the menu.
const MELODY = [523, 587, 659, 784, 659, 587, 440, 587, 523, 440, 392, 440, 523, 587, 659, 587];

export function startMusic() {
  if (!ctx || musicTimer) return;
  const step = () => {
    if (!muted) {
      const f = MELODY[musicStep % MELODY.length];
      tone(f, { type: 'sine', dur: 1.1, gain: 0.028 });
      if (musicStep % 4 === 0) tone(f / 2, { type: 'triangle', dur: 1.6, gain: 0.02 });
    }
    musicStep += 1;
  };
  step();
  musicTimer = setInterval(step, 620);
}

export function stopMusic() {
  if (musicTimer) clearInterval(musicTimer);
  musicTimer = null;
}
