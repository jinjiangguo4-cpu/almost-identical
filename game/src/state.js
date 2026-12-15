// Game state and rules: screens, scoring, streaks, hints, progress.
// Rendering reads this state; input mutates it through these helpers.

import {
  SCENE_META, HINTS_PER_SCENE, MISS_SECONDS, MISS_POINTS,
  HINT_SECONDS, HINT_POINTS, FIND_POINTS, STREAK_WINDOW, CLICK_PAD,
} from './config.js';
import * as nook from './scene-nook.js';
import * as harbor from './scene-harbor.js';
import * as garden from './scene-garden.js';
import * as bakery from './scene-bakery.js';
import * as camp from './scene-camp.js';
import * as clocks from './scene-clocks.js';

export const SCENES = [nook, harbor, garden, bakery, camp, clocks].map((mod, i) => ({
  ...SCENE_META[i],
  diffs: mod.DIFFS,
  draw: mod.draw,
}));

const SAVE_KEY = 'almost-identical-progress-v1';

export function loadProgress() {
  const fresh = { unlocked: 1, stars: {}, best: {} };
  try {
    const raw = localStorage.getItem(SAVE_KEY);
    if (!raw) return fresh;
    const parsed = JSON.parse(raw);
    return {
      unlocked: Math.min(SCENES.length, Math.max(1, parsed.unlocked || 1)),
      stars: parsed.stars || {},
      best: parsed.best || {},
    };
  } catch (err) {
    return fresh; // hosted copies may block storage; play on regardless
  }
}

export function saveProgress(progress) {
  try {
    localStorage.setItem(SAVE_KEY, JSON.stringify(progress));
  } catch (err) {
    // Progress simply will not persist here; the game still plays.
  }
}

export function newState() {
  return {
    screen: 'menu',          // menu | play | cleared | failed
    paused: false,
    frozen: false,           // screenshot staging holds the clock
    sceneIndex: 0,
    found: new Set(),
    timeLeft: 0,
    score: 0,
    mistakes: 0,
    hintsLeft: HINTS_PER_SCENE,
    hintsUsed: 0,
    hintIndex: -1,
    hintUntil: 0,
    streak: 0,
    lastFindAt: -Infinity,
    elapsed: 0,
    missMark: null,          // {panel, x, y, until}
    shakeUntil: 0,
    shakePanel: -1,
    popups: [],              // floating score labels
    lensOn: false,
    mouse: { x: 640, y: 360 },
    muted: false,
    summary: null,
    progress: loadProgress(),
    hoverCard: -1,
    message: '',
    messageUntil: 0,
  };
}

export function startScene(state, index) {
  const scene = SCENES[index];
  state.sceneIndex = index;
  state.screen = 'play';
  state.paused = false;
  state.found = new Set();
  state.timeLeft = scene.seconds;
  state.score = 0;
  state.mistakes = 0;
  state.hintsLeft = HINTS_PER_SCENE;
  state.hintsUsed = 0;
  state.hintIndex = -1;
  state.streak = 0;
  state.lastFindAt = -Infinity;
  state.elapsed = 0;
  state.missMark = null;
  state.popups = [];
  state.summary = null;
  state.message = 'Find ' + scene.diffs.length + ' differences';
  state.messageUntil = 2.2;
}

export function remaining(state) {
  return SCENES[state.sceneIndex].diffs.length - state.found.size;
}

// Returns 'found' | 'miss' | 'ignored' so input can play the right sound.
export function clickPanel(state, panel, x, y) {
  if (state.screen !== 'play' || state.paused) return 'ignored';
  const diffs = SCENES[state.sceneIndex].diffs;
  for (let i = 0; i < diffs.length; i++) {
    if (state.found.has(i)) continue;
    const d = diffs[i];
    const dist = Math.hypot(x - d.x, y - d.y);
    if (dist <= d.r + CLICK_PAD) {
      state.found.add(i);
      if (state.hintIndex === i) state.hintIndex = -1;
      const chained = state.elapsed - state.lastFindAt <= STREAK_WINDOW;
      state.streak = chained ? Math.min(4, state.streak + 1) : 1;
      state.lastFindAt = state.elapsed;
      const points = FIND_POINTS * state.streak;
      state.score += points;
      state.popups.push({
        panel, x: d.x, y: d.y - d.r - 8,
        text: '+' + points + (state.streak > 1 ? '  x' + state.streak : ''),
        born: state.elapsed,
      });
      if (remaining(state) === 0) clearScene(state);
      return 'found';
    }
  }
  state.mistakes += 1;
  state.streak = 0;
  state.score = Math.max(0, state.score - MISS_POINTS);
  state.timeLeft = Math.max(0, state.timeLeft - MISS_SECONDS);
  state.missMark = { panel, x, y, until: state.elapsed + 0.7 };
  state.shakePanel = panel;
  state.shakeUntil = state.elapsed + 0.35;
  state.popups.push({ panel, x, y: y - 18, text: '-' + MISS_SECONDS + 's', born: state.elapsed, bad: true });
  if (state.timeLeft <= 0) failScene(state);
  return 'miss';
}

export function useHint(state) {
  if (state.screen !== 'play' || state.paused) return false;
  if (state.hintsLeft <= 0 || remaining(state) === 0) return false;
  const diffs = SCENES[state.sceneIndex].diffs;
  const open = diffs.map((d, i) => i).filter((i) => !state.found.has(i));
  state.hintIndex = open[Math.floor(Math.random() * open.length)];
  state.hintUntil = state.elapsed + 2.6;
  state.hintsLeft -= 1;
  state.hintsUsed += 1;
  state.score = Math.max(0, state.score - HINT_POINTS);
  state.timeLeft = Math.max(0, state.timeLeft - HINT_SECONDS);
  if (state.timeLeft <= 0) failScene(state);
  return true;
}

export function starsFor(state) {
  const scene = SCENES[state.sceneIndex];
  const frac = state.timeLeft / scene.seconds;
  if (frac >= 0.45 && state.mistakes <= 2) return 3;
  if (frac >= 0.2) return 2;
  return 1;
}

export function clearScene(state) {
  const timeBonus = Math.round(state.timeLeft) * 4;
  state.score += timeBonus;
  const stars = starsFor(state);
  state.screen = 'cleared';
  state.summary = {
    timeLeft: state.timeLeft,
    timeBonus,
    mistakes: state.mistakes,
    hintsUsed: state.hintsUsed,
    score: state.score,
    stars,
  };
  const id = SCENES[state.sceneIndex].id;
  state.progress.stars[id] = Math.max(state.progress.stars[id] || 0, stars);
  state.progress.best[id] = Math.max(state.progress.best[id] || 0, state.score);
  state.progress.unlocked = Math.max(
    state.progress.unlocked,
    Math.min(SCENES.length, state.sceneIndex + 2),
  );
  saveProgress(state.progress);
}

export function failScene(state) {
  if (state.screen !== 'play') return;
  state.screen = 'failed';
  state.timeLeft = 0;
  const diffs = SCENES[state.sceneIndex].diffs;
  state.summary = {
    missed: diffs.filter((d, i) => !state.found.has(i)).map((d) => d.label),
    foundCount: state.found.size,
    total: diffs.length,
    score: state.score,
  };
}

export function tick(state, dt) {
  if (state.screen !== 'play' || state.paused || state.frozen) return;
  state.elapsed += dt;
  state.timeLeft -= dt;
  if (state.hintIndex >= 0 && state.elapsed > state.hintUntil) state.hintIndex = -1;
  state.popups = state.popups.filter((p) => state.elapsed - p.born < 1.1);
  if (state.timeLeft <= 0) failScene(state);
}
