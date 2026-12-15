// Scene 1 — The Reading Nook. Five differences, all fair-sized:
// a clock telling another time, one book changing colour, the cat losing
// its ginger patch, a flower gone from the sill plant, and the sun
// missing from the little seascape on the wall.
import { grad, fillRR, circ, ell, poly, line, shadow, speckle, leaf, flower, bookRow } from './art.js';

export const nook = {
  id: 'nook',
  diffs: [
    { x: 302, y: 92, r: 40, label: 'The wall clock tells a different time' },
    { x: 499, y: 203, r: 25, label: 'One book on the middle shelf changed colour' },
    { x: 318, y: 456, r: 27, label: 'The cat lost its ginger patch' },
    { x: 170, y: 212, r: 24, label: 'The sill plant lost its flower' },
    { x: 336, y: 172, r: 23, label: 'The sun is missing from the seascape' },
  ],
  draw(ctx, variant, t) {
    // Wall and floor.
    grad(ctx, 0, 0, 604, 440, '#f6e3c2', '#eed3a8');
    speckle(ctx, 0, 0, 604, 330, 130, 'rgba(190,140,80,0.16)', 11, 2.6);
    ctx.fillStyle = '#e2c491';
    ctx.fillRect(0, 330, 604, 10);
    grad(ctx, 0, 340, 604, 100, '#e8cf9f', '#dfc08a');
    grad(ctx, 0, 440, 604, 104, '#b07a4a', '#8f5f36');
    for (let i = 0; i < 7; i++) line(ctx, 0, 455 + i * 15, 604, 455 + i * 15, 'rgba(90,55,25,0.35)', 2);
    for (let i = 0; i < 9; i++) line(ctx, 40 + i * 70, 440, 20 + i * 70, 544, 'rgba(90,55,25,0.22)', 2);

    drawWindow(ctx, variant, t);
    drawPicture(ctx, variant);
    drawClock(ctx, variant);
    drawShelf(ctx, variant);
    drawLamp(ctx, t);
    drawChair(ctx);
    drawTable(ctx, t);
    drawRugAndCat(ctx, variant, t);
  },
};

function drawWindow(ctx, variant, t) {
  shadow(ctx, 121, 262, 96, 10, 0.12);
  fillRR(ctx, 30, 30, 182, 224, 10, '#7a4a2b');
  grad(ctx, 42, 42, 158, 200, '#bfe3f2', '#e8f6e9');
  circ(ctx, 158, 84, 24, '#ffd95e');
  circ(ctx, 158, 84, 33, 'rgba(255,217,94,0.25)');
  ell(ctx, 90, 205, 95, 42, '#8fc97f');
  ell(ctx, 185, 218, 80, 36, '#6fb463');
  // A bird that drifts the same way in both panels.
  const bx = 78 + Math.sin(t * 0.4) * 10;
  line(ctx, bx - 9, 96, bx, 90, '#3c5a6b', 2.6);
  line(ctx, bx, 90, bx + 9, 96, '#3c5a6b', 2.6);
  line(ctx, 121, 42, 121, 242, '#7a4a2b', 7);
  line(ctx, 42, 142, 200, 142, '#7a4a2b', 7);
  // Curtains.
  for (const side of [0, 1]) {
    const x = side === 0 ? 30 : 176;
    poly(ctx, [[x, 30], [x + 36, 30], [x + 26, 150], [x + 34, 238], [x, 238]], '#1f7a72');
    for (let i = 0; i < 3; i++) line(ctx, x + 8 + i * 10, 40, x + 6 + i * 9, 230, 'rgba(10,60,55,0.35)', 3);
    circ(ctx, x + 18, 238, 6, '#f2a541');
  }
  line(ctx, 22, 26, 220, 26, '#5d3a20', 6);
  circ(ctx, 22, 26, 7, '#f2a541');
  circ(ctx, 220, 26, 7, '#f2a541');
  // Sill and its plant. Difference: the pink flower.
  fillRR(ctx, 24, 250, 194, 14, 5, '#8a5a33');
  poly(ctx, [[154, 250], [188, 250], [182, 222], [160, 222]], '#c65b39');
  fillRR(ctx, 152, 216, 38, 10, 4, '#a34a2e');
  leaf(ctx, 171, 218, 34, -2.2, '#3d8a4a');
  leaf(ctx, 171, 218, 38, -1.55, '#4da35c');
  leaf(ctx, 171, 218, 32, -0.9, '#3d8a4a');
  if (variant === 0) flower(ctx, 170, 212, 13, '#ef7fa8', '#ffd95e');
  // A second small pot that never changes.
  poly(ctx, [[52, 250], [80, 250], [76, 230], [56, 230]], '#1f7a72');
  leaf(ctx, 66, 232, 24, -2.0, '#4da35c');
  leaf(ctx, 66, 232, 26, -1.2, '#3d8a4a');
}

