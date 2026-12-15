// Scene 6 — The Clockmaker's Wall. Seven differences, the sneakiest set:
// one small clock's hands among many, the cuckoo staying home, a jar of
// parts half emptied, a gear recast in steel, a screwdriver missing from
// the bench, a key gone from its hook, and the blueprint's inner circle.
import { grad, fillRR, circ, ell, poly, line, shadow, speckle, star } from './art.js';

export const clocks = {
  id: 'clocks',
  diffs: [
    { x: 150, y: 238, r: 35, label: 'One small clock tells a different time' },
    { x: 338, y: 126, r: 24, label: 'The cuckoo stayed home' },
    { x: 520, y: 198, r: 24, label: 'A jar of parts was half emptied' },
    { x: 212, y: 468, r: 35, label: 'The big gear was recast in steel' },
    { x: 428, y: 478, r: 24, label: 'A screwdriver is missing from the bench' },
    { x: 360, y: 344, r: 21, label: 'A key is missing from its hook' },
    { x: 156, y: 382, r: 26, label: 'The blueprint lost its inner circle' },
  ],
  draw(ctx, variant, t) {
    grad(ctx, 0, 0, 604, 430, '#274b4f', '#1d3a3e');
    speckle(ctx, 0, 0, 604, 420, 90, 'rgba(255,240,210,0.06)', 113, 2.6);
    grad(ctx, 0, 500, 604, 44, '#5d3f28', '#46301e');
    drawClockWall(ctx, variant, t);
  // A warm pool of lamplight over the bench end of the wall.
  circ(ctx, 120, 400, 130, 'rgba(255,205,110,0.07)');
    drawShelf(ctx, variant);
    drawBlueprint(ctx, variant);
    drawKeys(ctx, variant);
    drawBench(ctx, variant, t);
  },
};

function clockFace(ctx, x, y, r, hourAngle, minAngle, rim, face = '#fdf6e9') {
  circ(ctx, x, y, r, rim);
  circ(ctx, x, y, r - 6, face);
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2;
    const r1 = r - (i % 3 === 0 ? 15 : 12);
    line(ctx, x + Math.cos(a) * r1, y + Math.sin(a) * r1, x + Math.cos(a) * (r - 8), y + Math.sin(a) * (r - 8), '#2b2135', i % 3 === 0 ? 3 : 1.8);
  }
  line(ctx, x, y, x + Math.cos(hourAngle) * r * 0.48, y + Math.sin(hourAngle) * r * 0.48, '#2b2135', 4.6);
  line(ctx, x, y, x + Math.cos(minAngle) * r * 0.68, y + Math.sin(minAngle) * r * 0.68, '#c65b39', 3.2);
  circ(ctx, x, y, 4, '#2b2135');
}

const at = (h, m = 0) => ((h % 12) + m / 60) / 12 * Math.PI * 2 - Math.PI / 2;
const minAt = (m) => m / 60 * Math.PI * 2 - Math.PI / 2;

