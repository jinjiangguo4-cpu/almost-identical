// Screenshot staging: ?shot=cover|map|harbor|cleared arranges a real
// game state through the same rules code, then holds the clock still
// so the maker can capture honest renders of the game itself.

import { PANEL_X, PANEL_Y } from './config.js';
import { SCENES, startScene, clickPanel } from './state.js';

function findByClicking(state, sceneIndex, count) {
  const diffs = SCENES[sceneIndex].diffs;
  for (let i = 0; i < count; i++) {
    const d = diffs[i];
    clickPanel(state, i % 2, d.x, d.y);
    state.elapsed += 2; // space the finds so popups fade between them
  }
  state.popups = [];
}

export function applyShot(state, name) {
  if (!name) return false;
  state.frozen = true;
  if (name === 'map') {
    state.screen = 'menu';
    state.progress.unlocked = SCENES.length;
    state.progress.stars = { nook: 3, harbor: 2, garden: 3 };
    state.progress.best = { nook: 1222, harbor: 1202, garden: 1378 };
    return true;
  }
  if (name === 'cover') {
    startScene(state, 0);
    findByClicking(state, 0, 2);
    state.timeLeft = 84;
    state.elapsed = 36;
    state.streak = 2;
    state.message = '';
    return true;
  }
  if (name === 'harbor') {
    startScene(state, 1);
    findByClicking(state, 1, 2);
    state.timeLeft = 71;
    state.elapsed = 44;
    state.message = '';
    state.hintIndex = 3;
    state.hintUntil = Infinity;
    state.hintsLeft = 2;
    state.lensOn = true;
    const d = SCENES[1].diffs[0];
    state.mouse = { x: PANEL_X[1] + d.x, y: PANEL_Y + d.y };
    return true;
  }
  if (name === 'cleared') {
    startScene(state, 2);
    findByClicking(state, 2, SCENES[2].diffs.length - 1);
    state.timeLeft = 63;
    state.elapsed = 47;
    const last = SCENES[2].diffs[SCENES[2].diffs.length - 1];
    clickPanel(state, 1, last.x, last.y);
    state.popups = [];
    return true;
  }
  state.frozen = false;
  return false;
}

export function shotFromUrl() {
  try {
    return new URLSearchParams(window.location.search).get('shot');
  } catch (err) {
    return null;
  }
}
