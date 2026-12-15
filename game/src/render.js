// Rendering: the twin panels, the heads-up display, menus and overlays.
// Everything is drawn on one 1280x720 canvas; the scenes themselves live
// in their own files and are painted twice, once per panel.
import {
  VIEW_W, VIEW_H, SCENE_W, SCENE_H, PANEL_Y, PANEL_LEFT_X, PANEL_RIGHT_X,
  RULES, LEVELS, PALETTE,
} from './config.js';
import { SCENES, levelOf, sceneOf, remaining, totalStars } from './state.js';
import { grad, fillRR, circ, ell, poly, line, rr, star, text, speckle } from './art.js';
import { isMuted } from './audio.js';

const SANS = '"Segoe UI", system-ui, sans-serif';
const SERIF = 'Georgia, serif';

export function panelX(panel) {
  return panel === 0 ? PANEL_LEFT_X : PANEL_RIGHT_X;
}

// Every clickable button on the current screen, in view coordinates.
// input.js hit-tests this same list, so what is drawn is what is pressed.
export function getButtons(game) {
  if (game.screen === 'menu') return [];
  if (game.screen === 'paused') {
    return [
      btn('resume', 490, 356, 300, 54, 'Resume  (P)'),
      btn('restart', 490, 424, 300, 54, 'Restart scene  (R)'),
      btn('menu', 490, 492, 300, 54, 'Scene map  (Esc)'),
    ];
  }
  if (game.screen === 'cleared') {
    const last = game.levelIndex >= LEVELS.length - 1;
    return [
      btn(last ? 'menu' : 'next', 490, 512, 300, 54, last ? 'Back to the scene map' : 'Next scene  (Enter)'),
      btn('restart', 404, 580, 232, 48, 'Replay  (R)'),
      btn('menu', 644, 580, 232, 48, 'Scene map  (Esc)'),
    ];
  }
  if (game.screen === 'failed') {
    return [
      btn('restart', 490, 512, 300, 54, 'Try again  (R)'),
      btn('menu', 490, 580, 300, 48, 'Scene map  (Esc)'),
    ];
  }
  return [
    btn('hint', 24, 656, 196, 48, `Hint  (H)  ·  ${game.hintsLeft} left`, game.hintsLeft > 0),
    btn('lens', 234, 656, 176, 48, game.lens ? 'Lens on  (Z)' : 'Lens  (Z)', true, game.lens),
    btn('pause', 870, 656, 150, 48, 'Pause  (P)'),
    btn('restart', 1034, 656, 110, 48, 'Restart'),
    btn('menu', 1158, 656, 98, 48, 'Map'),
  ];
}

function btn(id, x, y, w, h, label, enabled = true, active = false) {
  return { id, x, y, w, h, label, enabled, active };
}

export function menuCards() {
  const cards = [];
  for (let i = 0; i < LEVELS.length; i++) {
    const col = i % 3;
    const row = Math.floor(i / 3);
    cards.push({ index: i, x: 32 + col * 410, y: 204 + row * 208, w: 394, h: 192 });
  }
  return cards;
}

export function draw(ctx, game, now) {
  drawBackdrop(ctx);
  if (game.screen === 'menu') {
    drawMenu(ctx, game, now);
    return;
  }
  drawHud(ctx, game, now);
  drawPanel(ctx, game, 0, now);
  drawPanel(ctx, game, 1, now);
  drawBottomBar(ctx, game, now);
  if (game.screen === 'paused') drawPaused(ctx, game);
  if (game.screen === 'cleared') drawCleared(ctx, game, now);
  if (game.screen === 'failed') drawFailed(ctx, game);
  drawButtons(ctx, game, now);
}

function drawBackdrop(ctx) {
  grad(ctx, 0, 0, VIEW_W, VIEW_H, '#2e2140', '#1d1530');
  speckle(ctx, 0, 0, VIEW_W, VIEW_H, 130, 'rgba(255,240,210,0.05)', 7, 2.4);
  ell(ctx, 640, 730, 760, 180, 'rgba(74,44,90,0.35)');
}