function drawClockWall(ctx, variant, t) {
  // Big round clock, ten past ten, as shop clocks always are.
  clockFace(ctx, 108, 112, 54, at(10, 10), minAt(10), '#8a5a33');
  // Square clock.
  fillRR(ctx, 192, 58, 88, 88, 10, '#4a2c5a');
  fillRR(ctx, 200, 66, 72, 72, 7, '#fdf6e9');
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2;
    circ(ctx, 236 + Math.cos(a) * 28, 102 + Math.sin(a) * 28, i % 3 === 0 ? 3.4 : 2, '#2b2135');
  }
  line(ctx, 236, 102, 236 + Math.cos(at(2, 40)) * 17, 102 + Math.sin(at(2, 40)) * 17, '#2b2135', 4.4);
  line(ctx, 236, 102, 236 + Math.cos(minAt(40)) * 25, 102 + Math.sin(minAt(40)) * 25, '#c65b39', 3);
  circ(ctx, 236, 102, 3.6, '#2b2135');
  drawCuckoo(ctx, variant);
  // Starburst clock.
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2;
    const r1 = i % 2 ? 44 : 56;
    line(ctx, 452 + Math.cos(a) * 26, 104 + Math.sin(a) * 26, 452 + Math.cos(a) * r1, 104 + Math.sin(a) * r1, '#c99a3c', 4.4);
    circ(ctx, 452 + Math.cos(a) * r1, 104 + Math.sin(a) * r1, 4.6, '#e8b04b');
  }
  clockFace(ctx, 452, 104, 30, at(6, 5), minAt(5), '#8a6a2c');
  // Oval clock.
  ell(ctx, 548, 112, 40, 54, '#7a3a4a');
  ell(ctx, 548, 112, 33, 47, '#fdf6e9');
  line(ctx, 548, 112, 548 + Math.cos(at(8, 20)) * 16, 112 + Math.sin(at(8, 20)) * 22, '#2b2135', 4.2);
  line(ctx, 548, 112, 548 + Math.cos(minAt(20)) * 22, 112 + Math.sin(minAt(20)) * 32, '#c65b39', 3);
  circ(ctx, 548, 112, 3.6, '#2b2135');
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2;
    circ(ctx, 548 + Math.cos(a) * 27, 112 + Math.sin(a) * 40, 2.2, '#2b2135');
  }
  // Difference: the small clock, three o'clock or nine.
  clockFace(ctx, 150, 238, 36, variant === 0 ? at(3) : at(9), minAt(0), '#1f7a72');
  // Pendulum clock, bob swinging the same in both panels.
  fillRR(ctx, 232, 196, 62, 150, 12, '#6e4525');
  fillRR(ctx, 240, 204, 46, 134, 9, '#8a5a33');
  clockFace(ctx, 263, 232, 24, at(11, 55), minAt(55), '#5d3a20');
  fillRR(ctx, 246, 264, 34, 66, 8, 'rgba(200,230,238,0.35)');
  const swing = Math.sin(t * 2.2) * 0.32;
  const bobX = 263 + Math.sin(swing) * 52;
  const bobY = 268 + Math.cos(swing) * 52;
  line(ctx, 263, 268, bobX, bobY, '#c99a3c', 3.4);
  circ(ctx, bobX, bobY, 11, '#e8b04b');
  circ(ctx, bobX - 3, bobY - 3, 3.4, 'rgba(255,255,255,0.55)');
  // Round clock with a coral rim.
  clockFace(ctx, 376, 242, 42, at(4, 35), minAt(35), '#c65b39');
  // Tiny alarm clock on the shelf line.
  circ(ctx, 64, 262, 24, '#d64541');
  circ(ctx, 64, 262, 19, '#fdf6e9');
  circ(ctx, 46, 240, 9, '#f2a541');
  circ(ctx, 82, 240, 9, '#f2a541');
  line(ctx, 64, 262, 64 + Math.cos(at(7)) * 10, 262 + Math.sin(at(7)) * 10, '#2b2135', 3.6);
  line(ctx, 64, 262, 64 + Math.cos(minAt(30)) * 14, 262 + Math.sin(minAt(30)) * 14, '#c65b39', 2.6);
  line(ctx, 52, 282, 46, 294, '#8a6a2c', 4);
  line(ctx, 76, 282, 82, 294, '#8a6a2c', 4);
}

function drawCuckoo(ctx, variant) {
  poly(ctx, [[306, 92], [338, 52], [370, 92]], '#5d3a20');
  fillRR(ctx, 310, 90, 56, 96, 6, '#8a5a33');
  fillRR(ctx, 318, 98, 40, 80, 5, '#a87347');
  // Carved leaves either side of the roof.
  ell(ctx, 312, 84, 12, 7, '#3d8a4a', -0.6);
  ell(ctx, 364, 84, 12, 7, '#3d8a4a', 0.6);
  // Difference: the bird is out, or the little door is shut.
  fillRR(ctx, 326, 104, 24, 30, 10, '#3a2415');
  if (variant === 0) {
    ell(ctx, 338, 124, 10, 12, '#4a90b8');
    circ(ctx, 338, 110, 8, '#5aa7c9');
    poly(ctx, [[345, 110], [354, 113], [345, 116]], '#f2a541');
    circ(ctx, 341, 108, 2, '#1c1420');
    ell(ctx, 332, 124, 6, 9, '#3a7ca0', 0.3);
    line(ctx, 332, 136, 332, 142, '#f2a541', 2.6);
    line(ctx, 344, 136, 344, 142, '#f2a541', 2.6);
  } else {
    fillRR(ctx, 327, 105, 22, 28, 9, '#6e4525');
    circ(ctx, 344, 120, 2.6, '#f2d06b');
  }
  clockFace(ctx, 338, 162, 17, at(12), minAt(0), '#5d3a20');
  // Weights and pendulum chains.
  line(ctx, 322, 186, 322, 224, '#c9b18a', 2.4);
  line(ctx, 354, 186, 354, 214, '#c9b18a', 2.4);
  ell(ctx, 322, 234, 7, 12, '#8a6a2c');
  ell(ctx, 354, 224, 7, 12, '#8a6a2c');
  line(ctx, 338, 186, 338, 232, '#c9b18a', 2.4);
  poly(ctx, [[338, 232], [348, 248], [328, 248]], '#3d8a4a');
}

