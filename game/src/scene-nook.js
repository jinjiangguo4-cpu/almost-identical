// Scene 1 — The Reading Nook (5 differences).
// Painted twice: variant 0 is the original, variant 1 the twin.
// Each `if (twin)` below is one quiet change, listed in DIFFS.

import { vgrad, fillRR, circle, ellipse, poly, line, glow, speckle, vignette, rr } from './art.js';

export const DIFFS = [
  { x: 150, y: 104, r: 30, label: 'the sun over the sea' },
  { x: 92, y: 236, r: 24, label: 'the flower on the sill' },
  { x: 312, y: 96, r: 34, label: 'the wall clock hands' },
  { x: 472, y: 152, r: 26, label: 'a book on the top shelf' },
  { x: 322, y: 362, r: 30, label: "the cat's patch" },
];

function bookRow(ctx, x, y, twin, highlight) {
  const colors = ['#a44a3a', '#3e6b7e', '#c99a3c', '#5d7a4a', '#7a4a6b', '#b56b45', '#46617a'];
  let bx = x;
  for (let i = 0; i < colors.length; i++) {
    const w = 13 + ((i * 5) % 6);
    const h = 52 + ((i * 11) % 14);
    let color = colors[i];
    if (highlight && i === 3) color = twin ? '#8a3b5e' : '#5d7a4a';
    fillRR(ctx, bx, y - h, w, h, 2, color);
    ctx.fillStyle = 'rgba(255,244,214,0.75)';
    ctx.fillRect(bx + 3, y - h + 8, w - 6, 3);
    ctx.fillRect(bx + 3, y - h + 15, w - 6, 2);
    bx += w + 3;
  }
  return bx;
}

function drawWindow(ctx, twin) {
  // Frame and the little seascape beyond the glass.
  fillRR(ctx, 34, 44, 196, 226, 8, '#6e4a2f');
  fillRR(ctx, 44, 54, 176, 206, 4, '#bfe0e8');
  vgrad(ctx, 44, 54, 176, 120, [[0, '#a8d4e6'], [1, '#e8f0d8']]);
  if (!twin) {
    glow(ctx, 150, 104, 52, 'rgba(255,214,110,0.55)');
    circle(ctx, 150, 104, 24, '#f4c542');
    circle(ctx, 150, 104, 19, '#ffd968');
  } else {
    ellipse(ctx, 150, 100, 34, 13, 'rgba(255,255,255,0.9)');
    ellipse(ctx, 128, 106, 24, 10, 'rgba(255,255,255,0.85)');
  }
  ellipse(ctx, 84, 84, 26, 10, 'rgba(255,255,255,0.85)');
  ellipse(ctx, 196, 76, 20, 8, 'rgba(255,255,255,0.8)');
  // Sea with two sailboats.
  vgrad(ctx, 44, 168, 176, 92, [[0, '#5d94a8'], [1, '#3e6b7e']]);
  for (let i = 0; i < 7; i++) {
    line(ctx, 58 + i * 22, 188 + (i % 3) * 18, 76 + i * 22, 188 + (i % 3) * 18, 'rgba(255,255,255,0.5)', 2);
  }
  poly(ctx, [[96, 196], [96, 168], [116, 196]], '#fdf6e3');
  poly(ctx, [[92, 196], [92, 176], [78, 196]], '#e8d9bc');
  poly(ctx, [[78, 200], [118, 200], [110, 210], [86, 210]], '#7a4a2f');
  poly(ctx, [[176, 222], [176, 200], [192, 222]], '#fdf6e3');
  poly(ctx, [[166, 226], [198, 226], [192, 234], [172, 234]], '#5d4030');
  // Mullions and curtains.
  ctx.fillStyle = '#6e4a2f';
  ctx.fillRect(128, 54, 8, 206);
  ctx.fillRect(44, 150, 176, 8);
  poly(ctx, [[34, 44], [76, 44], [62, 190], [40, 250], [34, 250]], '#b56b45');
  poly(ctx, [[230, 44], [188, 44], [202, 190], [224, 250], [230, 250]], '#b56b45');
  for (let i = 0; i < 4; i++) {
    line(ctx, 48 + i * 6, 52, 44 + i * 5, 238, 'rgba(90,45,25,0.35)', 3);
    line(ctx, 216 - i * 6, 52, 220 - i * 5, 238, 'rgba(90,45,25,0.35)', 3);
  }
  // Sill, and the flower pot that changes.
  fillRR(ctx, 28, 268, 208, 12, 3, '#7d5636');
  poly(ctx, [[76, 268], [108, 268], [102, 240], [82, 240]], '#a44a3a');
  ctx.fillStyle = '#8a3b2e';
  ctx.fillRect(78, 236, 28, 7);
  line(ctx, 92, 238, 92, 214, '#4a6b3a', 3);
  ellipse(ctx, 80, 226, 9, 5, '#5d7a4a', -0.6);
  ellipse(ctx, 104, 222, 9, 5, '#5d7a4a', 0.6);
  const petal = twin ? '#e8e3f2' : '#d96b8a';
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2;
    circle(ctx, 92 + Math.cos(a) * 10, 208 + Math.sin(a) * 10, 8, petal);
  }
  circle(ctx, 92, 208, 7, '#f4c542');
  // A second, smaller pot that never changes.
  poly(ctx, [[168, 268], [194, 268], [189, 246], [173, 246]], '#3e6b7e');
  for (let i = 0; i < 5; i++) {
    const a = -Math.PI / 2 + (i - 2) * 0.45;
    line(ctx, 181, 246, 181 + Math.cos(a) * 20, 246 + Math.sin(a) * 20, '#5d7a4a', 3);
    circle(ctx, 181 + Math.cos(a) * 22, 246 + Math.sin(a) * 22, 4, '#7a9a5d');
  }
}

