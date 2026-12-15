// Rendering: HUD, twin panels, scene map, summaries and overlays.
// Scenes are painted once into offscreen canvases, then blitted each
// frame with rings, hints, popups and the magnifying lens on top.

import {
  VIEW_W, VIEW_H, PANEL_W, PANEL_H, PANEL_Y, PANEL_X,
  INK, PAPER, PAPER_DARK, ACCENT, GOLD, FOUND_GREEN, HINT_AMBER, MISS_RED,
  FONT_DISPLAY, FONT_UI, LENS_ZOOM, LENS_RADIUS, URGENT_SECONDS, formatClock,
} from './config.js';
import { makeCanvas, fillRR, circle, ellipse, rr, line, star, speckle, dashedCircle } from './art.js';
import { SCENES, remaining } from './state.js';

const panelCache = new Map();

export function panelCanvas(sceneIndex, variant) {
  const key = sceneIndex + ':' + variant;
  if (!panelCache.has(key)) {
    const c = makeCanvas(PANEL_W, PANEL_H);
    SCENES[sceneIndex].draw(c.getContext('2d'), variant === 1);
    panelCache.set(key, c);
  }
  return panelCache.get(key);
}

// ---- button layout, shared with input -------------------------------------

export function cardRect(i) {
  const col = i % 3;
  const row = Math.floor(i / 3);
  return { x: 64 + col * 392, y: 176 + row * 232, w: 368, h: 212 };
}

export function getButtons(state) {
  const buttons = [];
  if (state.screen === 'menu') {
    SCENES.forEach((scene, i) => {
      if (i < state.progress.unlocked) {
        buttons.push({ id: 'scene:' + i, ...cardRect(i) });
      }
    });
    buttons.push({ id: 'mute', x: 1156, y: 36, w: 88, h: 40, label: state.muted ? 'Unmute' : 'Mute' });
    return buttons;
  }
  if (state.paused) {
    buttons.push({ id: 'resume', x: 530, y: 330, w: 220, h: 52, label: 'Resume' });
    buttons.push({ id: 'restart', x: 530, y: 396, w: 220, h: 52, label: 'Restart scene' });
    buttons.push({ id: 'menu', x: 530, y: 462, w: 220, h: 52, label: 'Scene map' });
    return buttons;
  }
  if (state.screen === 'cleared') {
    if (state.sceneIndex < SCENES.length - 1) {
      buttons.push({ id: 'next', x: 452, y: 520, w: 180, h: 52, label: 'Next scene' });
    }
    buttons.push({ id: 'restart', x: 648, y: 520, w: 180, h: 52, label: 'Play again' });
    buttons.push({ id: 'menu', x: 552, y: 586, w: 176, h: 46, label: 'Scene map' });
    return buttons;
  }
  if (state.screen === 'failed') {
    buttons.push({ id: 'restart', x: 452, y: 540, w: 180, h: 52, label: 'Try again' });
    buttons.push({ id: 'menu', x: 648, y: 540, w: 180, h: 52, label: 'Scene map' });
    return buttons;
  }
  // In play: bottom bar controls.
  const labels = [
    ['hint', 'Hint (' + state.hintsLeft + ')'],
    ['lens', state.lensOn ? 'Lens on' : 'Lens (Z)'],
    ['pause', 'Pause'],
    ['restart', 'Restart'],
    ['menu', 'Map'],
    ['mute', state.muted ? 'Unmute' : 'Mute'],
  ];
  labels.forEach(([id, label], i) => {
    buttons.push({ id, x: 356 + i * 118, y: 640, w: 106, h: 44, label });
  });
  return buttons;
}

// ---- shared chrome ---------------------------------------------------------

function backdrop(ctx) {
  const g = ctx.createLinearGradient(0, 0, 0, VIEW_H);
  g.addColorStop(0, '#f9efdb');
  g.addColorStop(1, '#eed9b4');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, VIEW_W, VIEW_H);
  speckle(ctx, VIEW_W, VIEW_H, 555, 700, '#a87c4a', 0.045);
  ctx.strokeStyle = 'rgba(140,100,55,0.35)';
  ctx.lineWidth = 2;
  ctx.strokeRect(14, 14, VIEW_W - 28, VIEW_H - 28);
}