function drawPicture(ctx, variant) {
  fillRR(ctx, 244, 144, 124, 94, 6, '#5d3a20');
  grad(ctx, 252, 152, 108, 78, '#a8d8ea', '#dff3e4');
  // Difference: the sun in the little seascape.
  if (variant === 0) {
    circ(ctx, 336, 172, 13, '#ffd95e');
    circ(ctx, 336, 172, 19, 'rgba(255,217,94,0.3)');
  } else {
    ell(ctx, 336, 172, 17, 8, '#ffffff');
    ell(ctx, 326, 176, 12, 6, '#ffffff');
  }
  poly(ctx, [[252, 230], [300, 192], [340, 230]], '#5b8c5a');
  poly(ctx, [[310, 230], [348, 200], [360, 230]], '#48734a');
  ctx.fillStyle = '#4a90b8';
  ctx.fillRect(252, 216, 108, 14);
  poly(ctx, [[282, 216], [296, 216], [292, 224], [286, 224]], '#7a4a2b');
  poly(ctx, [[289, 216], [289, 200], [300, 216]], '#ffffff');
}

function drawClock(ctx, variant) {
  circ(ctx, 302, 92, 42, '#5d3a20');
  circ(ctx, 302, 92, 36, '#fdf6e9');
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2;
    const r1 = i % 3 === 0 ? 27 : 30;
    line(ctx, 302 + Math.cos(a) * r1, 92 + Math.sin(a) * r1, 302 + Math.cos(a) * 33, 92 + Math.sin(a) * 33, '#2b2135', i % 3 === 0 ? 3.4 : 2);
  }
  // Difference: four o'clock becomes twenty-five past seven.
  const hourAngle = variant === 0 ? (4 / 12) * Math.PI * 2 - Math.PI / 2 : (7.42 / 12) * Math.PI * 2 - Math.PI / 2;
  const minAngle = variant === 0 ? -Math.PI / 2 : (25 / 60) * Math.PI * 2 - Math.PI / 2;
  line(ctx, 302, 92, 302 + Math.cos(hourAngle) * 19, 92 + Math.sin(hourAngle) * 19, '#2b2135', 5);
  line(ctx, 302, 92, 302 + Math.cos(minAngle) * 28, 92 + Math.sin(minAngle) * 28, '#e4572e', 3.6);
  circ(ctx, 302, 92, 4.5, '#2b2135');
}

function drawShelf(ctx, variant) {
  shadow(ctx, 500, 402, 78, 10, 0.14);
  fillRR(ctx, 428, 52, 144, 348, 8, '#7a4a2b');
  fillRR(ctx, 438, 62, 124, 328, 5, '#96683f');
  const widths = [14, 12, 16, 13, 15, 12, 14];
  const topColors = ['#e4572e', '#f2a541', '#1f7a72', '#4a6fa5', '#8e4585', '#d64541', '#3d8a4a'];
  bookRow(ctx, 442, 84, widths, topColors, 58);
  fillRR(ctx, 438, 142, 124, 9, 3, '#7a4a2b');
  // Difference: the fourth book on the middle shelf.
  const midColors = ['#4a6fa5', '#8e4585', '#f2a541', variant === 0 ? '#d64541' : '#1f7a72', '#e4572e', '#3d8a4a', '#7a4a8c'];
  bookRow(ctx, 442, 171, widths, midColors, 64);
  fillRR(ctx, 438, 235, 124, 9, 3, '#7a4a2b');
  // Bottom shelf: stacked books, a vase, a tiny globe.
  fillRR(ctx, 446, 306, 52, 13, 3, '#1f7a72');
  fillRR(ctx, 450, 292, 46, 13, 3, '#e4572e');
  fillRR(ctx, 454, 278, 38, 13, 3, '#f2a541');
  poly(ctx, [[516, 319], [538, 319], [533, 288], [521, 288]], '#4a6fa5');
  leaf(ctx, 527, 290, 26, -2.3, '#3d8a4a');
  leaf(ctx, 527, 290, 28, -0.8, '#4da35c');
  flower(ctx, 514, 272, 8, '#ef7fa8', '#ffd95e');
  fillRR(ctx, 438, 319, 124, 9, 3, '#7a4a2b');
  circ(ctx, 478, 362, 24, '#7fc4d8');
  ell(ctx, 468, 354, 12, 8, '#6fb463', 0.5);
  ell(ctx, 490, 370, 10, 7, '#6fb463', -0.4);
  line(ctx, 478, 386, 478, 394, '#5d3a20', 4);
  fillRR(ctx, 458, 392, 40, 6, 3, '#5d3a20');
  circ(ctx, 532, 366, 15, '#f2a541');
  star5(ctx, 532, 366, 8, '#c65b39');
}

