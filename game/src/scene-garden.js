// Scene 3 — The Garden Party (6 differences).
// Variant 0 original, variant 1 twin; each `if (twin)` is one change.

import { vgrad, fillRR, circle, ellipse, poly, line, glow, speckle, vignette, heart } from './art.js';

export const DIFFS = [
  { x: 96, y: 120, r: 28, label: 'a balloon in the bunch' },
  { x: 400, y: 188, r: 34, label: 'stripes on the bunting' },
  { x: 288, y: 238, r: 24, label: 'the cherry on the cake' },
  { x: 452, y: 196, r: 26, label: "spots on the butterfly's wings" },
  { x: 140, y: 398, r: 26, label: 'a flower in the bed' },
  { x: 486, y: 392, r: 26, label: "the dog's bandana" },
];

const BUNTING = ['#c65b39', '#d9a441', '#5d8a6b', '#7a6ba8', '#d96b8a', '#4a7a9a'];

function bunting(ctx, x1, y1, x2, y2, sag, twin, striped) {
  ctx.strokeStyle = '#6e5638';
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.quadraticCurveTo((x1 + x2) / 2, Math.max(y1, y2) + sag, x2, y2);
  ctx.stroke();
  const n = 9;
  for (let i = 0; i < n; i++) {
    const t = (i + 0.5) / n;
    const mt = 1 - t;
    const x = mt * mt * x1 + 2 * mt * t * ((x1 + x2) / 2) + t * t * x2;
    const y = mt * mt * y1 + 2 * mt * t * (Math.max(y1, y2) + sag) + t * t * y2;
    const color = BUNTING[i % BUNTING.length];
    poly(ctx, [[x - 15, y], [x + 15, y], [x, y + 34]], color);
    if (striped && !twin) {
      poly(ctx, [[x - 9, y + 11], [x + 9, y + 11], [x, y + 28]], 'rgba(255,250,235,0.85)');
    }
  }
}

function balloon(ctx, x, y, color) {
  ellipse(ctx, x, y, 26, 32, color);
  ellipse(ctx, x - 9, y - 12, 8, 13, 'rgba(255,255,255,0.45)', -0.4);
  poly(ctx, [[x - 5, y + 31], [x + 5, y + 31], [x, y + 40]], color);
}

function flower(ctx, x, y, petal, s = 1) {
  line(ctx, x, y + 26 * s, x, y, '#4a7a3a', 3);
  ellipse(ctx, x - 8 * s, y + 16 * s, 8 * s, 4 * s, '#5d8a4a', -0.6);
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2;
    circle(ctx, x + Math.cos(a) * 9 * s, y + Math.sin(a) * 9 * s, 7 * s, petal);
  }
  circle(ctx, x, y, 6 * s, '#f4c542');
}

function tree(ctx, x, y, s) {
  poly(ctx, [[x - 12 * s, y], [x + 12 * s, y], [x + 6 * s, y - 90 * s], [x - 6 * s, y - 90 * s]], '#6e4a2f');
  circle(ctx, x, y - 130 * s, 58 * s, '#4a7a3a');
  circle(ctx, x - 44 * s, y - 104 * s, 40 * s, '#5d8a4a');
  circle(ctx, x + 44 * s, y - 104 * s, 40 * s, '#558244');
  circle(ctx, x - 18 * s, y - 152 * s, 36 * s, '#6b9a55');
  for (let i = 0; i < 8; i++) {
    circle(ctx, x - 40 * s + (i % 4) * 26 * s, y - 150 * s + Math.floor(i / 4) * 42 * s, 5 * s, '#c63a2e');
  }
}