function text(ctx, str, x, y, font, color, align = 'center') {
  ctx.font = font;
  ctx.fillStyle = color;
  ctx.textAlign = align;
  ctx.textBaseline = 'middle';
  ctx.fillText(str, x, y);
}

function drawButton(ctx, b, primary) {
  const hover = false;
  fillRR(ctx, b.x, b.y + 3, b.w, b.h, 12, 'rgba(90,60,30,0.35)');
  fillRR(ctx, b.x, b.y, b.w, b.h, 12, primary ? ACCENT : '#fff8ea');
  ctx.strokeStyle = primary ? '#9a4226' : '#c9a86a';
  ctx.lineWidth = 2;
  rr(ctx, b.x, b.y, b.w, b.h, 12);
  ctx.stroke();
  text(ctx, b.label, b.x + b.w / 2, b.y + b.h / 2 + 1,
    'bold 19px ' + FONT_UI, primary ? '#fff6e3' : INK);
  return hover;
}

function drawStars(ctx, x, y, count, size) {
  for (let i = 0; i < 3; i++) {
    star(ctx, x + (i - 1) * (size * 2.4), y, size, i < count ? GOLD : 'rgba(140,110,70,0.3)');
  }
}

// ---- scene map -------------------------------------------------------------

function drawMenu(ctx, state) {
  backdrop(ctx);
  text(ctx, 'Almost Identical', VIEW_W / 2, 66, 'bold 58px ' + FONT_DISPLAY, INK);
  text(ctx, 'Two pictures. A few quiet lies. Find every difference before the clock runs out.',
    VIEW_W / 2, 112, '20px ' + FONT_UI, '#6e5638');
  const totalStars = Object.values(state.progress.stars).reduce((a, b) => a + b, 0);
  text(ctx, 'Stars earned: ' + totalStars + ' / ' + SCENES.length * 3,
    VIEW_W / 2, 142, 'bold 17px ' + FONT_UI, ACCENT);
  SCENES.forEach((scene, i) => {
    const r = cardRect(i);
    const unlocked = i < state.progress.unlocked;
    const hover = state.hoverCard === i && unlocked;
    fillRR(ctx, r.x, r.y + 5, r.w, r.h, 16, 'rgba(90,60,30,0.3)');
    fillRR(ctx, r.x, r.y, r.w, r.h, 16, '#fff8ea');
    ctx.strokeStyle = hover ? ACCENT : '#c9a86a';
    ctx.lineWidth = hover ? 3.5 : 2;
    rr(ctx, r.x, r.y, r.w, r.h, 16);
    ctx.stroke();
    // Live thumbnail: a crop of the real painted scene.
    ctx.save();
    rr(ctx, r.x + 12, r.y + 12, r.w - 24, 118, 10);
    ctx.clip();
    ctx.drawImage(panelCanvas(i, 0), 40, 64, 500, 172, r.x + 12, r.y + 12, r.w - 24, 118);
    if (!unlocked) {
      ctx.fillStyle = 'rgba(43,33,24,0.55)';
      ctx.fillRect(r.x + 12, r.y + 12, r.w - 24, 118);
    }
    ctx.restore();
    text(ctx, (i + 1) + '. ' + scene.title, r.x + 18, r.y + 150,
      'bold 23px ' + FONT_DISPLAY, INK, 'left');
    text(ctx, scene.blurb, r.x + 18, r.y + 176, '16px ' + FONT_UI, '#6e5638', 'left');
    if (unlocked) {
      text(ctx, scene.diffs.length + ' differences · ' + formatClock(scene.seconds),
        r.x + 18, r.y + 198, 'bold 15px ' + FONT_UI, ACCENT, 'left');
    }
    const stars = state.progress.stars[scene.id] || 0;
    if (stars > 0) drawStars(ctx, r.x + r.w - 52, r.y + 196, stars, 10);
    if (!unlocked) {
      circle(ctx, r.x + r.w / 2, r.y + 64, 26, 'rgba(255,248,234,0.92)');
      fillRR(ctx, r.x + r.w / 2 - 13, r.y + 62, 26, 20, 4, INK);
      ctx.strokeStyle = INK;
      ctx.lineWidth = 5;
      ctx.beginPath();
      ctx.arc(r.x + r.w / 2, r.y + 62, 10, Math.PI, 0);
      ctx.stroke();
      text(ctx, 'Clear the scene before to unlock', r.x + 18, r.y + 198,
        '15px ' + FONT_UI, '#8a6a3a', 'left');
    }
  });
  for (const b of getButtons(state)) {
    if (b.id === 'mute') drawButton(ctx, b, false);
  }
}