function drawClock(ctx, twin) {
  circle(ctx, 312, 96, 40, '#6e4a2f');
  circle(ctx, 312, 96, 34, '#fdf6e3');
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2;
    const big = i % 3 === 0;
    circle(ctx, 312 + Math.cos(a) * 27, 96 + Math.sin(a) * 27, big ? 3 : 1.6, '#6e4a2f');
  }
  const hourA = twin ? -0.5 : -2.2;   // twin reads a different hour
  const minA = twin ? 2.6 : 0.7;
  line(ctx, 312, 96, 312 + Math.cos(hourA) * 17, 96 + Math.sin(hourA) * 17, '#2b2118', 5);
  line(ctx, 312, 96, 312 + Math.cos(minA) * 25, 96 + Math.sin(minA) * 25, '#2b2118', 3);
  circle(ctx, 312, 96, 4, '#c65b39');
}

function drawShelf(ctx, twin) {
  fillRR(ctx, 402, 60, 148, 250, 6, '#6e4a2f');
  fillRR(ctx, 410, 68, 132, 234, 3, '#54382a');
  const shelfY = [150, 226, 300];
  bookRow(ctx, 418, shelfY[0], twin, true);
  bookRow(ctx, 418, shelfY[1], twin, false);
  // Bottom shelf: stacked books, a vase, a tiny plant.
  fillRR(ctx, 420, 282, 58, 14, 2, '#3e6b7e');
  fillRR(ctx, 426, 268, 50, 14, 2, '#c99a3c');
  fillRR(ctx, 432, 254, 42, 14, 2, '#a44a3a');
  poly(ctx, [[502, 300], [528, 300], [522, 268], [508, 268]], '#7a9a8a');
  ellipse(ctx, 515, 266, 9, 4, '#5d7a6b');
  for (let i = 0; i < 3; i++) {
    line(ctx, 515, 264, 502 + i * 13, 240 - (i % 2) * 8, '#4a6b3a', 2);
    circle(ctx, 502 + i * 13, 238 - (i % 2) * 8, 5, '#d96b8a');
  }
  for (const y of shelfY) fillRR(ctx, 410, y, 132, 8, 2, '#7d5636');
}

function drawChairAndCat(ctx, twin) {
  // Armchair.
  fillRR(ctx, 238, 268, 168, 130, 26, '#7a8a5d');
  fillRR(ctx, 254, 282, 136, 104, 20, '#8a9a6b');
  fillRR(ctx, 226, 322, 44, 92, 18, '#6b7a4f');
  fillRR(ctx, 374, 322, 44, 92, 18, '#6b7a4f');
  fillRR(ctx, 262, 372, 120, 40, 14, '#97a878');
  for (let i = 0; i < 4; i++) circle(ctx, 282 + i * 28, 318, 3, 'rgba(60,70,40,0.5)');
  // Cushion with a stripe.
  fillRR(ctx, 356, 330, 52, 52, 10, '#c99a3c');
  ctx.fillStyle = '#a87c2a';
  ctx.fillRect(356, 350, 52, 8);
  // The cat, curled asleep; its patch is one of the changes.
  ellipse(ctx, 316, 384, 52, 26, '#e8e0d0');
  ellipse(ctx, 316, 378, 46, 22, '#f2ead8');
  if (!twin) ellipse(ctx, 322, 362, 20, 13, '#c98a5a', -0.3);
  circle(ctx, 272, 372, 20, '#f2ead8');
  poly(ctx, [[258, 358], [262, 340], [274, 354]], '#f2ead8');
  poly(ctx, [[276, 354], [288, 342], [290, 360]], '#f2ead8');
  poly(ctx, [[261, 354], [263, 345], [270, 352]], '#e8a8b8');
  line(ctx, 262, 372, 270, 372, '#8a7a68', 2);
  line(ctx, 278, 372, 286, 372, '#8a7a68', 2);
  circle(ctx, 274, 378, 2.5, '#d96b8a');
  // Tail wrapped round, with rings.
  ctx.strokeStyle = '#e8e0d0';
  ctx.lineWidth = 11;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.arc(322, 384, 50, 0.25, 2.2);
  ctx.stroke();
  ctx.strokeStyle = '#c98a5a';
  ctx.lineWidth = 4;
  for (const a of [0.7, 1.15, 1.6]) {
    ctx.beginPath();
    ctx.arc(322, 384, 50, a, a + 0.12);
    ctx.stroke();
  }
  // Open book resting beside the cat.
  poly(ctx, [[330, 404], [362, 396], [362, 420], [330, 426]], '#fdf6e3');
  poly(ctx, [[394, 404], [362, 396], [362, 420], [394, 426]], '#f4ead2');
  for (let i = 0; i < 3; i++) {
    line(ctx, 336, 406 + i * 6, 356, 402 + i * 6, '#b8a888', 2);
    line(ctx, 368, 402 + i * 6, 388, 406 + i * 6, '#b8a888', 2);
  }
}

