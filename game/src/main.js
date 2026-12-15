// Almost Identical — entry point.
// Wires state, rendering, input and audio into one animation loop,
// and exposes a small debug hook so playtests can click honestly.

import { newState, tick, SCENES, startScene } from './state.js';
import { draw } from './render.js';
import { attachInput, pressButton } from './input.js';
import { applyShot, shotFromUrl } from './shots.js';

const canvas = document.getElementById('game');
const ctx = canvas.getContext('2d');
const state = newState();

applyShot(state, shotFromUrl());
attachInput(canvas, state);

// Stepping away mid-hunt should not cost the scene.
document.addEventListener('visibilitychange', () => {
  if (document.hidden && state.screen === 'play' && !state.frozen) {
    state.paused = true;
  }
});

let last = performance.now();
function frame(now) {
  const dt = Math.min(0.05, (now - last) / 1000);
  last = now;
  tick(state, dt);
  draw(ctx, state);
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);

// Playtest hook: read-only views plus the same actions a player has.
window.__game = {
  state,
  scenes: SCENES.map((s) => ({
    id: s.id,
    title: s.title,
    seconds: s.seconds,
    diffs: s.diffs.map((d) => ({ x: d.x, y: d.y, r: d.r, label: d.label })),
  })),
  start: (index) => startScene(state, index),
  press: (id) => pressButton(state, id),
  summary: () => ({
    screen: state.screen,
    sceneIndex: state.sceneIndex,
    found: [...state.found],
    timeLeft: state.timeLeft,
    score: state.score,
    mistakes: state.mistakes,
    hintsLeft: state.hintsLeft,
    hintIndex: state.hintIndex,
    paused: state.paused,
    lensOn: state.lensOn,
    summary: state.summary,
    progress: state.progress,
  }),
};