function cake(ctx, twin) {
  // Table with cloth, then the three-tier cake.
  poly(ctx, [[196, 356], [384, 356], [366, 430], [214, 430]], '#fdf6e3');
  for (let i = 0; i < 6; i++) {
    line(ctx, 216 + i * 30, 360, 226 + i * 26, 426, 'rgba(201,154,60,0.35)', 4);
  }
  fillRR(ctx, 188, 344, 204, 14, 5, '#e8d9bc');
  ellipse(ctx, 290, 346, 72, 10, '#d8c8a8');
  fillRR(ctx, 228, 306, 124, 38, 8, '#f2c8d8');
  fillRR(ctx, 228, 306, 124, 14, 7, '#fdf0f4');
  fillRR(ctx, 244, 272, 92, 36, 8, '#f7dcc8');
  fillRR(ctx, 244, 272, 92, 13, 6, '#fff4e6');
  fillRR(ctx, 260, 242, 60, 32, 8, '#c8e0d0');
  fillRR(ctx, 260, 242, 60, 12, 6, '#eef6ee');
  for (let i = 0; i < 7; i++) circle(ctx, 240 + i * 17, 322, 4, BUNTING[i % BUNTING.length]);
  for (let i = 0; i < 5; i++) circle(ctx, 256 + i * 17, 289, 3.5, BUNTING[(i + 2) % BUNTING.length]);
  // The cherry on top — gone in the twin.
  if (!twin) {
    line(ctx, 290, 240, 298, 224, '#4a6b3a', 2.5);
    circle(ctx, 288, 238, 10, '#c62e3e');
    circle(ctx, 284, 234, 3.5, 'rgba(255,255,255,0.7)');
  } else {
    ellipse(ctx, 290, 242, 12, 5, '#fdf6e3');
  }
  // Cups and a teapot beside the cake.
  fillRR(ctx, 206, 326, 22, 16, 4, '#7a6ba8');
  fillRR(ctx, 356, 326, 22, 16, 4, '#4a7a9a');
  ellipse(ctx, 338, 330, 17, 13, '#c65b39');
  poly(ctx, [[322, 326], [306, 318], [322, 336]], '#c65b39');
  circle(ctx, 338, 315, 5, '#a44a2e');
}

function dog(ctx, twin) {
  // A small party dog sitting by the table.
  ellipse(ctx, 486, 414, 34, 24, '#e8dcc8');
  ellipse(ctx, 462, 392, 20, 24, '#f2e8d4');
  circle(ctx, 452, 366, 21, '#f2e8d4');
  ellipse(ctx, 436, 362, 8, 16, '#c98a5a', 0.3);
  ellipse(ctx, 468, 360, 8, 15, '#e8dcc8', -0.3);
  circle(ctx, 446, 364, 3, '#2b2118');
  circle(ctx, 460, 364, 3, '#2b2118');
  ellipse(ctx, 453, 374, 5, 4, '#2b2118');
  line(ctx, 453, 378, 453, 384, '#8a7a68', 2);
  ellipse(ctx, 458, 386, 6, 4, '#e88aa0');
  // Bandana: spotted red, or plain blue in the twin.
  poly(ctx, [[434, 384], [474, 384], [454, 414]], twin ? '#4a7a9a' : '#c63a2e');
  if (!twin) {
    circle(ctx, 446, 392, 3, '#fdf6e3');
    circle(ctx, 462, 392, 3, '#fdf6e3');
    circle(ctx, 454, 402, 3, '#fdf6e3');
  }
  ellipse(ctx, 446, 436, 13, 6, '#e8dcc8');
  ellipse(ctx, 500, 436, 13, 6, '#e8dcc8');
  ctx.strokeStyle = '#e8dcc8';
  ctx.lineWidth = 9;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(516, 408);
  ctx.quadraticCurveTo(542, 392, 538, 366);
  ctx.stroke();
  circle(ctx, 490, 404, 9, '#c98a5a');
}

function butterfly(ctx, twin) {
  const x = 452;
  const y = 196;
  ellipse(ctx, x - 20, y - 12, 22, 14, '#7a6ba8', -0.5);
  ellipse(ctx, x + 20, y - 12, 22, 14, '#7a6ba8', 0.5);
  ellipse(ctx, x - 16, y + 12, 17, 11, '#9a8ac8', 0.5);
  ellipse(ctx, x + 16, y + 12, 17, 11, '#9a8ac8', -0.5);
  if (!twin) {
    circle(ctx, x - 24, y - 14, 5, '#fdf6e3');
    circle(ctx, x + 24, y - 14, 5, '#fdf6e3');
    circle(ctx, x - 14, y + 12, 4, '#f4c542');
    circle(ctx, x + 14, y + 12, 4, '#f4c542');
  }
  ellipse(ctx, x, y, 5, 18, '#3a2e4a');
  circle(ctx, x, y - 20, 6, '#3a2e4a');
  ctx.strokeStyle = '#3a2e4a';
  ctx.lineWidth = 2;
  ctx.beginPath(); ctx.moveTo(x, y - 24); ctx.quadraticCurveTo(x - 12, y - 38, x - 18, y - 36); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(x, y - 24); ctx.quadraticCurveTo(x + 12, y - 38, x + 18, y - 36); ctx.stroke();
}