function partsJar(ctx, x, y, fillLevel, contents) {
  fillRR(ctx, x - 19, y - 30, 38, 60, 9, 'rgba(220,238,242,0.85)');
  const h = 50 * fillLevel;
  fillRR(ctx, x - 15, y + 26 - h, 30, h, 6, contents);
  fillRR(ctx, x - 17, y - 39, 34, 11, 4, '#8a6a2c');
  ctx.fillStyle = 'rgba(255,255,255,0.5)';
  ctx.fillRect(x - 12, y - 24, 6, 46);
}

function drawShelf(ctx, variant) {
  fillRR(ctx, 438, 240, 152, 12, 5, '#6e4525');
  line(ctx, 458, 252, 458, 270, '#54371f', 6);
  line(ctx, 570, 252, 570, 270, '#54371f', 6);
  partsJar(ctx, 470, 208, 0.85, '#c99a3c');
  // Difference: the middle jar, full of screws or half full.
  partsJar(ctx, 520, 208, variant === 0 ? 0.92 : 0.42, '#9aa3ad');
  speckle(ctx, 508, 196, 24, 34, 16, 'rgba(70,80,95,0.7)', 127, 1.7);
  partsJar(ctx, 566, 208, 0.7, '#b06ab0');
  // Pocket watches hanging under the shelf.
  for (const [x, len] of [[468, 44], [516, 58], [560, 40]]) {
    ctx.strokeStyle = 'rgba(220,190,130,0.8)';
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.moveTo(x, 252);
    ctx.quadraticCurveTo(x + 6, 252 + len / 2, x, 252 + len);
    ctx.stroke();
    circ(ctx, x, 262 + len, 14, '#c99a3c');
    circ(ctx, x, 262 + len, 11, '#fdf6e9');
    line(ctx, x, 262 + len, x + 5, 256 + len, '#2b2135', 2.4);
    line(ctx, x, 262 + len, x - 7, 264 + len, '#c65b39', 2);
    circ(ctx, x, 246 + len, 4, '#c99a3c');
  }
}

function drawBlueprint(ctx, variant) {
  ctx.save();
  ctx.translate(156, 382);
  ctx.rotate(-0.03);
  shadow(ctx, 2, 52, 66, 8, 0.25);
  fillRR(ctx, -62, -50, 124, 100, 4, '#2e5a8a');
  ctx.strokeStyle = 'rgba(220,238,255,0.85)';
  ctx.lineWidth = 2.4;
  ctx.beginPath(); ctx.arc(0, 0, 34, 0, Math.PI * 2); ctx.stroke();
  // Difference: the inner circle of the gear sketch.
  if (variant === 0) {
    ctx.beginPath(); ctx.arc(0, 0, 17, 0, Math.PI * 2); ctx.stroke();
  }
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2;
    line(ctx, Math.cos(a) * 34, Math.sin(a) * 34, Math.cos(a) * 43, Math.sin(a) * 43, 'rgba(220,238,255,0.85)', 5);
  }
  line(ctx, -52, -38, -14, -38, 'rgba(220,238,255,0.7)', 3);
  line(ctx, -52, 40, 8, 40, 'rgba(220,238,255,0.7)', 3);
  line(ctx, 22, 40, 52, 40, 'rgba(220,238,255,0.5)', 3);
  circ(ctx, -56, -44, 4.5, '#d64541');
  circ(ctx, 56, -44, 4.5, '#f2a541');
  ctx.restore();
}

