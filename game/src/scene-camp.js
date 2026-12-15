// Scene 5 — Mountain Camp Night (7 differences).
// Variant 0 original, variant 1 twin; each `if (twin)` is one change.

import { vgrad, fillRR, circle, ellipse, poly, line, glow, speckle, vignette, star, seeded } from './art.js';

export const DIFFS = [
  { x: 492, y: 78, r: 30, label: 'the phase of the moon' },
  { x: 96, y: 176, r: 28, label: "the owl's eyes" },
  { x: 202, y: 336, r: 28, label: 'the tent window light' },
  { x: 392, y: 252, r: 22, label: 'a firefly by the pines' },
  { x: 450, y: 396, r: 26, label: 'the backpack pocket' },
  { x: 196, y: 84, r: 26, label: 'a star in the constellation' },
  { x: 140, y: 420, r: 24, label: 'the spotted mushroom' },
];

function pine(ctx, x, y, s, color) {
  poly(ctx, [[x - 6 * s, y], [x + 6 * s, y], [x + 4 * s, y - 34 * s], [x - 4 * s, y - 34 * s]], '#4a3423');
  for (let i = 0; i < 3; i++) {
    const w = (52 - i * 13) * s;
    const top = y - (46 + i * 34) * s;
    poly(ctx, [[x - w, top + 44 * s], [x + w, top + 44 * s], [x, top]], color);
  }
}

function owl(ctx, twin) {
  // Branch, then the owl with its very round eyes.
  ctx.strokeStyle = '#4a3423';
  ctx.lineWidth = 9;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(28, 238);
  ctx.quadraticCurveTo(96, 224, 168, 234);
  ctx.stroke();
  ellipse(ctx, 96, 200, 30, 36, '#8a6a4a');
  ellipse(ctx, 96, 212, 20, 24, '#d8c0a0');
  for (let i = 0; i < 3; i++) {
    ctx.strokeStyle = 'rgba(110,80,50,0.6)';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.arc(96, 198 + i * 12, 12, 0.3, Math.PI - 0.3);
    ctx.stroke();
  }
  circle(ctx, 96, 172, 26, '#9a7a55');
  poly(ctx, [[76, 156], [72, 138], [90, 150]], '#8a6a4a');
  poly(ctx, [[116, 156], [120, 138], [102, 150]], '#8a6a4a');
  circle(ctx, 85, 170, 11, '#fdf6e3');
  circle(ctx, 107, 170, 11, '#fdf6e3');
  if (!twin) {
    circle(ctx, 85, 170, 5.5, '#2b2118');
    circle(ctx, 107, 170, 5.5, '#2b2118');
    circle(ctx, 87, 168, 1.8, '#ffffff');
    circle(ctx, 109, 168, 1.8, '#ffffff');
  } else {
    // Twin owl is fast asleep.
    ctx.strokeStyle = '#2b2118';
    ctx.lineWidth = 3;
    ctx.beginPath(); ctx.arc(85, 168, 6, 0.15 * Math.PI, 0.85 * Math.PI); ctx.stroke();
    ctx.beginPath(); ctx.arc(107, 168, 6, 0.15 * Math.PI, 0.85 * Math.PI); ctx.stroke();
  }
  poly(ctx, [[91, 180], [101, 180], [96, 188]], '#d9a441');
  ellipse(ctx, 68, 202, 10, 24, '#7a5a3e', 0.25);
  ellipse(ctx, 124, 202, 10, 24, '#7a5a3e', -0.25);
  line(ctx, 86, 234, 86, 240, '#d9a441', 3);
  line(ctx, 106, 234, 106, 240, '#d9a441', 3);
}

