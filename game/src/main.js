// Almost Identical — boot and main loop.
// The clock ticks here; everything else reacts to input. A debug handle
// (window.__almostIdentical) exposes the live state so the game can be
// play-tested with real clicks in a headless browser.
import { VIEW_W, VIEW_H } from './config.js';
import { newGame, tickClock, sceneOf } from './state.js';
import { draw } from './render.js';
import { attachInput } from './input.js';
import { applyShot } from './shots.js';
import { soundTick, soundCleared, soundFailed, stopMusic } from './audio.js';

const canvas = document.getElementById('game');
canvas.width = VIEW_W;
canvas.height = VIEW_H;
const ctx = canvas.getContext('2d');

const game = newGame();
const params = new URLSearchParams(location.search);
applyShot(game, params, performance.now());

const hooks = {
  onCleared() {
    game.clearedAt = performance.now();
    soundCleared(game.result?.stars || 1);
    stopMusic();
  },
  onFailed() {
    soundFailed();
    stopMusic();
  },
  onScreenChange() {},
};

attachInput(canvas, game, hooks);

// Losing the tab mid-hunt pauses the clock instead of eating it.
document.addEventListener('visibilitychange', () => {
  if (document.hidden && game.screen === 'playing') game.screen = 'paused';
});

let last = performance.now();
function frame(now) {
  const dt = Math.min(0.1, (now - last) / 1000);
  last = now;
  const event = tickClock(game, dt, now);
  if (event === 'tick') soundTick();
  if (event === 'timeout') hooks.onFailed();
  // Retire old particles and marks so the lists stay short.
  game.sparks = game.sparks.filter((s) => now - s.at < 900);
  game.marks = game.marks.filter((m) => now - m.at < 900);
  game.pops = game.pops.filter((p) => now - p.at < 1500);
  draw(ctx, game, now);
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);

// Play-test handle: read-only views of the live game.
window.__almostIdentical = {
  game,
  state() {
    return {
      screen: game.screen,
      levelIndex: game.levelIndex,
      found: [...game.found],
      remaining: sceneOf(game).diffs.length - game.found.size,
      secondsLeft: Math.round(game.secondsLeft * 10) / 10,
      score: game.score,
      mistakes: game.mistakes,
      hintsLeft: game.hintsLeft,
      streak: game.streak,
      lens: game.lens,
      hintIndex: game.hint ? game.hint.index : -1,
      result: game.result,
      diffs: sceneOf(game).diffs.map((d) => ({ x: d.x, y: d.y, r: d.r, label: d.label })),
    };
  },
};