function drawHud(ctx, game, now) {
  const level = levelOf(game);
  const scene = sceneOf(game);
  fillRR(ctx, 16, 12, VIEW_W - 32, 68, 16, 'rgba(253,246,233,0.07)');
  ctx.strokeStyle = 'rgba(253,246,233,0.16)';
  ctx.lineWidth = 1.6;
  rr(ctx, 16, 12, VIEW_W - 32, 68, 16);
  ctx.stroke();
  text(ctx, level.name, 36, 38, 25, PALETTE.paper, 'left', 700, SERIF);
  text(ctx, level.place.toUpperCase(), 37, 63, 12.5, '#cbb8dd', 'left', 700, SANS);
  // The counter the whole game turns on: found dots and how many remain.
  const total = scene.diffs.length;
  const left = remaining(game);
  const pillW = 380;
  const pillX = (VIEW_W - pillW) / 2;
  fillRR(ctx, pillX, 20, pillW, 52, 26, left === 0 ? PALETTE.good : PALETTE.teal);
  const dotsW = total * 26;
  const dotsX = pillX + 34;
  for (let i = 0; i < total; i++) {
    const cx = dotsX + i * 26;
    if (i < game.found.size) {
      circ(ctx, cx, 46, 9, '#ffd95e');
      line(ctx, cx - 4, 46, cx - 1, 50, '#7a4a12', 2.6);
      line(ctx, cx - 1, 50, cx + 5, 41, '#7a4a12', 2.6);
    } else {
      ctx.beginPath();
      ctx.arc(cx, 46, 9, 0, Math.PI * 2);
      ctx.strokeStyle = 'rgba(253,246,233,0.75)';
      ctx.lineWidth = 2.2;
      ctx.stroke();
    }
  }
  const label = left === 0 ? 'ALL FOUND' : `${left} TO FIND`;
  text(ctx, label, dotsX + dotsW + 16, 47, 25, '#ffffff', 'left', 800, SANS);
  // Timer and score, right side.
  const secs = Math.max(0, Math.ceil(game.secondsLeft));
  const mm = Math.floor(secs / 60);
  const ss = String(secs % 60).padStart(2, '0');
  const urgent = game.screen === 'playing' && game.secondsLeft <= 15;
  const pulse = urgent ? 0.65 + 0.35 * Math.sin(now / 130) : 1;
  text(ctx, 'TIME', 972, 30, 12, '#cbb8dd', 'left', 700, SANS);
  text(ctx, `${mm}:${ss}`, 972, 56, 30, urgent ? `rgba(255,110,95,${pulse})` : PALETTE.paper, 'left', 800, SANS);
  const frac = Math.max(0, game.secondsLeft / level.seconds);
  fillRR(ctx, 1064, 44, 150, 12, 6, 'rgba(253,246,233,0.18)');
  if (frac > 0) fillRR(ctx, 1064, 44, Math.max(12, 150 * frac), 12, 6, urgent ? PALETTE.bad : PALETTE.amber);
  text(ctx, 'SCORE', 1064, 30, 12, '#cbb8dd', 'left', 700, SANS);
  text(ctx, String(game.score), 1216, 30, 17, '#ffd95e', 'right', 800, SANS);
}

function panelShake(game, panel, now) {
  const recent = game.marks.filter((m) => m.panel === panel && now - m.at < 320);
  if (recent.length === 0) return 0;
  const age = now - recent[recent.length - 1].at;
  return Math.sin(age / 28) * 5 * (1 - age / 320);
}

function drawPanel(ctx, game, panel, now) {
  const scene = sceneOf(game);
  const x = panelX(panel) + panelShake(game, panel, now);
  const y = PANEL_Y;
  // Frame and mat.
  ctx.save();
  ctx.shadowColor = 'rgba(0,0,0,0.45)';
  ctx.shadowBlur = 22;
  ctx.shadowOffsetY = 8;
  fillRR(ctx, x - 8, y - 8, SCENE_W + 16, SCENE_H + 16, 18, '#fdf6e9');
  ctx.restore();
  ctx.save();
  rr(ctx, x, y, SCENE_W, SCENE_H, 12);
  ctx.clip();
  ctx.translate(x, y);
  scene.draw(ctx, panel, now / 1000);
  drawSceneOverlays(ctx, game, panel, now);
  ctx.restore();
  // Panel label tab.
  const label = panel === 0 ? 'THE ORIGINAL' : 'THE TWIN';
  fillRR(ctx, x + 14, y + 12, 128, 26, 13, 'rgba(43,33,53,0.72)');
  text(ctx, label, x + 78, y + 26, 12.5, '#fdf6e9', 'center', 800, SANS);
}