// ---- play screen -----------------------------------------------------------

function drawHud(ctx, state) {
  const scene = SCENES[state.sceneIndex];
  text(ctx, scene.title, 40, 52, 'bold 34px ' + FONT_DISPLAY, INK, 'left');
  text(ctx, 'Scene ' + (state.sceneIndex + 1) + ' of ' + SCENES.length,
    40, 88, '16px ' + FONT_UI, '#6e5638', 'left');
  // Counter pill: the heart of the HUD.
  const left = remaining(state);
  const pillW = 300;
  const pillX = VIEW_W / 2 - pillW / 2;
  fillRR(ctx, pillX, 30, pillW, 62, 31, INK);
  text(ctx, left + ' TO FIND', VIEW_W / 2, 54, 'bold 30px ' + FONT_UI, '#fff6e3');
  scene.diffs.forEach((d, i) => {
    const x = VIEW_W / 2 + (i - (scene.diffs.length - 1) / 2) * 24;
    circle(ctx, x, 80, 6, state.found.has(i) ? FOUND_GREEN : 'rgba(255,246,227,0.35)');
  });
  // Timer with an urgent pulse under fifteen seconds.
  const urgent = state.timeLeft <= URGENT_SECONDS && state.screen === 'play';
  const pulse = urgent ? 1 + Math.sin(state.elapsed * 8) * 0.06 : 1;
  ctx.save();
  ctx.translate(1086, 54);
  ctx.scale(pulse, pulse);
  fillRR(ctx, -86, -26, 172, 52, 14, urgent ? MISS_RED : '#fff8ea');
  ctx.strokeStyle = urgent ? '#8a241c' : '#c9a86a';
  ctx.lineWidth = 2;
  rr(ctx, -86, -26, 172, 52, 14);
  ctx.stroke();
  text(ctx, formatClock(state.timeLeft), 0, 2, 'bold 32px ' + FONT_UI,
    urgent ? '#fff6e3' : INK);
  ctx.restore();
  text(ctx, 'Score ' + state.score, 1086, 102, 'bold 20px ' + FONT_UI, ACCENT);
  if (state.streak > 1 && state.screen === 'play') {
    text(ctx, 'Streak x' + state.streak, 1086, 126, 'bold 17px ' + FONT_UI, GOLD);
  }
  if (state.message && state.elapsed < state.messageUntil && state.screen === 'play') {
    text(ctx, state.message, VIEW_W / 2, 122, 'italic 20px ' + FONT_DISPLAY, '#6e5638');
  }
}

function ringMark(ctx, x, y, r) {
  ctx.strokeStyle = 'rgba(255,248,234,0.9)';
  ctx.lineWidth = 7;
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.stroke();
  ctx.strokeStyle = FOUND_GREEN;
  ctx.lineWidth = 4.5;
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.stroke();
  const bx = x + r * 0.72;
  const by = y - r * 0.72;
  circle(ctx, bx, by, 13, FOUND_GREEN);
  ctx.strokeStyle = '#ffffff';
  ctx.lineWidth = 3.5;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(bx - 6, by);
  ctx.lineTo(bx - 1.5, by + 5);
  ctx.lineTo(bx + 7, by - 5);
  ctx.stroke();
}

