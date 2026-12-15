// Input: mouse clicks on panels and buttons, plus keyboard shortcuts.
// Coordinates are converted from CSS pixels into the 1280x720 stage.

import { VIEW_W, VIEW_H, PANEL_W, PANEL_H, PANEL_Y, PANEL_X } from './config.js';
import { SCENES, startScene, clickPanel, useHint } from './state.js';
import { getButtons, cardRect } from './render.js';
import * as audio from './audio.js';

export function toStage(canvas, event) {
  const rect = canvas.getBoundingClientRect();
  return {
    x: ((event.clientX - rect.left) / rect.width) * VIEW_W,
    y: ((event.clientY - rect.top) / rect.height) * VIEW_H,
  };
}

function hit(b, x, y) {
  return x >= b.x && x <= b.x + b.w && y >= b.y && y <= b.y + b.h;
}

export function pressButton(state, id) {
  audio.ensureAudio();
  if (id.startsWith('scene:')) {
    startScene(state, Number(id.slice(6)));
    audio.playClick();
    audio.startMusic();
    return;
  }
  switch (id) {
    case 'hint':
      if (useHint(state)) audio.playHint();
      break;
    case 'lens':
      state.lensOn = !state.lensOn;
      audio.playClick();
      break;
    case 'pause':
      state.paused = true;
      audio.playClick();
      break;
    case 'resume':
      state.paused = false;
      audio.playClick();
      break;
    case 'restart':
      startScene(state, state.sceneIndex);
      audio.playClick();
      break;
    case 'next':
      startScene(state, Math.min(SCENES.length - 1, state.sceneIndex + 1));
      audio.playClick();
      break;
    case 'menu':
      state.screen = 'menu';
      state.paused = false;
      audio.playClick();
      break;
    case 'mute':
      state.muted = !state.muted;
      audio.setMuted(state.muted);
      break;
    default:
      break;
  }
}

export function attachInput(canvas, state) {
  canvas.addEventListener('mousemove', (event) => {
    const p = toStage(canvas, event);
    state.mouse = p;
    state.hoverCard = -1;
    if (state.screen === 'menu') {
      SCENES.forEach((scene, i) => {
        if (hit(cardRect(i), p.x, p.y)) state.hoverCard = i;
      });
    }
  });

  canvas.addEventListener('contextmenu', (event) => event.preventDefault());

  canvas.addEventListener('click', (event) => {
    const p = toStage(canvas, event);
    state.mouse = p;
    audio.ensureAudio();
    // Buttons first: they float above the panels.
    for (const b of getButtons(state)) {
      if (hit(b, p.x, p.y)) {
        pressButton(state, b.id);
        return;
      }
    }
    if (state.screen !== 'play' || state.paused) return;
    for (let panel = 0; panel < 2; panel++) {
      const px = PANEL_X[panel];
      if (p.x >= px && p.x <= px + PANEL_W && p.y >= PANEL_Y && p.y <= PANEL_Y + PANEL_H) {
        const result = clickPanel(state, panel, p.x - px, p.y - PANEL_Y);
        if (result === 'found') {
          audio.playFind(state.streak);
          if (state.screen === 'cleared') audio.playClear();
        } else if (result === 'miss') {
          audio.playMiss();
          if (state.screen === 'failed') audio.playFail();
        }
        return;
      }
    }
  });

  window.addEventListener('keydown', (event) => {
    const key = event.key.toLowerCase();
    audio.ensureAudio();
    if (key === 'm') { pressButton(state, 'mute'); return; }
    if (state.screen === 'menu') {
      const n = Number(key);
      if (n >= 1 && n <= SCENES.length && n <= state.progress.unlocked) {
        pressButton(state, 'scene:' + (n - 1));
      }
      return;
    }
    if (key === 'p' || key === 'escape') {
      if (state.screen === 'play') state.paused = !state.paused;
    } else if (key === 'r') {
      if (state.screen !== 'menu') pressButton(state, 'restart');
    } else if (key === 'h') {
      pressButton(state, 'hint');
    } else if (key === 'z' || key === 'l') {
      pressButton(state, 'lens');
    } else if (key === 'enter' || key === ' ') {
      if (state.screen === 'cleared' && state.sceneIndex < SCENES.length - 1) {
        pressButton(state, 'next');
      } else if (state.screen === 'failed') {
        pressButton(state, 'restart');
      }
      event.preventDefault();
    }
  });
}