function star5(ctx, x, y, r, color) {
  ctx.beginPath();
  for (let i = 0; i < 10; i++) {
    const rad = i % 2 === 0 ? r : r * 0.45;
    const a = -Math.PI / 2 + (i * Math.PI) / 5;
    if (i === 0) ctx.moveTo(x + Math.cos(a) * rad, y + Math.sin(a) * rad);
    else ctx.lineTo(x + Math.cos(a) * rad, y + Math.sin(a) * rad);
  }
  ctx.closePath();
  ctx.fillStyle = color;
  ctx.fill();
}

function drawLamp(ctx, t) {
  const glow = 0.16 + Math.sin(t * 2.1) * 0.02;
  circ(ctx, 398, 252, 66, `rgba(255,205,110,${glow})`);
  line(ctx, 398, 268, 398, 452, '#4a3525', 6);
  ell(ctx, 398, 456, 30, 8, '#4a3525');
  poly(ctx, [[364, 268], [432, 268], [416, 214], [380, 214]], '#f2a541');
  poly(ctx, [[380, 214], [416, 214], [432, 268], [364, 268]], 'rgba(255,235,190,0.35)');
  for (let i = 0; i < 5; i++) circ(ctx, 378 + i * 10, 252, 3, '#c65b39');
  circ(ctx, 398, 272, 7, '#ffe9b0');
}

function drawChair(ctx) {
  shadow(ctx, 238, 478, 118, 16, 0.2);
  // Back and arms in deep teal, seat cushion coral.
  fillRR(ctx, 152, 272, 172, 150, 34, '#1f7a72');
  fillRR(ctx, 168, 288, 140, 118, 26, '#258a80');
  for (let i = 0; i < 4; i++) for (let j = 0; j < 3; j++) circ(ctx, 192 + i * 32, 312 + j * 34, 4, 'rgba(10,60,55,0.4)');
  fillRR(ctx, 128, 348, 52, 104, 24, '#17635c');
  fillRR(ctx, 296, 348, 52, 104, 24, '#17635c');
  fillRR(ctx, 172, 392, 132, 52, 18, '#e4572e');
  fillRR(ctx, 182, 400, 112, 36, 14, '#ef7043');
  // A striped throw pillow.
  ctx.save();
  ctx.translate(206, 372);
  ctx.rotate(-0.16);
  fillRR(ctx, -30, -30, 60, 60, 14, '#f7ead2');
  ctx.fillStyle = '#f2a541';
  for (let i = -2; i < 3; i++) ctx.fillRect(i * 14 - 4, -30, 8, 60);
  ctx.restore();
  // An open book left on the seat.
  poly(ctx, [[252, 428], [282, 420], [282, 442], [252, 448]], '#fdf6e9');
  poly(ctx, [[282, 420], [312, 428], [312, 448], [282, 442]], '#f7ead2');
  line(ctx, 282, 420, 282, 442, '#c9b18a', 2);
  for (let i = 0; i < 3; i++) {
    line(ctx, 258, 432 + i * 5, 276, 428 + i * 5, '#b8a888', 1.6);
    line(ctx, 288, 428 + i * 5, 306, 432 + i * 5, '#b8a888', 1.6);
  }
  fillRR(ctx, 158, 452, 16, 26, 4, '#5d3a20');
  fillRR(ctx, 302, 452, 16, 26, 4, '#5d3a20');
}