function drawSceneOverlays(ctx, game, panel, now) {
  const scene = sceneOf(game);
  // Found rings on both panels, always.
  scene.diffs.forEach((d, i) => {
    if (game.found.has(i)) {
      const breathe = 1 + Math.sin(now / 420 + i) * 0.03;
      // A fresh ring pops outward, then settles into a slow breath.
      const age = now - (game.foundAt[i] ?? now - RULES.recentFindMs);
      const pop = age < RULES.recentFindMs
        ? 0.55 + 0.45 * (1 - Math.pow(1 - age / RULES.recentFindMs, 3))
        : 1;
      const ringR = (d.r + RULES.foundRingPad) * breathe * pop;
      ring(ctx, d.x, d.y, ringR, PALETTE.good, 4.6);
      const bx = d.x + ringR * 0.72;
      const by = d.y - ringR * 0.72;
      circ(ctx, bx, by, 11, PALETTE.good);
      line(ctx, bx - 4.6, by, bx - 1, by + 4, '#ffffff', 3);
      line(ctx, bx - 1, by + 4, bx + 5.4, by - 4.4, '#ffffff', 3);
    } else if (game.screen === 'failed') {
      // After time runs out, the ones that got away are ringed in red.
      ctx.setLineDash([8, 7]);
      ring(ctx, d.x, d.y, d.r + 10, PALETTE.bad, 4);
      ctx.setLineDash([]);
    }
  });
  // Hint ring: dashed amber, pulsing inward so it reads as "look here".
  if (game.hint && now < game.hint.until && game.screen === 'playing') {
    const d = scene.diffs[game.hint.index];
    const phase = (now % 650) / 650;
    ctx.setLineDash([10, 8]);
    ctx.lineDashOffset = -now / 24;
    ring(ctx, d.x, d.y, d.r + 26 - phase * 12, PALETTE.amber, 5);
    ctx.setLineDash([]);
    ring(ctx, d.x, d.y, d.r + 12, 'rgba(242,165,65,0.55)', 3);
  }
  // Misclick X marks.
  for (const m of game.marks) {
    const age = now - m.at;
    if (age > 750) continue;
    const alpha = 1 - age / 750;
    const s = 13 + age / 60;
    ctx.strokeStyle = `rgba(214,69,65,${alpha})`;
    ctx.lineWidth = 5;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(m.x - s, m.y - s); ctx.lineTo(m.x + s, m.y + s);
    ctx.moveTo(m.x + s, m.y - s); ctx.lineTo(m.x - s, m.y + s);
    ctx.stroke();
  }
  // Sparks from a find, mirrored faintly on the other panel.
  const sparkColors = ['#ffd95e', '#2e9e5b', '#ef7fa8'];
  for (const s of game.sparks) {
    const age = (now - s.at) / 1000;
    if (age > 0.75) continue;
    const px = s.x + s.vx * age;
    const py = s.y + s.vy * age + 130 * age * age;
    const alpha = (s.panel === panel ? 1 : 0.45) * (1 - age / 0.75);
    ctx.globalAlpha = alpha;
    star(ctx, px, py, 6.5 - age * 4, sparkColors[s.hue]);
    ctx.globalAlpha = 1;
  }
  // Floating score text on the panel that was clicked.
  for (const p of game.pops) {
    if (p.panel !== panel) continue;
    const age = now - p.at;
    if (age > 1300) continue;
    const rise = age / 26;
    ctx.globalAlpha = Math.min(1, (1300 - age) / 420);
    text(ctx, p.text, p.x, p.y - rise, 23, p.color, 'center', 800, SANS);
    ctx.globalAlpha = 1;
  }
  if (game.lens && game.screen === 'playing' && game.mouse.panel === panel) {
    drawLens(ctx, game, panel, now);
  }
}

function ring(ctx, x, y, r, color, width) {
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.strokeStyle = 'rgba(255,255,255,0.9)';
  ctx.lineWidth = width + 3.4;
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.strokeStyle = color;
  ctx.lineWidth = width;
  ctx.stroke();
}

