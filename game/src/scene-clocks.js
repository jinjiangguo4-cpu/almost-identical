// Scene 6 — The Clockmaker's Wall (7 differences).
// Variant 0 original, variant 1 twin; each `if (twin)` is one change.

import { vgrad, fillRR, circle, ellipse, poly, line, glow, speckle, vignette, star } from './art.js';

export const DIFFS = [
  { x: 128, y: 128, r: 30, label: 'the small clock hands' },
  { x: 290, y: 92, r: 28, label: 'the cuckoo in its house' },
  { x: 470, y: 152, r: 26, label: 'a jar of screws' },
  { x: 180, y: 300, r: 30, label: 'the big gear metal' },
  { x: 404, y: 396, r: 28, label: 'the screwdriver on the bench' },
  { x: 512, y: 296, r: 24, label: 'the hanging key' },
  { x: 458, y: 248, r: 26, label: 'the circle on the blueprint' },
];

function clockFace(ctx, x, y, r, hourA, minA, rim, face = '#fdf6e3') {
  circle(ctx, x, y, r, rim);
  circle(ctx, x, y, r - 6, face);
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2;
    circle(ctx, x + Math.cos(a) * (r - 13), y + Math.sin(a) * (r - 13), i % 3 === 0 ? 2.6 : 1.4, '#6e5638');
  }
  line(ctx, x, y, x + Math.cos(hourA) * (r - 20), y + Math.sin(hourA) * (r - 20), '#2b2118', 4.5);
  line(ctx, x, y, x + Math.cos(minA) * (r - 12), y + Math.sin(minA) * (r - 12), '#2b2118', 3);
  circle(ctx, x, y, 3.5, '#c65b39');
}

function gear(ctx, x, y, r, teeth, color, hole) {
  ctx.fillStyle = color;
  ctx.beginPath();
  for (let i = 0; i < teeth * 2; i++) {
    const a = (i / (teeth * 2)) * Math.PI * 2;
    const rad = i % 2 === 0 ? r : r * 0.84;
    const px = x + Math.cos(a) * rad;
    const py = y + Math.sin(a) * rad;
    if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
  }
  ctx.closePath();
  ctx.fill();
  circle(ctx, x, y, r * 0.62, color);
  for (let i = 0; i < 5; i++) {
    const a = (i / 5) * Math.PI * 2 + 0.4;
    circle(ctx, x + Math.cos(a) * r * 0.42, y + Math.sin(a) * r * 0.42, r * 0.13, hole);
  }
  circle(ctx, x, y, r * 0.16, hole);
  circle(ctx, x, y, r * 0.09, '#5d4a30');
}

function cuckooHouse(ctx, twin) {
  // Little chalet clock with the bird at home, or away.
  poly(ctx, [[238, 118], [290, 62], [342, 118]], '#8a4a3a');
  poly(ctx, [[250, 112], [290, 76], [330, 112]], '#a45a44');
  fillRR(ctx, 252, 112, 76, 96, 4, '#c98a5a');
  for (let i = 0; i < 4; i++) line(ctx, 252, 132 + i * 20, 328, 132 + i * 20, 'rgba(110,70,40,0.4)', 2);
  // The cuckoo door.
  fillRR(ctx, 272, 84, 36, 40, 14, '#5d3a22');
  if (!twin) {
    ellipse(ctx, 290, 108, 13, 15, '#4a7a9a');
    circle(ctx, 290, 92, 10, '#5d8ab0');
    poly(ctx, [[298, 92], [310, 96], [298, 100]], '#d9a441');
    circle(ctx, 293, 90, 2.2, '#2b2118');
    ellipse(ctx, 282, 106, 6, 11, '#3e6b8a', 0.3);
    poly(ctx, [[278, 120], [268, 134], [284, 128]], '#3e6b8a');
  } else {
    fillRR(ctx, 276, 88, 28, 32, 10, '#3e2818');
  }
  clockFace(ctx, 290, 168, 30, -1.9, 0.4, '#6e4a2f');
  // Pendulum and pine-cone weights.
  line(ctx, 290, 208, 290, 252, '#8a6a3a', 3);
  circle(ctx, 290, 258, 10, '#d9a441');
  line(ctx, 262, 208, 262, 238, '#8a6a3a', 2);
  line(ctx, 318, 208, 318, 238, '#8a6a3a', 2);
  ellipse(ctx, 262, 250, 8, 13, '#6e4a2f');
  ellipse(ctx, 318, 250, 8, 13, '#6e4a2f');
}

