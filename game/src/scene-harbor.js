// Scene 2 — Harbor at Dusk (5 differences).
// Variant 0 original, variant 1 twin; each `if (twin)` is one change.

import { vgrad, fillRR, circle, ellipse, poly, line, glow, speckle, vignette, star } from './art.js';

export const DIFFS = [
  { x: 492, y: 150, r: 28, label: 'a stripe on the lighthouse' },
  { x: 196, y: 268, r: 26, label: 'the star on the sail' },
  { x: 330, y: 92, r: 26, label: 'a gull in the sky' },
  { x: 96, y: 330, r: 24, label: 'the dock lantern' },
  { x: 392, y: 214, r: 24, label: 'the flag on the mast' },
];

function gull(ctx, x, y, s, color) {
  ctx.strokeStyle = color;
  ctx.lineWidth = 3;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.arc(x - s * 0.55, y, s * 0.55, Math.PI * 1.08, Math.PI * 1.92);
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(x + s * 0.55, y, s * 0.55, Math.PI * 1.08, Math.PI * 1.92);
  ctx.stroke();
}

function boat(ctx, x, y, s, hull, sail, twin, starred) {
  line(ctx, x, y, x, y - 108 * s, '#4a3423', 4);
  poly(ctx, [[x + 4, y - 104 * s], [x + 4, y - 16 * s], [x + 62 * s, y - 16 * s]], sail);
  poly(ctx, [[x - 4, y - 88 * s], [x - 4, y - 16 * s], [x - 46 * s, y - 16 * s]], '#e8dcc2');
  if (starred && !twin) star(ctx, x + 24 * s, y - 52 * s, 13 * s, '#c65b39');
  if (starred && twin) circle(ctx, x + 24 * s, y - 52 * s, 10 * s, '#3e6b7e');
  poly(ctx, [[x - 58 * s, y], [x + 70 * s, y], [x + 50 * s, y + 24 * s], [x - 38 * s, y + 24 * s]], hull);
  ctx.fillStyle = 'rgba(255,246,227,0.85)';
  ctx.fillRect(x - 58 * s, y, 128 * s, 5 * s);
  circle(ctx, x - 22 * s, y + 12 * s, 5 * s, '#fdf6e3');
  circle(ctx, x + 2 * s, y + 12 * s, 5 * s, '#fdf6e3');
  circle(ctx, x + 26 * s, y + 12 * s, 5 * s, '#fdf6e3');
}

function lantern(ctx, x, y, lit) {
  line(ctx, x, y - 44, x, y - 14, '#3a2a1c', 5);
  fillRR(ctx, x - 13, y - 16, 26, 34, 4, '#3a2a1c');
  if (lit) {
    glow(ctx, x, y + 1, 44, 'rgba(255,196,96,0.5)');
    fillRR(ctx, x - 9, y - 12, 18, 26, 3, '#ffd968');
    circle(ctx, x, y + 1, 6, '#fff6d8');
  } else {
    fillRR(ctx, x - 9, y - 12, 18, 26, 3, '#5a6a72');
    line(ctx, x - 9, y - 12, x + 9, y + 14, 'rgba(255,255,255,0.25)', 2);
  }
  poly(ctx, [[x - 16, y - 16], [x + 16, y - 16], [x, y - 30]], '#2e2015');
}

function lighthouse(ctx, twin) {
  // Rocky point and the striped tower.
  poly(ctx, [[428, 330], [580, 330], [580, 398], [452, 398], [436, 362]], '#5a4a42');
  poly(ctx, [[452, 398], [580, 398], [580, 430], [470, 430]], '#4a3c34');
  const bands = ['#fdf6e3', '#c63a2e', '#fdf6e3', '#c63a2e', '#fdf6e3'];
  for (let i = 0; i < bands.length; i++) {
    const yTop = 108 + i * 42;
    const wTop = 30 + i * 3.4;
    const wBot = 30 + (i + 1) * 3.4;
    let color = bands[i];
    if (twin && i === 1) color = '#fdf6e3'; // a red stripe quietly vanishes
    poly(ctx, [[492 - wTop / 2, yTop], [492 + wTop / 2, yTop],
               [492 + wBot / 2, yTop + 42], [492 - wBot / 2, yTop + 42]], color);
  }
  fillRR(ctx, 470, 96, 44, 14, 3, '#3a2a1c');
  glow(ctx, 492, 82, 58, 'rgba(255,220,130,0.55)');
  fillRR(ctx, 478, 66, 28, 30, 3, '#ffd968');
  ctx.fillStyle = '#3a2a1c';
  ctx.fillRect(489, 66, 5, 30);
  poly(ctx, [[472, 66], [512, 66], [492, 44]], '#8a3b2e');
  // Light beam sweeping the water.
  ctx.save();
  ctx.globalAlpha = 0.16;
  poly(ctx, [[478, 80], [180, 150], [190, 196], [478, 92]], '#ffe9a8');
  ctx.restore();
  fillRR(ctx, 484, 292, 16, 28, 6, '#3a2a1c');
  circle(ctx, 492, 232, 7, '#3e5a6b');
  circle(ctx, 492, 272, 7, '#3e5a6b');
}