function drawLens(ctx, game, panel, now) {
  // The lens is drawn inside the panel's translated space, so it follows
  // the mouse in scene coordinates, not view coordinates.
  const x = game.mouse.sceneX ?? 0;
  const y = game.mouse.sceneY ?? 0;
  const R = RULES.lensRadius;
  const zoom = RULES.lensZoom;
  ctx.save();
  ctx.beginPath();
  ctx.arc(x, y, R, 0, Math.PI * 2);
  ctx.clip();
  ctx.translate(x, y);
  ctx.scale(zoom, zoom);
  ctx.translate(-x, -y);
  sceneOf(game).draw(ctx, panel, now / 1000);
  // Rings stay visible through the glass.
  sceneOf(game).diffs.forEach((d, i) => {
    if (game.found.has(i)) ring(ctx, d.x, d.y, d.r + 9, PALETTE.good, 3.4);
  });
  ctx.restore();
  ctx.beginPath();
  ctx.arc(x, y, R, 0, Math.PI * 2);
  ctx.strokeStyle = '#f2a541';
  ctx.lineWidth = 7;
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(x, y, R + 5, 0, Math.PI * 2);
  ctx.strokeStyle = 'rgba(43,33,53,0.65)';
  ctx.lineWidth = 2.4;
  ctx.stroke();
  line(ctx, x + R * 0.72, y + R * 0.72, x + R * 1.24, y + R * 1.24, '#8a5a33', 15);
  ell(ctx, x - R * 0.36, y - R * 0.44, R * 0.34, R * 0.16, 'rgba(255,255,255,0.28)', -0.6);
}

function drawBottomBar(ctx, game, now) {
  if (game.screen !== 'playing') return;
  const midX = 640;
  if (game.message && now < game.messageUntil) {
    text(ctx, game.message, midX, 680, 21, PALETTE.paper, 'center', 600, SERIF);
  } else if (game.screen === 'playing') {
    text(ctx, 'Click either picture where they differ', midX, 680, 19, '#cbb8dd', 'center', 500, SERIF);
  }
  const bits = [];
  if (game.streak >= 1 && game.screen === 'playing') bits.push(`streak x${game.streak + 1}`);
  bits.push(`mistakes ${game.mistakes}`);
  if (isMuted()) bits.push('muted (M)');
  text(ctx, bits.join('  ·  '), midX, 652, 14.5, '#a68fc0', 'center', 600, SANS);
}

function drawButtons(ctx, game, now) {
  const onCard = game.screen === 'paused' || game.screen === 'cleared' || game.screen === 'failed';
  for (const b of getButtons(game)) {
    const hover = game.mouse.x >= b.x && game.mouse.x <= b.x + b.w
      && game.mouse.y >= b.y && game.mouse.y <= b.y + b.h;
    // Buttons on the cream overlay card are solid teal; the bottom bar
    // buttons are glassy on the dark backdrop.
    const fill = !b.enabled ? 'rgba(253,246,233,0.10)'
      : b.active ? PALETTE.amber
      : onCard ? (hover ? PALETTE.tealDark : PALETTE.teal)
      : hover ? PALETTE.teal : 'rgba(253,246,233,0.14)';
    fillRR(ctx, b.x, b.y, b.w, b.h, 14, fill);
    ctx.strokeStyle = b.active ? '#c97e1e' : onCard ? PALETTE.tealDark : 'rgba(253,246,233,0.35)';
    ctx.lineWidth = 1.8;
    rr(ctx, b.x, b.y, b.w, b.h, 14);
    ctx.stroke();
    text(ctx, b.label, b.x + b.w / 2, b.y + b.h / 2 + 1, 18,
      !b.enabled ? '#8d7ba6' : b.active ? '#4a2c08' : '#ffffff', 'center', 700, SANS);
  }
}