function tent(ctx, twin) {
  // Ridge tent with a glowing (or dark) window.
  poly(ctx, [[150, 404], [330, 404], [240, 252]], '#c65b39');
  poly(ctx, [[240, 252], [330, 404], [240, 404]], '#b54e30');
  poly(ctx, [[206, 404], [274, 404], [240, 306]], '#7a3420');
  poly(ctx, [[240, 306], [274, 404], [240, 404]], '#8a3e26');
  line(ctx, 240, 252, 240, 404, 'rgba(90,40,20,0.5)', 3);
  line(ctx, 150, 404, 108, 430, 'rgba(230,220,200,0.6)', 2);
  line(ctx, 330, 404, 372, 430, 'rgba(230,220,200,0.6)', 2);
  circle(ctx, 108, 432, 4, '#d8c8a8');
  circle(ctx, 372, 432, 4, '#d8c8a8');
  // Window on the left slope.
  ctx.save();
  ctx.translate(202, 336);
  ctx.rotate(-0.34);
  if (!twin) {
    glow(ctx, 0, 0, 40, 'rgba(255,206,110,0.55)');
    fillRR(ctx, -17, -14, 34, 28, 5, '#ffd968');
    ctx.fillStyle = '#8a5a2a';
    ctx.fillRect(-2, -14, 4, 28);
    ctx.fillRect(-17, -2, 34, 4);
  } else {
    fillRR(ctx, -17, -14, 34, 28, 5, '#4a3a34');
    ctx.fillStyle = '#33261f';
    ctx.fillRect(-2, -14, 4, 28);
    ctx.fillRect(-17, -2, 34, 4);
  }
  ctx.restore();
  // Flag on the ridge pole.
  line(ctx, 240, 252, 240, 224, '#d8c8a8', 3);
  poly(ctx, [[240, 224], [266, 231], [240, 240]], '#d9a441');
}

function campfire(ctx) {
  glow(ctx, 392, 392, 96, 'rgba(255,160,70,0.45)');
  ellipse(ctx, 392, 424, 56, 13, '#3a2e28');
  for (let i = 0; i < 7; i++) {
    const a = (i / 7) * Math.PI;
    circle(ctx, 392 + Math.cos(a) * 48, 424 - Math.sin(a) * 8, 8, '#6b5a4e');
  }
  ctx.save();
  ctx.translate(392, 414);
  ctx.rotate(0.5);
  fillRR(ctx, -34, -6, 68, 12, 6, '#5d3a22');
  ctx.restore();
  ctx.save();
  ctx.translate(392, 414);
  ctx.rotate(-0.45);
  fillRR(ctx, -34, -6, 68, 12, 6, '#6e462a');
  ctx.restore();
  // Layered flames.
  poly(ctx, [[368, 414], [392, 352], [416, 414]], '#e86a2e');
  poly(ctx, [[378, 414], [392, 368], [406, 414]], '#f49a3a');
  poly(ctx, [[385, 414], [392, 384], [399, 414]], '#ffd968');
  for (let i = 0; i < 6; i++) {
    circle(ctx, 376 + (i * 7) % 34, 352 - i * 13, 2.2, 'rgba(255,190,90,0.9)');
  }
  // Kettle on a tripod and a log seat.
  line(ctx, 352, 414, 392, 336, '#4a3423', 4);
  line(ctx, 432, 414, 392, 336, '#4a3423', 4);
  line(ctx, 392, 336, 392, 356, '#2e2015', 3);
  ellipse(ctx, 392, 368, 15, 12, '#3e4a52');
  poly(ctx, [[378, 364], [364, 356], [378, 374]], '#3e4a52');
  fillRR(ctx, 288, 420, 76, 18, 9, '#6e4a2f');
  ellipse(ctx, 288, 429, 8, 9, '#c9a86a');
  ellipse(ctx, 364, 429, 8, 9, '#c9a86a');
}

function backpack(ctx, twin) {
  fillRR(ctx, 424, 352, 52, 64, 16, '#3e6b5e');
  fillRR(ctx, 424, 352, 52, 20, 10, '#35604f');
  if (!twin) {
    fillRR(ctx, 434, 384, 32, 26, 7, '#d9a441');
    ctx.fillStyle = '#b57e2a';
    ctx.fillRect(434, 384, 32, 7);
    circle(ctx, 450, 397, 4, '#7a5a1e');
  }
  line(ctx, 436, 352, 436, 336, '#2e4a3e', 5);
  line(ctx, 464, 352, 464, 336, '#2e4a3e', 5);
  ctx.strokeStyle = '#2e4a3e';
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.arc(450, 336, 14, Math.PI, 0);
  ctx.stroke();
  // Bedroll on top.
  fillRR(ctx, 420, 318, 60, 20, 10, '#7a6ba8');
  ellipse(ctx, 480, 328, 8, 10, '#9a8ac8');
  line(ctx, 438, 318, 438, 338, '#5d4e8a', 4);
  line(ctx, 462, 318, 462, 338, '#5d4e8a', 4);
}