function jarShelf(ctx, twin) {
  fillRR(ctx, 386, 186, 164, 10, 3, '#7d5636');
  const fills = ['#c9a86a', '#9ab0b8', '#c98a5a'];
  for (let i = 0; i < 3; i++) {
    const x = 418 + i * 52;
    fillRR(ctx, x - 19, 124, 38, 62, 7, 'rgba(226,238,240,0.9)');
    // The middle jar is full of screws, or nearly empty in the twin.
    const level = i === 1 && twin ? 168 : 138;
    fillRR(ctx, x - 15, level, 30, 182 - level, 5, fills[i]);
    for (let s = 0; s < 6; s++) {
      circle(ctx, x - 9 + (s % 3) * 9, level + 10 + Math.floor(s / 3) * 16, 3, 'rgba(70,60,45,0.55)');
    }
    fillRR(ctx, x - 20, 114, 40, 12, 4, '#8a4a3a');
    fillRR(ctx, x - 11, 152, 22, 15, 2, '#fdf6e3');
  }
}

function blueprint(ctx, twin) {
  ctx.save();
  ctx.translate(420, 262);
  ctx.rotate(-0.03);
  fillRR(ctx, -72, -52, 144, 104, 3, '#3e5a7e');
  fillRR(ctx, -66, -46, 132, 92, 2, '#46688e');
  ctx.strokeStyle = 'rgba(230,240,250,0.9)';
  ctx.lineWidth = 2;
  // Gear drawing: circles, spokes, measurements.
  ctx.beginPath(); ctx.arc(-28, 0, 30, 0, Math.PI * 2); ctx.stroke();
  ctx.beginPath(); ctx.arc(-28, 0, 20, 0, Math.PI * 2); ctx.stroke();
  ctx.beginPath(); ctx.arc(-28, 0, 7, 0, Math.PI * 2); ctx.stroke();
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2;
    line(ctx, -28 + Math.cos(a) * 7, Math.sin(a) * 7, -28 + Math.cos(a) * 30, Math.sin(a) * 30, 'rgba(230,240,250,0.7)', 1.6);
  }
  if (!twin) {
    ctx.beginPath(); ctx.arc(38, -14, 17, 0, Math.PI * 2); ctx.stroke();
    ctx.beginPath(); ctx.arc(38, -14, 6, 0, Math.PI * 2); ctx.stroke();
  }
  for (let row = 0; row < 3; row++) {
    line(ctx, 16, 16 + row * 12, 58 - row * 8, 16 + row * 12, 'rgba(230,240,250,0.75)', 2);
  }
  line(ctx, -58, 40, 58, 40, 'rgba(230,240,250,0.5)', 1.5);
  circle(ctx, -66, -46, 4, '#d9a441');
  circle(ctx, 66, -46, 4, '#d9a441');
  ctx.restore();
}

function bench(ctx, twin) {
  // Workbench with tools, a lamp and an open clock movement.
  fillRR(ctx, 36, 404, 508, 16, 4, '#7d5636');
  fillRR(ctx, 52, 420, 18, 40, 3, '#5d3e26');
  fillRR(ctx, 510, 420, 18, 40, 3, '#5d3e26');
  fillRR(ctx, 36, 436, 508, 8, 3, '#6e4a2f');
  // Desk lamp.
  glow(ctx, 96, 348, 76, 'rgba(255,206,110,0.45)');
  line(ctx, 70, 404, 96, 344, '#3e4a52', 6);
  line(ctx, 96, 344, 122, 330, '#3e4a52', 6);
  poly(ctx, [[104, 316], [142, 330], [128, 352], [98, 340]], '#3e6b5e');
  circle(ctx, 118, 342, 8, '#ffe9a8');
  ellipse(ctx, 70, 406, 24, 6, '#3e4a52');
  // Open movement: plate, gears, balance wheel.
  fillRR(ctx, 160, 356, 120, 48, 10, '#c9a86a');
  gear(ctx, 196, 380, 21, 10, '#a87c3a', '#c9a86a');
  gear(ctx, 238, 372, 15, 9, '#8a6a3a', '#c9a86a');
  ctx.strokeStyle = '#7a5a2a';
  ctx.lineWidth = 3;
  ctx.beginPath(); ctx.arc(262, 392, 11, 0, Math.PI * 2); ctx.stroke();
  line(ctx, 251, 392, 273, 392, '#7a5a2a', 2.5);
  circle(ctx, 262, 392, 3, '#c62e4a');
  // Magnifier on a stand.
  ctx.strokeStyle = '#5d4a30';
  ctx.lineWidth = 5;
  ctx.beginPath(); ctx.arc(316, 362, 24, 0, Math.PI * 2); ctx.stroke();
  ctx.fillStyle = 'rgba(214,236,238,0.35)';
  ctx.beginPath(); ctx.arc(316, 362, 22, 0, Math.PI * 2); ctx.fill();
  line(ctx, 334, 380, 352, 402, '#5d4a30', 7);
  // Screwdriver — present, or tidied away in the twin.
  if (!twin) {
    ctx.save();
    ctx.translate(404, 396);
    ctx.rotate(-0.12);
    fillRR(ctx, -38, -7, 44, 14, 7, '#c63a2e');
    fillRR(ctx, 6, -3, 40, 6, 3, '#b8c0c8');
    poly(ctx, [[46, -3], [56, 0], [46, 3]], '#9aa4ae');
    ctx.restore();
  }
  // Scattered screws and a pocket watch.
  for (let i = 0; i < 5; i++) {
    circle(ctx, 452 + (i % 3) * 16, 390 + Math.floor(i / 3) * 14, 3.5, '#b8c0c8');
    line(ctx, 449 + (i % 3) * 16, 390 + Math.floor(i / 3) * 14, 455 + (i % 3) * 16, 390 + Math.floor(i / 3) * 14, '#7a848e', 1.6);
  }
  circle(ctx, 516, 388, 17, '#d9a441');
  circle(ctx, 516, 388, 13, '#fdf6e3');
  line(ctx, 516, 388, 510, 380, '#2b2118', 2.5);
  line(ctx, 516, 388, 523, 384, '#2b2118', 2);
  ctx.strokeStyle = '#b57e2a';
  ctx.lineWidth = 2.5;
  ctx.beginPath(); ctx.arc(516, 366, 6, 0, Math.PI * 2); ctx.stroke();
}