function drawMenu(ctx, game, now) {
  text(ctx, 'Almost Identical', 640, 74, 64, PALETTE.paper, 'center', 700, SERIF);
  text(ctx, 'Six scenes, each painted twice — with a few quiet lies in the twin.', 640, 124, 21, '#d9c8ec', 'center', 500, SERIF);
  const starsTotal = totalStars(game);
  text(ctx, `★ ${starsTotal} of ${LEVELS.length * 3} stars   ·   click a scene to play   ·   M ${isMuted() ? 'unmutes' : 'mutes'}`, 640, 162, 16.5, '#ffd95e', 'center', 700, SANS);
  for (const card of menuCards()) drawCard(ctx, game, card, now);
  text(ctx, 'How to play: click either picture where the two differ. A wrong click costs 5 seconds. Hints cost points and time; the lens (Z) magnifies.',
    640, 652, 17.5, '#cbb8dd', 'center', 500, SERIF);
  text(ctx, 'Find them fast in a row to build a streak. Clear a scene to unlock the next — the differences get sneakier.',
    640, 682, 17.5, '#cbb8dd', 'center', 500, SERIF);
}

function drawCard(ctx, game, card, now) {
  const level = LEVELS[card.index];
  const scene = SCENES[card.index];
  const locked = card.index >= game.progress.unlocked;
  const hover = !locked && game.mouse.x >= card.x && game.mouse.x <= card.x + card.w
    && game.mouse.y >= card.y && game.mouse.y <= card.y + card.h;
  ctx.save();
  ctx.shadowColor = 'rgba(0,0,0,0.4)';
  ctx.shadowBlur = hover ? 26 : 14;
  ctx.shadowOffsetY = hover ? 10 : 6;
  fillRR(ctx, card.x, card.y, card.w, card.h, 18, hover ? '#fffaf0' : PALETTE.paper);
  ctx.restore();
  // Thumbnail: the real scene, painted small.
  const thumbW = 172;
  const thumbH = Math.round(thumbW * SCENE_H / SCENE_W);
  ctx.save();
  rr(ctx, card.x + 14, card.y + 14, thumbW, thumbH, 12);
  ctx.clip();
  ctx.translate(card.x + 14, card.y + 14);
  ctx.scale(thumbW / SCENE_W, thumbW / SCENE_W);
  scene.draw(ctx, 0, now / 1000);
  ctx.restore();
  ctx.strokeStyle = 'rgba(43,33,53,0.25)';
  ctx.lineWidth = 2;
  rr(ctx, card.x + 14, card.y + 14, thumbW, thumbH, 12);
  ctx.stroke();
  const tx = card.x + 202;
  text(ctx, level.place.toUpperCase(), tx, card.y + 34, 12, PALETTE.coral, 'left', 800, SANS);
  wrapTitle(ctx, level.name, tx, card.y + 62, 178);
  text(ctx, `${scene.diffs.length} differences · ${level.seconds}s`, tx, card.y + 118, 15.5, '#6b5a7d', 'left', 600, SANS);
  const earned = game.progress.stars[level.id] || 0;
  for (let i = 0; i < 3; i++) {
    star(ctx, tx + 14 + i * 32, card.y + 148, 13, i < earned ? '#f2a541' : '#ddd2c2');
  }
  const best = game.progress.best[level.id];
  if (best) text(ctx, `best ${best}`, tx + 108, card.y + 149, 15, '#6b5a7d', 'left', 700, SANS);
  if (locked) {
    fillRR(ctx, card.x, card.y, card.w, card.h, 18, 'rgba(29,21,48,0.62)');
    // Padlock.
    const lx = card.x + card.w / 2;
    const ly = card.y + card.h / 2 - 8;
    ctx.strokeStyle = '#fdf6e9';
    ctx.lineWidth = 6;
    ctx.beginPath();
    ctx.arc(lx, ly - 12, 15, Math.PI, 0);
    ctx.stroke();
    fillRR(ctx, lx - 23, ly - 12, 46, 38, 8, '#fdf6e9');
    circ(ctx, lx, ly + 4, 6, '#2e2140');
    line(ctx, lx, ly + 8, lx, ly + 17, '#2e2140', 5);
    text(ctx, 'Clear the scene before to unlock', lx, ly + 52, 16, '#fdf6e9', 'center', 600, SERIF);
  }
}

function wrapTitle(ctx, title, x, y, maxWidth) {
  ctx.font = `700 21px ${SERIF}`;
  const words = title.split(' ');
  const lines = [];
  let current = '';
  for (const w of words) {
    const trial = current ? `${current} ${w}` : w;
    if (ctx.measureText(trial).width > maxWidth && current) {
      lines.push(current);
      current = w;
    } else current = trial;
  }
  if (current) lines.push(current);
  lines.slice(0, 2).forEach((ln, i) => {
    text(ctx, ln, x, y + i * 26, 21, PALETTE.ink, 'left', 700, SERIF);
  });
}

