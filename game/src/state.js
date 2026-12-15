// Game state and rules: screens, the clock, scoring, streaks, hints,
// and the saved trail of stars that unlocks one scene after another.
import { LEVELS, RULES, starsFor } from './config.js';
import { nook } from './scene-nook.js';
import { harbor } from './scene-harbor.js';
import { garden } from './scene-garden.js';
import { bakery } from './scene-bakery.js';
import { camp } from './scene-camp.js';
import { clocks } from './scene-clocks.js';

export const SCENES = [nook, harbor, garden, bakery, camp, clocks];
const SAVE_KEY = 'almost-identical-progress-v1';

export function loadProgress() {
  try {
    const raw = localStorage.getItem(SAVE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      return {
        unlocked: Math.min(LEVELS.length, Math.max(1, parsed.unlocked || 1)),
        stars: parsed.stars || {},
        best: parsed.best || {},
      };
    }
  } catch { /* private mode or no storage: play without saving */ }
  return { unlocked: 1, stars: {}, best: {} };
}

export function saveProgress(progress) {
  try {
    localStorage.setItem(SAVE_KEY, JSON.stringify(progress));
  } catch { /* saving is a courtesy, never a requirement */ }
}

export function newGame() {
  return {
    screen: 'menu', // menu | playing | paused | cleared | failed
    levelIndex: 0,
    found: new Set(),
    foundAt: {},       // diff index -> when it was found, for the ring pop
    clearedAt: 0,
    secondsLeft: 0,
    score: 0,
    totalScore: 0,
    mistakes: 0,
    hintsLeft: RULES.hintsPerLevel,
    hintsUsed: 0,
    streak: 0,
    lastFindAt: -Infinity,
    hint: null,        // { index, until }
    marks: [],         // misclick X marks { x, y, panel, at }
    pops: [],          // floating score text { x, y, panel, text, at, color }
    sparks: [],        // find particles
    message: '',
    messageUntil: 0,
    startedAt: 0,
    elapsedBeforePause: 0,
    result: null,      // filled on clear/fail
    lens: false,
    mouse: { x: -100, y: -100, panel: -1 },
    progress: loadProgress(),
  };
}

export function levelOf(game) {
  return LEVELS[game.levelIndex];
}

export function sceneOf(game) {
  return SCENES[game.levelIndex];
}

export function startLevel(game, index, now) {
  game.levelIndex = index;
  game.screen = 'playing';
  game.found = new Set();
  game.foundAt = {};
  game.clearedAt = 0;
  game.secondsLeft = LEVELS[index].seconds;
  game.score = 0;
  game.mistakes = 0;
  game.hintsLeft = RULES.hintsPerLevel;
  game.hintsUsed = 0;
  game.streak = 0;
  game.lastFindAt = -Infinity;
  game.hint = null;
  game.marks = [];
  game.pops = [];
  game.sparks = [];
  game.result = null;
  game.startedAt = now;
  game.elapsedBeforePause = 0;
  say(game, `${LEVELS[index].name} — find ${SCENES[index].diffs.length} differences`, now, 3200);
}

export function say(game, text, now, ms = 2400) {
  game.message = text;
  game.messageUntil = now + ms;
}

export function remaining(game) {
  return sceneOf(game).diffs.length - game.found.size;
}

// A click in scene coordinates on either panel. Returns what happened so
// the caller can play the right sound: 'found' | 'miss' | 'already' | null.
export function clickScene(game, x, y, panel, now) {
  if (game.screen !== 'playing') return null;
  const diffs = sceneOf(game).diffs;
  const tolerance = levelOf(game).tolerance;
  let nearest = -1;
  let nearestDist = Infinity;
  diffs.forEach((d, i) => {
    const dist = Math.hypot(x - d.x, y - d.y);
    if (dist < nearestDist) {
      nearestDist = dist;
      nearest = i;
    }
  });
  const reach = Math.max(diffs[nearest].r, tolerance);
  if (nearestDist <= reach) {
    if (game.found.has(nearest)) return 'already';
    return registerFind(game, nearest, panel, now);
  }
  return registerMiss(game, x, y, panel, now);
}