export function draw(ctx, twin) {
  vgrad(ctx, 0, 0, 580, 300, [[0, '#a8d8e8'], [1, '#e8f2d8']]);
  glow(ctx, 520, 56, 70, 'rgba(255,220,120,0.6)');
  circle(ctx, 520, 56, 26, '#ffd968');
  ellipse(ctx, 150, 58, 52, 15, 'rgba(255,255,255,0.9)');
  ellipse(ctx, 360, 42, 42, 12, 'rgba(255,255,255,0.85)');
  // Lawn with mowing stripes.
  vgrad(ctx, 0, 286, 580, 174, [[0, '#7ab05d'], [1, '#558244']]);
  for (let i = 0; i < 6; i++) {
    if (i % 2 === 0) continue;
    ctx.fillStyle = 'rgba(255,255,255,0.07)';
    poly(ctx, [[i * 100, 286], [i * 100 + 100, 286], [i * 100 + 130, 460], [i * 100 - 30, 460]], 'rgba(255,255,255,0.07)');
  }
  tree(ctx, 66, 316, 0.95);
  tree(ctx, 528, 306, 0.8);
  // Bunting strung between the trees; stripes vanish in the twin.
  bunting(ctx, 84, 196, 322, 58, 54, twin, false);
  bunting(ctx, 322, 58, 512, 200, 54, twin, true);
  // Balloon bunch tied to a chair; one balloon changes colour.
  line(ctx, 96, 156, 118, 268, '#8a7a68', 2);
  line(ctx, 58, 178, 118, 268, '#8a7a68', 2);
  line(ctx, 134, 182, 118, 268, '#8a7a68', 2);
  balloon(ctx, 58, 146, '#d96b8a');
  balloon(ctx, 134, 150, '#4a7a9a');
  balloon(ctx, 96, 120, twin ? '#5d8a6b' : '#d9a441');
  // Garden chairs and a parasol.
  fillRR(ctx, 104, 268, 10, 66, 4, '#fdf6e3');
  fillRR(ctx, 128, 268, 10, 66, 4, '#fdf6e3');
  fillRR(ctx, 98, 322, 48, 10, 4, '#e8dcc2');
  line(ctx, 106, 332, 102, 372, '#c9b896', 5);
  line(ctx, 140, 332, 144, 372, '#c9b896', 5);
  line(ctx, 412, 352, 412, 196, '#8a6544', 5);
  poly(ctx, [[322, 208], [412, 146], [502, 208], [457, 196], [412, 208], [367, 196]], '#e88aa0');
  poly(ctx, [[367, 196], [412, 146], [412, 208]], '#f2b8c8');
  poly(ctx, [[412, 146], [457, 196], [412, 208]], '#f2b8c8');
  cake(ctx, twin);
  butterfly(ctx, twin);
  dog(ctx, twin);
  // Flower beds along the bottom; one bloom changes colour.
  ellipse(ctx, 140, 438, 130, 26, '#4a6b3a');
  ellipse(ctx, 470, 446, 110, 20, '#4a6b3a');
  flower(ctx, 64, 404, '#d96b8a');
  flower(ctx, 104, 416, '#f2e4c8', 0.9);
  flower(ctx, 140, 398, twin ? '#7a6ba8' : '#e86a4a', 1.15);
  flower(ctx, 182, 414, '#d9a441', 0.95);
  flower(ctx, 222, 404, '#e88aa0', 0.9);
  flower(ctx, 404, 424, '#f2e4c8', 0.85);
  flower(ctx, 552, 420, '#d96b8a', 0.9);
  heart(ctx, 250, 120, 9, 'rgba(198,91,57,0.5)');
  speckle(ctx, 580, 460, 4242, 460, '#2e4a22', 0.05);
  vignette(ctx, 580, 460, 0.12);
}