export function draw(ctx, twin) {
  // Dusk sky, low sun, first stars.
  vgrad(ctx, 0, 0, 580, 300, [[0, '#3e4a7a'], [0.45, '#8a5a7a'], [0.78, '#e08a5a'], [1, '#f4b96b']]);
  glow(ctx, 250, 292, 120, 'rgba(255,180,90,0.6)');
  circle(ctx, 250, 296, 34, '#ffb45e');
  const starPts = [[60, 40], [140, 66], [210, 30], [300, 52], [380, 36], [440, 70], [96, 110], [520, 34]];
  for (const [x, y] of starPts) star(ctx, x, y, 4, 'rgba(255,246,220,0.85)', 4);
  ellipse(ctx, 120, 128, 70, 14, 'rgba(90,60,90,0.45)');
  ellipse(ctx, 400, 118, 84, 16, 'rgba(90,60,90,0.4)');
  ellipse(ctx, 268, 168, 60, 12, 'rgba(120,70,90,0.35)');
  // Gulls; the twin has one extra.
  gull(ctx, 150, 96, 20, '#2e2a3a');
  gull(ctx, 222, 70, 15, '#2e2a3a');
  gull(ctx, 428, 150, 17, '#2e2a3a');
  if (twin) gull(ctx, 330, 92, 19, '#2e2a3a');
  // Distant headland and sea.
  poly(ctx, [[0, 300], [90, 262], [190, 292], [260, 300]], '#4a4460');
  vgrad(ctx, 0, 296, 580, 164, [[0, '#7a6a8a'], [0.25, '#4a5a7e'], [1, '#2e3e5e']]);
  for (let i = 0; i < 26; i++) {
    const y = 312 + (i % 6) * 24;
    const x = 24 + ((i * 67) % 520);
    line(ctx, x, y, x + 26 + (i % 3) * 12, y, 'rgba(255,200,140,0.35)', 2.5);
  }
  // Sun path glitter.
  for (let i = 0; i < 10; i++) {
    const y = 306 + i * 15;
    const w = 18 + i * 7;
    line(ctx, 250 - w / 2 + ((i * 13) % 17) - 8, y, 250 + w / 2, y, 'rgba(255,190,100,0.55)', 3);
  }
  lighthouse(ctx, twin);
  // Boats: the starred sail and a flag that changes colour.
  boat(ctx, 172, 330, 1.05, '#8a4a3a', '#fdf6e3', twin, true);
  boat(ctx, 392, 316, 0.82, '#3e5a6b', '#f2e4c8', twin, false);
  line(ctx, 392, 232, 392, 204, '#4a3423', 3.5);
  poly(ctx, [[392, 228], [392, 206], [418, 214]], twin ? '#3f9e4d' : '#c63a2e');
  // Reflections shimmering under the hulls.
  for (const [rx, rw] of [[172, 90], [392, 70], [300, 50]]) {
    for (let i = 0; i < 3; i++) {
      line(ctx, rx - rw / 2 + i * 12, 362 + i * 12, rx + rw / 2 - i * 10, 362 + i * 12,
        'rgba(255,200,140,0.28)', 3);
    }
  }
  boat(ctx, 300, 392, 0.6, '#5d4a6b', '#e8dcc2', twin, false);
  // Dock in the foreground with crates, barrels and lanterns.
  ctx.fillStyle = '#5d4230';
  ctx.fillRect(0, 402, 420, 58);
  for (let i = 0; i < 8; i++) line(ctx, i * 56, 402, i * 56, 460, 'rgba(40,26,16,0.45)', 3);
  line(ctx, 0, 402, 420, 402, '#7d5a3e', 4);
  fillRR(ctx, 150, 362, 44, 40, 3, '#8a6544');
  line(ctx, 150, 362, 194, 402, '#6e4a2f', 3);
  line(ctx, 194, 362, 150, 402, '#6e4a2f', 3);
  fillRR(ctx, 196, 374, 36, 28, 3, '#7d5636');
  ellipse(ctx, 268, 402, 20, 6, '#4a3423');
  fillRR(ctx, 248, 356, 40, 46, 12, '#7a4a2f');
  ctx.fillStyle = '#5d3822';
  ctx.fillRect(248, 368, 40, 5);
  ctx.fillRect(248, 388, 40, 5);
  // Coiled rope and a bucket.
  ctx.strokeStyle = '#c9a86a';
  ctx.lineWidth = 5;
  ctx.beginPath(); ctx.arc(340, 424, 22, 0, Math.PI * 2); ctx.stroke();
  ctx.beginPath(); ctx.arc(340, 424, 13, 0, Math.PI * 2); ctx.stroke();
  poly(ctx, [[36, 402], [64, 402], [59, 432], [41, 432]], '#7a8a92');
  lantern(ctx, 96, 330, !twin);   // twin lantern is dark
  lantern(ctx, 330, 344, true);
  line(ctx, 96, 402, 96, 300, '#3a2a1c', 6);
  line(ctx, 330, 402, 330, 314, '#3a2a1c', 6);
  speckle(ctx, 580, 460, 777, 420, '#1c2438', 0.06);
  vignette(ctx, 580, 460, 0.18);
}