function drawPanels(ctx, state) {
  const scene = SCENES[state.sceneIndex];
  for (let panel = 0; panel < 2; panel++) {
    let dx = 0;
    if (state.shakePanel === panel && state.elapsed < state.shakeUntil) {
      dx = Math.sin(state.elapsed * 70) * 6;
    }
    const x = PANEL_X[panel] + dx;
    const y = PANEL_Y;
    fillRR(ctx, x - 8, y - 8 + 6, PANEL_W + 16, PANEL_H + 16, 14, 'rgba(90,60,30,0.35)');
    fillRR(ctx, x - 8, y - 8, PANEL_W + 16, PANEL_H + 16, 14, '#fff8ea');
    ctx.save();
    rr(ctx, x, y, PANEL_W, PANEL_H, 8);
    ctx.clip();
    ctx.drawImage(panelCanvas(state.sceneIndex, panel), x, y);
    // Found rings on both pictures.
    scene.diffs.forEach((d, i) => {
      if (state.found.has(i)) ringMark(ctx, x + d.x, y + d.y, d.r);
    });
    // Hint ring, dashed amber on both.
    if (state.hintIndex >= 0 && state.screen === 'play') {
      const d = scene.diffs[state.hintIndex];
      dashedCircle(ctx, x + d.x, y + d.y,
        d.r + 12 + Math.sin(state.elapsed * 6) * 3, HINT_AMBER);
    }
    // Failed screen: show what was missed, in red dashes.
    if (state.screen === 'failed') {
      scene.diffs.forEach((d, i) => {
        if (state.found.has(i)) return;
        dashedCircle(ctx, x + d.x, y + d.y, d.r + 6, MISS_RED);
      });
    }
    // Misclick X.
    if (state.missMark && state.missMark.panel === panel &&
        state.elapsed < state.missMark.until) {
      const mx = x + state.missMark.x;
      const my = y + state.missMark.y;
      ctx.strokeStyle = MISS_RED;
      ctx.lineWidth = 6;
      ctx.lineCap = 'round';
      line(ctx, mx - 14, my - 14, mx + 14, my + 14, MISS_RED, 6);
      line(ctx, mx + 14, my - 14, mx - 14, my + 14, MISS_RED, 6);
    }
    ctx.restore();
    text(ctx, panel === 0 ? 'ORIGINAL' : 'TWIN', x + PANEL_W / 2, y + PANEL_H + 22,
      'bold 14px ' + FONT_UI, '#8a6a3a');
  }
  // Floating score popups.
  for (const p of state.popups) {
    const age = state.elapsed - p.born;
    const alpha = Math.max(0, 1 - age / 1.1);
    ctx.save();
    ctx.globalAlpha = alpha;
    text(ctx, p.text, PANEL_X[p.panel] + p.x, PANEL_Y + p.y - age * 34,
      'bold 24px ' + FONT_UI, p.bad ? MISS_RED : FOUND_GREEN);
    ctx.restore();
  }
  if (state.lensOn && state.screen === 'play' && !state.paused) drawLens(ctx, state);
}

function drawLens(ctx, state) {
  const { x: mx, y: my } = state.mouse;
  for (let panel = 0; panel < 2; panel++) {
    const px = PANEL_X[panel];
    if (mx < px || mx > px + PANEL_W || my < PANEL_Y || my > PANEL_Y + PANEL_H) continue;
    const src = panelCanvas(state.sceneIndex, panel);
    const lx = mx - px;
    const ly = my - PANEL_Y;
    ctx.save();
    ctx.beginPath();
    ctx.arc(mx, my, LENS_RADIUS, 0, Math.PI * 2);
    ctx.clip();
    ctx.drawImage(
      src,
      lx - LENS_RADIUS / LENS_ZOOM, ly - LENS_RADIUS / LENS_ZOOM,
      (LENS_RADIUS * 2) / LENS_ZOOM, (LENS_RADIUS * 2) / LENS_ZOOM,
      mx - LENS_RADIUS, my - LENS_RADIUS, LENS_RADIUS * 2, LENS_RADIUS * 2,
    );
    ctx.restore();
    ctx.strokeStyle = '#8a6544';
    ctx.lineWidth = 7;
    ctx.beginPath();
    ctx.arc(mx, my, LENS_RADIUS, 0, Math.PI * 2);
    ctx.stroke();
    ctx.strokeStyle = GOLD;
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.arc(mx, my, LENS_RADIUS - 5, 0, Math.PI * 2);
    ctx.stroke();
    line(ctx, mx + LENS_RADIUS * 0.72, my + LENS_RADIUS * 0.72,
      mx + LENS_RADIUS * 1.25, my + LENS_RADIUS * 1.25, '#6e4a2f', 13);
    ellipse(ctx, mx - 34, my - 44, 26, 12, 'rgba(255,255,255,0.28)', -0.6);
  }
}