function overlayPanel(ctx, w, h) {
  ctx.fillStyle = 'rgba(20,14,34,0.66)';
  ctx.fillRect(0, 0, VIEW_W, VIEW_H);
  const x = (VIEW_W - w) / 2;
  const y = (VIEW_H - h) / 2;
  ctx.save();
  ctx.shadowColor = 'rgba(0,0,0,0.5)';
  ctx.shadowBlur = 34;
  ctx.shadowOffsetY = 12;
  fillRR(ctx, x, y, w, h, 24, PALETTE.paper);
  ctx.restore();
  return { x, y };
}

function drawPaused(ctx, game) {
  const { y } = overlayPanel(ctx, 440, 400);
  text(ctx, 'Paused', 640, y + 62, 44, PALETTE.ink, 'center', 700, SERIF);
  text(ctx, `${levelOf(game).name} · ${remaining(game)} to find · the clock is stopped`,
    640, y + 108, 17, '#6b5a7d', 'center', 500, SERIF);
}

function drawCleared(ctx, game, now) {
  const r = game.result;
  const last = game.levelIndex >= LEVELS.length - 1;
  const { y } = overlayPanel(ctx, 520, 560);
  text(ctx, last ? 'Every scene cleared!' : 'Scene cleared!', 640, y + 58, 42, PALETTE.ink, 'center', 700, SERIF);
  text(ctx, levelOf(game).name, 640, y + 98, 19, '#6b5a7d', 'center', 500, SERIF);
  // Stars pop in one by one.
  for (let i = 0; i < 3; i++) {
    const age = now - (game.clearedAt || now);
    const shown = age > 260 + i * 320;
    const scale = shown ? Math.min(1, (age - 260 - i * 320) / 220) : 0;
    const rStar = (i === 1 ? 44 : 34) * (0.4 + 0.6 * scale);
    star(ctx, 640 + (i - 1) * 104, y + 168 - (i === 1 ? 10 : 0), rStar,
      i < r.stars ? '#f2a541' : '#ddd2c2');
  }
  const rows = [
    ['Time', `${r.secondsUsed}s of ${levelOf(game).seconds}s`],
    ['Time bonus', `+${r.timeBonus}`],
    ['Mistakes', String(r.mistakes)],
    ['Hints used', String(r.hintsUsed)],
    ['Score', String(r.score)],
  ];
  rows.forEach(([k, v], i) => {
    const ry = y + 238 + i * 40;
    text(ctx, k, 486, ry, 19, '#6b5a7d', 'left', 600, SANS);
    text(ctx, v, 794, ry, 20, PALETTE.ink, 'right', 800, SANS);
    if (i < rows.length - 1) line(ctx, 486, ry + 20, 794, ry + 20, 'rgba(43,33,53,0.12)', 1.6);
  });
  if (last) {
    text(ctx, `★ ${totalStars(game)} of ${LEVELS.length * 3} stars across the whole trail`,
      640, y + 452, 17, PALETTE.coral, 'center', 700, SANS);
  }
}

function drawFailed(ctx, game) {
  const r = game.result;
  const { y } = overlayPanel(ctx, 560, 560);
  text(ctx, 'Out of time', 640, y + 58, 42, PALETTE.ink, 'center', 700, SERIF);
  text(ctx, `${game.found.size} of ${sceneOf(game).diffs.length} found in ${levelOf(game).name}.`,
    640, y + 100, 18, '#6b5a7d', 'center', 500, SERIF);
  text(ctx, 'The ones that got away (ringed in red behind this card):',
    640, y + 138, 16.5, '#6b5a7d', 'center', 600, SANS);
  r.missed.slice(0, 7).forEach((label, i) => {
    text(ctx, `·  ${label}`, 640, y + 176 + i * 34, 18.5, PALETTE.ink, 'center', 500, SERIF);
  });
  text(ctx, `Score ${r.score} · mistakes ${r.mistakes} · hints used ${r.hintsUsed}`,
    640, y + 176 + Math.min(7, r.missed.length) * 34 + 14, 16.5, '#6b5a7d', 'center', 600, SANS);
}