export function draw(ctx, twin) {
  vgrad(ctx, 0, 0, 580, 460, [[0, '#e8d3ae'], [0.75, '#dec298'], [1, '#cfa978']]);
  // Wallpaper stripes.
  for (let i = 0; i < 12; i++) {
    if (i % 2 === 0) continue;
    ctx.fillStyle = 'rgba(160,120,70,0.12)';
    ctx.fillRect(i * 50, 0, 25, 404);
  }
  // Grandfather clock at the left edge.
  fillRR(ctx, 22, 40, 64, 364, 8, '#5d3e26');
  fillRR(ctx, 30, 48, 48, 348, 5, '#6e4a2f');
  clockFace(ctx, 54, 92, 27, -2.6, 1.1, '#8a6544');
  fillRR(ctx, 38, 132, 32, 150, 4, 'rgba(40,28,18,0.55)');
  line(ctx, 54, 140, 54, 240, '#c9a86a', 3);
  circle(ctx, 54, 250, 12, '#d9a441');
  fillRR(ctx, 34, 300, 40, 84, 4, '#54382a');
  circle(ctx, 66, 342, 4, '#d9a441');
  // Small round clock whose hands move in the twin.
  clockFace(ctx, 128, 128, 34, twin ? 0.6 : -2.0, twin ? -1.4 : 0.9, '#7a4a6b');
  // Square clock and a star clock, both honest.
  fillRR(ctx, 158, 66, 62, 62, 8, '#3e6b5e');
  fillRR(ctx, 165, 73, 48, 48, 5, '#fdf6e3');
  line(ctx, 189, 97, 178, 84, '#2b2118', 4);
  line(ctx, 189, 97, 202, 90, '#2b2118', 3);
  circle(ctx, 189, 97, 3.5, '#c65b39');
  star(ctx, 140, 216, 30, '#d9a441', 8);
  clockFace(ctx, 140, 216, 22, 2.4, -0.8, '#b57e2a');
  cuckooHouse(ctx, twin);
  jarShelf(ctx, twin);
  // Wall gears; the big one changes metal in the twin.
  gear(ctx, 180, 300, 42, 12, twin ? '#9ab0b8' : '#c9973f', '#e2c491');
  gear(ctx, 252, 330, 27, 10, '#a87c3a', '#e2c491');
  gear(ctx, 118, 352, 22, 9, '#8a6a3a', '#dec298');
  blueprint(ctx, twin);
  // Hanging keys on hooks; one hook is empty in the twin.
  for (let i = 0; i < 3; i++) {
    const x = 470 + i * 42;
    circle(ctx, x, 252, 4, '#5d4a30');
    if (twin && i === 1) continue;
    ctx.strokeStyle = '#b57e2a';
    ctx.lineWidth = 4;
    ctx.beginPath(); ctx.arc(x, 272, 10, 0, Math.PI * 2); ctx.stroke();
    line(ctx, x, 282, x, 316, '#b57e2a', 5);
    line(ctx, x, 306, x + 11, 306, '#b57e2a', 5);
    line(ctx, x, 316, x + 9, 316, '#b57e2a', 5);
  }
  bench(ctx, twin);
  speckle(ctx, 580, 460, 60606, 460, '#8a6a3a', 0.05);
  vignette(ctx, 580, 460, 0.14);
}