function drawTable(ctx, t) {
  shadow(ctx, 84, 470, 62, 10, 0.16);
  ell(ctx, 84, 386, 58, 14, '#8a5a33');
  ell(ctx, 84, 382, 58, 14, '#a06a3c');
  line(ctx, 52, 394, 44, 466, '#6e4525', 7);
  line(ctx, 116, 394, 124, 466, '#6e4525', 7);
  line(ctx, 84, 396, 84, 466, '#6e4525', 7);
  // Teapot with a curl of steam, same curl in both panels.
  ell(ctx, 70, 362, 26, 19, '#4a6fa5');
  poly(ctx, [[92, 356], [110, 344], [112, 352], [94, 366]], '#4a6fa5');
  ctx.beginPath();
  ctx.arc(46, 360, 12, Math.PI * 0.6, Math.PI * 1.7);
  ctx.strokeStyle = '#4a6fa5';
  ctx.lineWidth = 6;
  ctx.stroke();
  circ(ctx, 70, 343, 6, '#33517a');
  ctx.strokeStyle = 'rgba(255,255,255,0.75)';
  ctx.lineWidth = 3;
  ctx.lineCap = 'round';
  ctx.beginPath();
  const sway = Math.sin(t * 1.8) * 3;
  ctx.moveTo(108, 338);
  ctx.quadraticCurveTo(112 + sway, 322, 106, 308);
  ctx.stroke();
  // Cup and saucer.
  ell(ctx, 112, 380, 16, 5, '#fdf6e9');
  poly(ctx, [[100, 366], [124, 366], [120, 379], [104, 379]], '#e4572e');
  ell(ctx, 112, 366, 12, 4, '#7a4a2b');
}

function drawRugAndCat(ctx, variant, t) {
  ell(ctx, 262, 498, 196, 40, '#b8452f');
  ell(ctx, 262, 498, 172, 33, '#cf5a3a');
  ell(ctx, 262, 498, 140, 26, '#e8b04b');
  ell(ctx, 262, 498, 104, 19, '#cf5a3a');
  speckle(ctx, 90, 468, 344, 58, 60, 'rgba(90,30,20,0.18)', 23, 1.8);
  // The cat, asleep and breathing slowly.
  const breathe = Math.sin(t * 1.6) * 1.6;
  shadow(ctx, 332, 492, 62, 11, 0.2);
  ell(ctx, 330, 470 + breathe * 0.3, 56, 27 + breathe, '#9aa3ad');
  ell(ctx, 330, 462 + breathe * 0.3, 48, 22 + breathe, '#aeb6bf');
  // Difference: the ginger patch on its back.
  if (variant === 0) ell(ctx, 318, 456 + breathe * 0.3, 24, 14, '#e08a3c', -0.25);
  circ(ctx, 382, 462, 21, '#aeb6bf');
  poly(ctx, [[366, 448], [372, 432], [380, 446]], '#9aa3ad');
  poly(ctx, [[386, 444], [396, 432], [398, 448]], '#9aa3ad');
  poly(ctx, [[369, 445], [373, 437], [377, 444]], '#efb7c4');
  poly(ctx, [[389, 442], [395, 437], [396, 445]], '#efb7c4');
  // Closed, contented eyes.
  ctx.strokeStyle = '#4a4f57';
  ctx.lineWidth = 2.4;
  ctx.lineCap = 'round';
  ctx.beginPath(); ctx.arc(374, 462, 5, Math.PI * 0.15, Math.PI * 0.85); ctx.stroke();
  ctx.beginPath(); ctx.arc(392, 462, 5, Math.PI * 0.15, Math.PI * 0.85); ctx.stroke();
  poly(ctx, [[381, 469], [386, 469], [383.5, 473]], '#d97b8f');
  // Tail curled round, tip striped.
  ctx.beginPath();
  ctx.arc(292, 478, 30, Math.PI * 0.9, Math.PI * 1.75);
  ctx.strokeStyle = '#9aa3ad';
  ctx.lineWidth = 13;
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(292, 478, 30, Math.PI * 1.55, Math.PI * 1.75);
  ctx.strokeStyle = '#7d858f';
  ctx.lineWidth = 13;
  ctx.stroke();
  ell(ctx, 356, 490, 16, 8, '#9aa3ad');
  line(ctx, 350, 486, 350, 493, '#7d858f', 2);
  line(ctx, 358, 486, 358, 493, '#7d858f', 2);
  // A ball of yarn and its trailing thread.
  circ(ctx, 452, 500, 17, '#8e4585');
  ctx.strokeStyle = 'rgba(70,25,65,0.5)';
  ctx.lineWidth = 2;
  for (let i = -2; i < 3; i++) {
    ctx.beginPath();
    ctx.arc(452, 500, 15, i * 0.5, i * 0.5 + 2.2);
    ctx.stroke();
  }
  ctx.beginPath();
  ctx.moveTo(438, 512);
  ctx.quadraticCurveTo(408, 524, 384, 508);
  ctx.strokeStyle = '#8e4585';
  ctx.lineWidth = 2.6;
  ctx.stroke();
  // Slippers by the chair.
  ell(ctx, 168, 508, 22, 10, '#f2a541', 0.2);
  ell(ctx, 206, 514, 22, 10, '#f2a541', -0.1);
  circ(ctx, 152, 502, 8, '#fdf6e9');
  circ(ctx, 190, 508, 8, '#fdf6e9');
}
