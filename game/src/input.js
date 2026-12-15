// Input: mouse and keyboard translated into game actions.
// Clicks land on buttons first, then on menu cards, then on the panels;
// a panel click is converted to scene coordinates so either picture can
// be clicked to claim a difference.
import { PANEL_Y, PANEL_LEFT_X, PANEL_RIGHT_X, SCENE_W, SCENE_H, LEVELS } from './config.js';
import { clickScene, useHint, startLevel } from './state.js';
import { getButtons, menuCards } from './render.js';
import { ensureAudio, soundFind, soundMiss, soundHint, soundClick, toggleMute, startMusic, stopMusic } from './audio.js';

export function attachInput(canvas, game, hooks) {
  const toView = (event) => {
    const rect = canvas.getBoundingClientRect();
    return {
      x: (event.clientX - rect.left) * (canvas.width / rect.width),
      y: (event.clientY - rect.top) * (canvas.height / rect.height),
    };
  };

  canvas.addEventListener('pointermove', (event) => {
    const p = toView(event);
    game.mouse.x = p.x;
    game.mouse.y = p.y;
    game.mouse.panel = panelAt(p.x, p.y);
    if (game.mouse.panel >= 0) {
      game.mouse.sceneX = p.x - (game.mouse.panel === 0 ? PANEL_LEFT_X : PANEL_RIGHT_X);
      game.mouse.sceneY = p.y - PANEL_Y;
    }
    canvas.style.cursor = cursorFor(game, p);
  });

  canvas.addEventListener('pointerdown', (event) => {
    ensureAudio();
    const p = toView(event);
    handleClick(game, p.x, p.y, performance.now(), hooks);
  });

  window.addEventListener('keydown', (event) => {
    ensureAudio();
    handleKey(game, event, performance.now(), hooks);
  });
}

function panelAt(x, y) {
  if (y < PANEL_Y || y > PANEL_Y + SCENE_H) return -1;
  if (x >= PANEL_LEFT_X && x <= PANEL_LEFT_X + SCENE_W) return 0;
  if (x >= PANEL_RIGHT_X && x <= PANEL_RIGHT_X + SCENE_W) return 1;
  return -1;
}

function cursorFor(game, p) {
  if (game.screen === 'menu') {
    const card = menuCards().find((c) => inside(p, c));
    return card && card.index < game.progress.unlocked ? 'pointer' : 'default';
  }
  if (getButtons(game).some((b) => b.enabled && inside(p, b))) return 'pointer';
  if (game.screen === 'playing' && panelAt(p.x, p.y) >= 0) return game.lens ? 'none' : 'crosshair';
  return 'default';
}

function inside(p, r) {
  return p.x >= r.x && p.x <= r.x + r.w && p.y >= r.y && p.y <= r.y + r.h;
}

export function handleClick(game, x, y, now, hooks) {
  const button = getButtons(game).find((b) => inside({ x, y }, b));
  if (button) {
    if (button.enabled) pressButton(game, button.id, now, hooks);
    return;
  }
  if (game.screen === 'menu') {
    const card = menuCards().find((c) => inside({ x, y }, c));
    if (card && card.index < game.progress.unlocked) {
      soundClick();
      startLevel(game, card.index, now);
      startMusic();
      hooks.onScreenChange?.();
    }
    return;
  }
  if (game.screen !== 'playing') return;
  const panel = panelAt(x, y);
  if (panel < 0) return;
  const sx = x - (panel === 0 ? PANEL_LEFT_X : PANEL_RIGHT_X);
  const sy = y - PANEL_Y;
  const outcome = clickScene(game, sx, sy, panel, now);
  if (outcome === 'found') soundFind(game.streak);
  else if (outcome === 'miss') soundMiss();
  else if (outcome === 'cleared') hooks.onCleared?.();
  else if (outcome === 'already') soundClick();
  if (game.screen === 'failed') hooks.onFailed?.();
}

export function pressButton(game, id, now, hooks) {
  switch (id) {
    case 'hint': {
      const outcome = useHint(game, now);
      if (outcome === 'hint') soundHint();
      else soundClick();
      break;
    }
    case 'lens':
      game.lens = !game.lens;
      soundClick();
      break;
    case 'pause':
      if (game.screen === 'playing') game.screen = 'paused';
      soundClick();
      break;
    case 'resume':
      if (game.screen === 'paused') game.screen = 'playing';
      soundClick();
      break;
    case 'restart':
      soundClick();
      startLevel(game, game.levelIndex, now);
      startMusic();
      hooks.onScreenChange?.();
      break;
    case 'next':
      soundClick();
      if (game.levelIndex + 1 < LEVELS.length) startLevel(game, game.levelIndex + 1, now);
      startMusic();
      hooks.onScreenChange?.();
      break;
    case 'menu':
      soundClick();
      game.screen = 'menu';
      stopMusic();
      hooks.onScreenChange?.();
      break;
    default:
      break;
  }
}

export function handleKey(game, event, now, hooks) {
  const key = event.key.toLowerCase();
  if (key === 'm') {
    toggleMute();
    return;
  }
  if (game.screen === 'menu') {
    const n = Number(key);
    if (Number.isInteger(n) && n >= 1 && n <= LEVELS.length && n - 1 < game.progress.unlocked) {
      soundClick();
      startLevel(game, n - 1, now);
      startMusic();
      hooks.onScreenChange?.();
    }
    return;
  }
  switch (key) {
    case 'h':
      if (game.screen === 'playing') pressButton(game, 'hint', now, hooks);
      break;
    case 'z':
      if (game.screen === 'playing') pressButton(game, 'lens', now, hooks);
      break;
    case 'p':
      if (game.screen === 'playing') pressButton(game, 'pause', now, hooks);
      else if (game.screen === 'paused') pressButton(game, 'resume', now, hooks);
      break;
    case 'r':
      pressButton(game, 'restart', now, hooks);
      break;
    case 'escape':
      if (game.screen === 'playing') pressButton(game, 'pause', now, hooks);
      else pressButton(game, 'menu', now, hooks);
      break;
    case 'enter':
      if (game.screen === 'cleared') {
        pressButton(game, game.levelIndex + 1 < LEVELS.length ? 'next' : 'menu', now, hooks);
      } else if (game.screen === 'failed') pressButton(game, 'restart', now, hooks);
      break;
    default:
      break;
  }
}