function drawLampAndTable(ctx) {
  // Floor lamp with a warm shade.
  glow(ctx, 160, 330, 86, 'rgba(255,196,96,0.35)');
  line(ctx, 160, 352, 160, 440, '#54382a', 5);
  ellipse(ctx, 160, 442, 26, 6, '#54382a');
  poly(ctx, [[128, 352], [192, 352], [178, 300], [142, 300]], '#e8b84b');
  poly(ctx, [[142, 300], [178, 300], [174, 286], [146, 286]], '#d9a441');
  circle(ctx, 160, 352, 5, '#fff2c8');
  // Side table with tea and spectacles.
  fillRR(ctx, 448, 356, 96, 10, 4, '#6e4a2f');
  line(ctx, 460, 366, 454, 438, '#54382a', 6);
  line(ctx, 532, 366, 538, 438, '#54382a', 6);
  ellipse(ctx, 482, 352, 24, 6, '#e8d9bc');
  fillRR(ctx, 466, 330, 32, 22, 5, '#fdf6e3');
  ctx.strokeStyle = '#fdf6e3';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.arc(502, 341, 8, -1.2, 1.2);
  ctx.stroke();
  ellipse(ctx, 482, 331, 15, 4, '#b56b45');
  line(ctx, 476, 322, 474, 312, 'rgba(255,255,255,0.7)', 2);
  line(ctx, 488, 322, 490, 312, 'rgba(255,255,255,0.7)', 2);
  ctx.strokeStyle = '#8a6a3a';
  ctx.lineWidth = 2;
  ctx.beginPath(); ctx.arc(518, 348, 9, 0, Math.PI * 2); ctx.stroke();
  ctx.beginPath(); ctx.arc(538, 348, 9, 0, Math.PI * 2); ctx.stroke();
  line(ctx, 527, 348, 529, 348, '#8a6a3a', 2);
  // Framed print on the wall between clock and shelf.
  fillRR(ctx, 366, 150, 30, 40, 2, '#6e4a2f');
  fillRR(ctx, 370, 154, 22, 32, 1, '#dfe8d8');
  poly(ctx, [[372, 184], [381, 164], [390, 184]], '#5d7a4a');
  circle(ctx, 386, 161, 4, '#f4c542');
}

export function draw(ctx, twin) {
  vgrad(ctx, 0, 0, 580, 460, [[0, '#f2dfc0'], [0.72, '#ecd6ae'], [1, '#e2c491']]);
  // Floorboards and rug.
  ctx.fillStyle = '#b98a5e';
  ctx.fillRect(0, 404, 580, 56);
  for (let i = 0; i < 9; i++) line(ctx, i * 72, 404, i * 72 - 18, 460, 'rgba(110,74,47,0.4)', 2);
  line(ctx, 0, 404, 580, 404, '#8a6544', 3);
  ellipse(ctx, 322, 434, 190, 24, '#a44a3a');
  ellipse(ctx, 322, 434, 164, 18, '#b56b45');
  ellipse(ctx, 322, 434, 120, 12, '#c98a5a');
  // Baseboard and a hanging plant in the corner.
  ctx.fillStyle = '#d8bc8e';
  ctx.fillRect(0, 392, 580, 12);
  line(ctx, 556, 0, 556, 52, '#8a6a3a', 2.5);
  poly(ctx, [[538, 52], [574, 52], [566, 80], [546, 80]], '#3e6b7e');
  for (let i = 0; i < 6; i++) {
    const a = Math.PI * (0.15 + i * 0.14);
    line(ctx, 556, 54, 556 + Math.cos(a) * 34, 54 + Math.sin(a) * 44, '#5d7a4a', 3);
    circle(ctx, 556 + Math.cos(a) * 36, 54 + Math.sin(a) * 46, 5, '#6b9a55');
  }
  drawWindow(ctx, twin);
  drawClock(ctx, twin);
  drawShelf(ctx, twin);
  drawLampAndTable(ctx);
  drawChairAndCat(ctx, twin);
  speckle(ctx, 580, 460, 1234, 500, '#8a6a3a', 0.05);
  vignette(ctx, 580, 460, 0.13);
}