function keyShape(ctx, x, y, color) {
  circ(ctx, x, y, 8, 'rgba(0,0,0,0)');
  ctx.strokeStyle = color;
  ctx.lineWidth = 4;
  ctx.beginPath(); ctx.arc(x, y, 8, 0, Math.PI * 2); ctx.stroke();
  line(ctx, x, y + 8, x, y + 34, color, 4.4);
  line(ctx, x, y + 26, x + 9, y + 26, color, 4);
  line(ctx, x, y + 34, x + 8, y + 34, color, 4);
}

function drawKeys(ctx, variant) {
  fillRR(ctx, 300, 316, 150, 12, 6, '#6e4525');
  const hooks = [322, 360, 398, 432];
  hooks.forEach((x, i) => {
    circ(ctx, x, 322, 4.5, '#c99a3c');
    // Difference: the second key is gone, only its hook remains.
    if (variant === 1 && i === 1) return;
    keyShape(ctx, x, 340, i % 2 ? '#c99a3c' : '#b8c0c8');
  });
  // A coiled measuring tape beside the board.
  circ(ctx, 486, 344, 22, '#f2d06b');
  circ(ctx, 486, 344, 15, '#e8c04b');
  circ(ctx, 486, 344, 8, '#fdf6e9');
  line(ctx, 504, 356, 528, 376, '#f2d06b', 7);
}

function gear(ctx, x, y, r, teeth, color, holeColor) {
  ctx.fillStyle = color;
  for (let i = 0; i < teeth; i++) {
    const a = (i / teeth) * Math.PI * 2;
    ctx.save();
    ctx.translate(x + Math.cos(a) * r, y + Math.sin(a) * r);
    ctx.rotate(a);
    ctx.fillRect(-r * 0.16, -r * 0.14, r * 0.34, r * 0.28);
    ctx.restore();
  }
  circ(ctx, x, y, r, color);
  circ(ctx, x, y, r * 0.55, holeColor);
  circ(ctx, x, y, r * 0.2, color);
  for (let i = 0; i < 4; i++) {
    const a = (i / 4) * Math.PI * 2 + 0.4;
    circ(ctx, x + Math.cos(a) * r * 0.38, y + Math.sin(a) * r * 0.38, r * 0.11, holeColor);
  }
}

function drawBench(ctx, variant, t) {
  shadow(ctx, 302, 536, 280, 10, 0.3);
  // Bench top and body with drawers.
  fillRR(ctx, 24, 428, 556, 20, 7, '#a87347');
  fillRR(ctx, 36, 448, 532, 88, 8, '#7a4a2b');
  for (let i = 0; i < 4; i++) {
    fillRR(ctx, 54 + i * 132, 462, 114, 58, 7, '#8a5a33');
    fillRR(ctx, 92 + i * 132, 484, 38, 9, 4.5, '#c99a3c');
    circ(ctx, 66 + i * 132, 474, 3.4, '#5d3a20');
  }
  drawBenchLamp(ctx, t);
  // Difference: the big gear, brass or steel.
  gear(ctx, 212, 468, 34, 12, variant === 0 ? '#c99a3c' : '#8a97a5', '#7a4a2b');
  gear(ctx, 272, 492, 20, 10, '#b06ab0', '#7a4a2b');
  gear(ctx, 158, 500, 15, 9, '#4a90b8', '#7a4a2b');
  // Open pocket watch under repair, magnifier beside it.
  circ(ctx, 330, 486, 26, '#c99a3c');
  circ(ctx, 330, 486, 21, '#fdf6e9');
  gear(ctx, 330, 486, 11, 8, '#c99a3c', '#fdf6e9');
  circ(ctx, 330, 456, 6, '#c99a3c');
  circ(ctx, 382, 470, 19, 'rgba(200,230,238,0.45)');
  ctx.strokeStyle = '#5d3a20';
  ctx.lineWidth = 5;
  ctx.beginPath(); ctx.arc(382, 470, 19, 0, Math.PI * 2); ctx.stroke();
  line(ctx, 396, 484, 416, 506, '#5d3a20', 8);
  drawTools(ctx, variant);
  // Oil can and scattered screws.
  poly(ctx, [[486, 428], [512, 428], [506, 398], [492, 398]], '#4a6fa5');
  line(ctx, 499, 398, 520, 378, '#8a97a5', 4);
  circ(ctx, 522, 376, 3.6, '#f2d06b');
  speckle(ctx, 300, 508, 190, 22, 22, 'rgba(220,225,235,0.8)', 131, 1.8);
  // The workshop cat, asleep on a cushion at the bench's end.
  ell(ctx, 540, 492, 44, 15, '#7a3a4a');
  ell(ctx, 540, 478, 38, 19, '#4a4f57');
  circ(ctx, 574, 470, 15, '#4a4f57');
  poly(ctx, [[563, 460], [566, 448], [572, 458]], '#4a4f57');
  poly(ctx, [[578, 458], [585, 448], [587, 460]], '#4a4f57');
  ctx.strokeStyle = '#2e3238';
  ctx.lineWidth = 2.2;
  ctx.beginPath(); ctx.arc(570, 470, 4, Math.PI * 0.15, Math.PI * 0.85); ctx.stroke();
  ctx.beginPath(); ctx.arc(583, 470, 4, Math.PI * 0.15, Math.PI * 0.85); ctx.stroke();
  ctx.strokeStyle = '#4a4f57';
  ctx.lineWidth = 9;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(506, 486);
  ctx.quadraticCurveTo(488, 478, 492, 460 + Math.sin(t * 1.8) * 3);
  ctx.stroke();
}