function drawBottomBar(ctx, state) {
  text(ctx, 'Click a difference in either picture · misclick −5s · H hint · Z lens · P pause · R restart · M mute',
    VIEW_W / 2, 700, '15px ' + FONT_UI, '#6e5638');
  for (const b of getButtons(state)) {
    if (b.y >= 630) drawButton(ctx, b, b.id === 'hint');
  }
}

// ---- overlays --------------------------------------------------------------

function overlayCard(ctx, w, h) {
  ctx.fillStyle = 'rgba(43,33,24,0.45)';
  ctx.fillRect(0, 0, VIEW_W, VIEW_H);
  const x = VIEW_W / 2 - w / 2;
  const y = VIEW_H / 2 - h / 2;
  fillRR(ctx, x, y + 6, w, h, 20, 'rgba(60,40,20,0.4)');
  fillRR(ctx, x, y, w, h, 20, PAPER);
  ctx.strokeStyle = '#c9a86a';
  ctx.lineWidth = 2.5;
  rr(ctx, x, y, w, h, 20);
  ctx.stroke();
  return { x, y };
}

function drawCleared(ctx, state) {
  const s = state.summary;
  const { y } = overlayCard(ctx, 560, 470);
  text(ctx, 'Scene cleared!', VIEW_W / 2, y + 58, 'bold 44px ' + FONT_DISPLAY, INK);
  drawStars(ctx, VIEW_W / 2, y + 118, s.stars, 24);
  const rows = [
    ['Time to spare', formatClock(s.timeLeft)],
    ['Time bonus', '+' + s.timeBonus],
    ['Mistakes', String(s.mistakes)],
    ['Hints used', String(s.hintsUsed)],
    ['Final score', String(s.score)],
  ];
  rows.forEach(([label, value], i) => {
    const ry = y + 168 + i * 38;
    text(ctx, label, VIEW_W / 2 - 150, ry, '20px ' + FONT_UI, '#6e5638', 'left');
    text(ctx, value, VIEW_W / 2 + 150, ry, 'bold 21px ' + FONT_UI, INK, 'right');
  });
  if (state.sceneIndex === SCENES.length - 1) {
    text(ctx, 'Every scene cleared — sharp eyes!', VIEW_W / 2, y + 368,
      'italic 19px ' + FONT_DISPLAY, ACCENT);
  }
  for (const b of getButtons(state)) drawButton(ctx, b, b.id === 'next');
}

function drawFailed(ctx, state) {
  const s = state.summary;
  const { y } = overlayCard(ctx, 600, 500);
  text(ctx, "Time's up", VIEW_W / 2, y + 56, 'bold 44px ' + FONT_DISPLAY, MISS_RED);
  text(ctx, 'You found ' + s.foundCount + ' of ' + s.total + '. Still hiding:',
    VIEW_W / 2, y + 104, '20px ' + FONT_UI, '#6e5638');
  s.missed.forEach((label, i) => {
    text(ctx, '•  ' + label, VIEW_W / 2, y + 146 + i * 34,
      '20px ' + FONT_DISPLAY, INK);
  });
  text(ctx, 'The red rings on the pictures show where they were.',
    VIEW_W / 2, y + 146 + s.missed.length * 34 + 14, 'italic 16px ' + FONT_UI, '#8a6a3a');
  for (const b of getButtons(state)) drawButton(ctx, b, b.id === 'restart');
}

function drawPaused(ctx, state) {
  const { y } = overlayCard(ctx, 440, 380);
  text(ctx, 'Paused', VIEW_W / 2, y + 64, 'bold 42px ' + FONT_DISPLAY, INK);
  text(ctx, 'The clock is holding its breath.', VIEW_W / 2, y + 108,
    'italic 18px ' + FONT_DISPLAY, '#6e5638');
  for (const b of getButtons(state)) drawButton(ctx, b, b.id === 'resume');
}

export function draw(ctx, state) {
  if (state.screen === 'menu') {
    drawMenu(ctx, state);
    return;
  }
  backdrop(ctx);
  drawHud(ctx, state);
  drawPanels(ctx, state);
  if (state.screen === 'play' && !state.paused) drawBottomBar(ctx, state);
  if (state.paused) drawPaused(ctx, state);
  if (state.screen === 'cleared') drawCleared(ctx, state);
  if (state.screen === 'failed') drawFailed(ctx, state);
}