export function draw(ctx, twin) {
  vgrad(ctx, 0, 0, 580, 460, [[0, '#141c3a'], [0.55, '#26325e'], [0.8, '#3a4470'], [1, '#2e3a2e']]);
  // Stars, seeded so both skies match.
  const rnd = seeded(20261215);
  for (let i = 0; i < 110; i++) {
    const x = rnd() * 580;
    const y = rnd() * 240;
    const r = 0.8 + rnd() * 1.6;
    circle(ctx, x, y, r, 'rgba(255,246,220,' + (0.35 + rnd() * 0.6) + ')');
  }
  // A little constellation; one star is missing in the twin.
  const cons = [[150, 110], [178, 88], [196, 84], [224, 96], [248, 76]];
  ctx.strokeStyle = 'rgba(200,215,255,0.4)';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  cons.forEach(([x, y], i) => { if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y); });
  ctx.stroke();
  cons.forEach(([x, y], i) => {
    if (twin && i === 2) return;
    star(ctx, x, y, 7, '#fff3c8', 4);
  });
  // Moon: full, or a crescent in the twin.
  glow(ctx, 492, 78, 84, 'rgba(240,235,200,0.4)');
  circle(ctx, 492, 78, 34, '#f4ecd2');
  circle(ctx, 480, 68, 7, 'rgba(200,190,160,0.7)');
  circle(ctx, 504, 90, 5, 'rgba(200,190,160,0.7)');
  circle(ctx, 498, 62, 4, 'rgba(200,190,160,0.6)');
  if (twin) circle(ctx, 512, 68, 30, '#1a2347');
  // Mountain ridges with snow.
  poly(ctx, [[0, 300], [120, 196], [220, 268], [330, 178], [450, 262], [580, 206], [580, 340], [0, 340]], '#2c3860');
  poly(ctx, [[104, 214], [120, 196], [138, 216], [126, 210], [116, 220]], '#e8ecf4');
  poly(ctx, [[312, 198], [330, 178], [350, 200], [338, 192], [326, 204]], '#e8ecf4');
  poly(ctx, [[0, 340], [160, 272], [320, 330], [470, 282], [580, 322], [580, 460], [0, 460]], '#22301f');
  // Meadow floor.
  vgrad(ctx, 0, 380, 580, 80, [[0, '#2e4426'], [1, '#1e3018']]);
  pine(ctx, 52, 392, 1.25, '#1c3320');
  pine(ctx, 540, 386, 1.35, '#1c3320');
  pine(ctx, 492, 360, 0.9, '#24402a');
  pine(ctx, 112, 366, 0.8, '#24402a');
  owl(ctx, twin);
  tent(ctx, twin);
  campfire(ctx);
  backpack(ctx, twin);
  // Fireflies; one bright one is twin-only... no, original-only.
  const flies = [[356, 300], [428, 286], [330, 348], [470, 322], [120, 330]];
  for (const [x, y] of flies) {
    glow(ctx, x, y, 14, 'rgba(220,255,150,0.5)');
    circle(ctx, x, y, 3, '#eaffb0');
  }
  if (!twin) {
    glow(ctx, 392, 252, 20, 'rgba(220,255,150,0.65)');
    circle(ctx, 392, 252, 4, '#f4ffc8');
  }
  // Mushrooms by the log; the big spotted one vanishes in the twin.
  if (!twin) {
    fillRR(ctx, 132, 416, 16, 22, 6, '#f2e4c8');
    ctx.fillStyle = '#c63a2e';
    ctx.beginPath();
    ctx.arc(140, 418, 24, Math.PI, 0);
    ctx.fill();
    circle(ctx, 128, 406, 4.5, '#fdf6e3');
    circle(ctx, 146, 400, 5.5, '#fdf6e3');
    circle(ctx, 156, 412, 3.5, '#fdf6e3');
  }
  fillRR(ctx, 182, 430, 10, 14, 4, '#f2e4c8');
  ctx.fillStyle = '#c98a4a';
  ctx.beginPath();
  ctx.arc(187, 432, 14, Math.PI, 0);
  ctx.fill();
  // Grass tufts.
  ctx.strokeStyle = 'rgba(120,170,90,0.7)';
  ctx.lineWidth = 2;
  for (let i = 0; i < 22; i++) {
    const x = 20 + ((i * 53) % 540);
    const y = 424 + ((i * 29) % 30);
    line(ctx, x, y, x - 4, y - 10, 'rgba(120,170,90,0.7)', 2);
    line(ctx, x, y, x + 4, y - 12, 'rgba(120,170,90,0.7)', 2);
  }
  speckle(ctx, 580, 460, 31337, 380, '#0c1226', 0.08);
  vignette(ctx, 580, 460, 0.2);
}