function drawBenchLamp(ctx, t) {
  circ(ctx, 84, 384, 54, `rgba(255,205,110,${0.15 + Math.sin(t * 2.3) * 0.02})`);
  ell(ctx, 48, 430, 24, 8, '#2b2135');
  line(ctx, 48, 428, 62, 368, '#2b2135', 7);
  line(ctx, 62, 368, 94, 352, '#2b2135', 7);
  circ(ctx, 62, 368, 8, '#c99a3c');
  ctx.save();
  ctx.translate(102, 356);
  ctx.rotate(0.7);
  poly(ctx, [[-26, 16], [26, 16], [13, -18], [-13, -18]], '#1f7a72');
  ell(ctx, 0, 16, 26, 7, '#ffe9b0');
  ctx.restore();
}

function drawTools(ctx, variant) {
  // A row of tools laid on the bench: hammer, wrench, screwdriver, pliers.
  ctx.save();
  ctx.translate(428, 512);
  ctx.rotate(-0.12);
  fillRR(ctx, -52, -5, 44, 10, 5, '#b07a4a');
  fillRR(ctx, -66, -13, 20, 26, 5, '#8a97a5');
  ctx.restore();
  // Wrench.
  ctx.save();
  ctx.translate(492, 514);
  ctx.rotate(0.18);
  fillRR(ctx, -30, -5, 52, 10, 5, '#b8c0c8');
  ctx.strokeStyle = '#b8c0c8';
  ctx.lineWidth = 8;
  ctx.beginPath(); ctx.arc(30, 0, 10, Math.PI * 0.35, Math.PI * 1.75); ctx.stroke();
  ctx.restore();
  // Difference: the screwdriver lying above them.
  if (variant === 0) {
    ctx.save();
    ctx.translate(428, 478);
    ctx.rotate(0.06);
    fillRR(ctx, -34, -8, 34, 16, 8, '#d64541');
    fillRR(ctx, 0, -3.4, 44, 6.8, 3, '#b8c0c8');
    poly(ctx, [[44, -3.4], [56, 0], [44, 3.4]], '#8a97a5');
    for (let i = 0; i < 3; i++) line(ctx, -26 + i * 9, -8, -26 + i * 9, 8, 'rgba(120,25,25,0.55)', 3);
    ctx.restore();
  }
  // Pliers.
  ctx.save();
  ctx.translate(540, 470);
  ctx.rotate(-0.5);
  poly(ctx, [[0, 0], [30, -7], [34, 0], [0, 6]], '#8a97a5');
  line(ctx, 0, 3, -26, 14, '#e4572e', 8);
  line(ctx, 0, 3, -24, -8, '#e4572e', 8);
  circ(ctx, 2, 3, 5.5, '#5a6472');
  ctx.restore();
}