function registerFind(game, index, panel, now) {
  game.found.add(index);
  game.foundAt[index] = now;
  game.streak = now - game.lastFindAt <= RULES.streakWindowMs ? game.streak + 1 : 0;
  game.lastFindAt = now;
  const bonus = Math.min(game.streak, RULES.streakCap) * RULES.streakStep;
  const points = RULES.findScore + bonus;
  game.score += points;
  const d = sceneOf(game).diffs[index];
  game.pops.push({
    x: d.x, y: d.y - d.r - 8, panel,
    text: bonus > 0 ? `+${points} streak x${game.streak + 1}` : `+${points}`,
    at: now, color: '#2e9e5b',
  });
  for (let i = 0; i < 16; i++) {
    const a = (i / 16) * Math.PI * 2;
    game.sparks.push({
      x: d.x, y: d.y, panel,
      vx: Math.cos(a) * (46 + (i % 4) * 16),
      vy: Math.sin(a) * (46 + (i % 3) * 18) - 26,
      at: now, hue: i % 3,
    });
  }
  if (game.hint && game.hint.index === index) game.hint = null;
  const left = remaining(game);
  if (left === 0) {
    clearLevel(game, now);
    return 'cleared';
  }
  say(game, left === 1 ? 'One more to find…' : `${left} to find`, now, 1800);
  return 'found';
}

function registerMiss(game, x, y, panel, now) {
  game.mistakes += 1;
  game.streak = 0;
  game.secondsLeft = Math.max(0, game.secondsLeft - RULES.misclickSeconds);
  game.score = Math.max(0, game.score - RULES.misclickScore);
  game.marks.push({ x, y, panel, at: now });
  game.pops.push({ x, y: y - 22, panel, text: `-${RULES.misclickSeconds}s`, at: now, color: '#d64541' });
  say(game, `Not there — ${RULES.misclickSeconds} seconds gone`, now, 1800);
  if (game.secondsLeft <= 0) failLevel(game, now);
  return 'miss';
}

// Spend a hint: an amber ring pulses around one unfound difference on
// both panels. Costs points and time, so it is a real decision late on.
export function useHint(game, now) {
  if (game.screen !== 'playing') return null;
  if (game.hintsLeft <= 0) {
    say(game, 'No hints left in this scene', now, 1800);
    return 'none';
  }
  const unfound = sceneOf(game).diffs
    .map((d, i) => i)
    .filter((i) => !game.found.has(i));
  if (unfound.length === 0) return null;
  const index = unfound[Math.floor(Math.random() * unfound.length)];
  game.hintsLeft -= 1;
  game.hintsUsed += 1;
  game.score = Math.max(0, game.score - RULES.hintScoreCost);
  game.secondsLeft = Math.max(1, game.secondsLeft - RULES.hintSecondsCost);
  game.hint = { index, until: now + RULES.hintRingMs };
  say(game, `Hint spent: -${RULES.hintScoreCost} pts, -${RULES.hintSecondsCost}s`, now, 2200);
  return 'hint';
}

export function tickClock(game, dtSeconds, now) {
  if (game.screen !== 'playing') return null;
  const before = Math.ceil(game.secondsLeft);
  game.secondsLeft -= dtSeconds;
  const after = Math.ceil(game.secondsLeft);
  if (game.secondsLeft <= 0) {
    game.secondsLeft = 0;
    failLevel(game, now);
    return 'timeout';
  }
  if (after !== before && after <= 5) return 'tick';
  return null;
}

function clearLevel(game, now) {
  const level = levelOf(game);
  const timeBonus = Math.round(game.secondsLeft) * RULES.timeBonusPerSecond;
  game.score += timeBonus;
  const stars = starsFor({
    secondsLeft: game.secondsLeft,
    secondsTotal: level.seconds,
    mistakes: game.mistakes,
    hintsUsed: game.hintsUsed,
  });
  game.result = {
    cleared: true,
    stars,
    timeBonus,
    secondsUsed: Math.round(level.seconds - game.secondsLeft),
    score: game.score,
    mistakes: game.mistakes,
    hintsUsed: game.hintsUsed,
  };
  game.screen = 'cleared';
  game.clearedAt = now;
  const id = level.id;
  game.progress.stars[id] = Math.max(game.progress.stars[id] || 0, stars);
  game.progress.best[id] = Math.max(game.progress.best[id] || 0, game.score);
  game.progress.unlocked = Math.max(game.progress.unlocked, Math.min(LEVELS.length, game.levelIndex + 2));
  saveProgress(game.progress);
  say(game, 'Scene cleared', now, 3000);
}

function failLevel(game, now) {
  game.result = {
    cleared: false,
    stars: 0,
    timeBonus: 0,
    secondsUsed: levelOf(game).seconds,
    score: game.score,
    mistakes: game.mistakes,
    hintsUsed: game.hintsUsed,
    missed: sceneOf(game).diffs.filter((d, i) => !game.found.has(i)).map((d) => d.label),
  };
  game.screen = 'failed';
  say(game, 'Out of time', now, 3000);
}

export function totalStars(game) {
  return Object.values(game.progress.stars).reduce((a, b) => a + b, 0);
}
