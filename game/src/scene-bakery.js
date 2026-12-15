// Scene 4 — The Bakery Counter (6 differences).
// Variant 0 original, variant 1 twin; each `if (twin)` is one change.

import { vgrad, fillRR, circle, ellipse, poly, line, glow, speckle, vignette } from './art.js';

export const DIFFS = [
  { x: 92, y: 128, r: 24, label: 'a jam jar flavour' },
  { x: 480, y: 152, r: 28, label: 'the chalkboard sketch' },
  { x: 300, y: 238, r: 26, label: 'a loaf on the shelf' },
  { x: 188, y: 74, r: 26, label: 'a hanging lamp' },
  { x: 418, y: 266, r: 24, label: 'the cherry on the gateau' },
  { x: 104, y: 392, r: 26, label: 'the mouse by the flour' },
];

function loaf(ctx, x, y, s, color) {
  ellipse(ctx, x, y, 34 * s, 19 * s, color);
  ellipse(ctx, x, y - 5 * s, 30 * s, 15 * s, color);
  ctx.strokeStyle = 'rgba(255,240,210,0.8)';
  ctx.lineWidth = 3 * s;
  ctx.lineCap = 'round';
  for (let i = -1; i <= 1; i++) {
    ctx.beginPath();
    ctx.moveTo(x + i * 16 * s - 6 * s, y - 14 * s);
    ctx.lineTo(x + i * 16 * s + 6 * s, y - 6 * s);
    ctx.stroke();
  }
}

function croissant(ctx, x, y, s) {
  ctx.strokeStyle = '#d99a4a';
  ctx.lineWidth = 13 * s;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.arc(x, y - 6 * s, 20 * s, Math.PI * 0.15, Math.PI * 0.85);
  ctx.stroke();
  ctx.strokeStyle = 'rgba(140,90,40,0.55)';
  ctx.lineWidth = 3 * s;
  for (const a of [0.35, 0.5, 0.65]) {
    const px = x + Math.cos(Math.PI * a) * 20 * s;
    const py = y - 6 * s + Math.sin(Math.PI * a) * 20 * s;
    line(ctx, px - 4 * s, py - 6 * s, px + 4 * s, py + 6 * s, 'rgba(140,90,40,0.55)', 3 * s);
  }
}

function jar(ctx, x, y, fill, lid) {
  fillRR(ctx, x - 16, y - 22, 32, 44, 6, 'rgba(230,240,238,0.9)');
  fillRR(ctx, x - 13, y - 12, 26, 31, 5, fill);
  fillRR(ctx, x - 17, y - 30, 34, 10, 3, lid);
  fillRR(ctx, x - 10, y - 2, 20, 13, 2, '#fdf6e3');
  circle(ctx, x, y + 4, 4, fill);
}

function lamp(ctx, x, lit) {
  line(ctx, x, 0, x, 44, '#4a3423', 3);
  poly(ctx, [[x - 30, 78], [x + 30, 78], [x + 14, 44], [x - 14, 44]], '#3e6b5e');
  if (lit) {
    glow(ctx, x, 86, 62, 'rgba(255,206,110,0.5)');
    circle(ctx, x, 82, 10, '#ffe9a8');
  } else {
    circle(ctx, x, 82, 10, '#7a8a92');
  }
}

function chalkboard(ctx, twin) {
  fillRR(ctx, 416, 52, 128, 140, 6, '#6e4a2f');
  fillRR(ctx, 424, 60, 112, 124, 3, '#33413c');
  ctx.strokeStyle = 'rgba(240,246,240,0.85)';
  ctx.lineWidth = 2.5;
  ctx.lineCap = 'round';
  // Menu squiggles.
  for (let row = 0; row < 4; row++) {
    const y = 84 + row * 20;
    ctx.beginPath();
    for (let i = 0; i <= 6; i++) {
      const x = 436 + i * 9;
      const yy = y + Math.sin(i * 1.7 + row) * 2.5;
      if (i === 0) ctx.moveTo(x, yy); else ctx.lineTo(x, yy);
    }
    ctx.stroke();
    line(ctx, 506, y, 524, y, 'rgba(240,246,240,0.7)', 2.5);
  }
  // The sketch: a croissant, or a cupcake in the twin.
  ctx.strokeStyle = '#f4d98a';
  ctx.lineWidth = 3;
  if (!twin) {
    ctx.beginPath();
    ctx.arc(480, 146, 22, Math.PI * 0.1, Math.PI * 0.9);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(480, 152, 14, Math.PI * 0.15, Math.PI * 0.85);
    ctx.stroke();
    line(ctx, 466, 158, 470, 146, '#f4d98a', 2.5);
    line(ctx, 494, 158, 490, 146, '#f4d98a', 2.5);
  } else {
    ctx.beginPath();
    ctx.moveTo(464, 154);
    ctx.lineTo(496, 154);
    ctx.lineTo(490, 178);
    ctx.lineTo(470, 178);
    ctx.closePath();
    ctx.stroke();
    line(ctx, 473, 156, 475, 176, '#f4d98a', 2);
    line(ctx, 480, 156, 480, 176, '#f4d98a', 2);
    line(ctx, 487, 156, 485, 176, '#f4d98a', 2);
    ctx.beginPath();
    ctx.arc(470, 150, 8, Math.PI, 0);
    ctx.arc(480, 144, 9, Math.PI, 0);
    ctx.arc(490, 150, 8, Math.PI, 0);
    ctx.stroke();
    circle(ctx, 480, 132, 5, '#f4d98a');
  }
  line(ctx, 436, 70, 524, 70, 'rgba(240,246,240,0.5)', 2);
}

function shelfGoods(ctx, twin) {
  // Top shelf: jam jars, one flavour swapped in the twin.
  fillRR(ctx, 36, 152, 250, 10, 3, '#7d5636');
  jar(ctx, 62, 128, '#c62e4a', '#d9a441');
  jar(ctx, 92, 128, twin ? '#5d7a4a' : '#7a3a6b', '#c65b39');
  jar(ctx, 122, 128, '#e8862e', '#3e6b5e');
  jar(ctx, 152, 128, '#c62e4a', '#7a6ba8');
  // Honey pots and a small plant.
  fillRR(ctx, 186, 116, 34, 36, 9, '#e8a83a');
  fillRR(ctx, 192, 108, 22, 10, 4, '#8a5a2a');
  ellipse(ctx, 203, 132, 10, 12, 'rgba(255,240,200,0.55)');
  poly(ctx, [[240, 152], [268, 152], [262, 128], [246, 128]], '#a44a3a');
  for (let i = 0; i < 5; i++) {
    const a = -Math.PI / 2 + (i - 2) * 0.5;
    line(ctx, 254, 128, 254 + Math.cos(a) * 22, 128 + Math.sin(a) * 22, '#5d8a4a', 3);
    circle(ctx, 254 + Math.cos(a) * 24, 128 + Math.sin(a) * 24, 4.5, '#6b9a55');
  }
  // Middle shelf: loaves; one is missing in the twin.
  fillRR(ctx, 36, 262, 360, 10, 3, '#7d5636');
  loaf(ctx, 86, 240, 1, '#c98a4a');
  loaf(ctx, 168, 240, 1, '#d99a4a');
  if (!twin) loaf(ctx, 300, 238, 1.05, '#b57a3e');
  else ellipse(ctx, 300, 256, 36, 6, 'rgba(90,60,35,0.25)');
  loaf(ctx, 368, 240, 0.9, '#c98a4a');
  // Baguette basket at the end of the shelf.
  poly(ctx, [[316, 262], [352, 262], [346, 232], [322, 232]], '#a87c4a');
  for (let i = 0; i < 3; i++) {
    ctx.save();
    ctx.translate(328 + i * 8, 226);
    ctx.rotate(-0.25 + i * 0.22);
    ellipse(ctx, 0, 0, 7, 30, '#e0aa5e');
    ctx.restore();
  }
}

function counter(ctx, twin) {
  // Glass counter with pastries inside.
  fillRR(ctx, 150, 330, 400, 118, 8, '#6e4a2f');
  fillRR(ctx, 162, 342, 376, 72, 5, 'rgba(214,236,238,0.85)');
  vgrad(ctx, 162, 342, 376, 72, [[0, 'rgba(255,255,255,0.5)'], [1, 'rgba(170,205,210,0.35)']]);
  // Trays of pastries.
  for (let tray = 0; tray < 3; tray++) {
    const tx = 186 + tray * 118;
    fillRR(ctx, tx - 44, 398, 104, 8, 3, '#c9b896');
    for (let i = 0; i < 3; i++) {
      if (tray === 0) croissant(ctx, tx - 28 + i * 30, 388, 0.72);
      if (tray === 1) {
        fillRR(ctx, tx - 40 + i * 32, 372, 24, 24, 5, ['#f2c8d8', '#c8e0d0', '#f7dcc8'][i]);
        circle(ctx, tx - 28 + i * 32, 370, 5, '#c62e4a');
      }
      if (tray === 2) {
        ellipse(ctx, tx - 28 + i * 30, 388, 15, 10, '#e8b84b');
        ellipse(ctx, tx - 28 + i * 30, 384, 10, 6, '#f4d98a');
      }
    }
  }
  line(ctx, 190, 406, 260, 348, 'rgba(255,255,255,0.55)', 7);
  line(ctx, 300, 406, 350, 348, 'rgba(255,255,255,0.4)', 5);
  fillRR(ctx, 150, 322, 400, 12, 5, '#8a6544');
  // Gateau on a stand above the counter; its cherry comes and goes.
  ellipse(ctx, 420, 322, 46, 8, '#d8c8a8');
  line(ctx, 420, 322, 420, 306, '#b8a888', 5);
  fillRR(ctx, 382, 272, 76, 34, 8, '#5d4030');
  fillRR(ctx, 382, 272, 76, 13, 6, '#fdf0e0');
  for (let i = 0; i < 5; i++) circle(ctx, 392 + i * 14, 292, 4, '#f2c8d8');
  if (!twin) {
    line(ctx, 420, 270, 428, 254, '#4a6b3a', 2.5);
    circle(ctx, 418, 266, 9, '#c62e3e');
    circle(ctx, 414, 262, 3, 'rgba(255,255,255,0.7)');
  }
  // Till and a paper bag.
  fillRR(ctx, 196, 282, 52, 40, 5, '#3e5a6b');
  fillRR(ctx, 204, 290, 36, 16, 3, '#dfe8d8');
  for (let i = 0; i < 3; i++) circle(ctx, 210 + i * 12, 314, 3.5, '#d9a441');
  poly(ctx, [[272, 322], [306, 322], [300, 282], [278, 282]], '#e8d0a8');
  poly(ctx, [[278, 282], [300, 282], [298, 272], [280, 272]], '#d8bc8e');
  ellipse(ctx, 289, 300, 10, 7, '#c98a4a');
}

function flourAndMouse(ctx, twin) {
  // Flour sacks in the corner; a mouse visits only the original.
  fillRR(ctx, 34, 372, 76, 76, 14, '#e8dcc2');
  fillRR(ctx, 34, 372, 76, 18, 8, '#d8c8a8');
  ellipse(ctx, 72, 418, 22, 15, '#fdf6e3');
  ctx.fillStyle = '#8a6a3a';
  ctx.font = 'bold 15px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.fillText('FLOUR', 72, 424);
  fillRR(ctx, 96, 398, 60, 50, 12, '#ded0b2');
  ellipse(ctx, 126, 426, 16, 11, '#fdf6e3');
  // Spilled flour and tiny footprints.
  ellipse(ctx, 120, 450, 44, 8, 'rgba(253,246,227,0.85)');
  if (!twin) {
    ellipse(ctx, 104, 392, 20, 13, '#9a8a7a');
    circle(ctx, 122, 386, 10, '#9a8a7a');
    circle(ctx, 116, 376, 7, '#9a8a7a');
    circle(ctx, 116, 376, 3.5, '#e8b8c4');
    circle(ctx, 126, 384, 2.2, '#2b2118');
    circle(ctx, 131, 390, 2.5, '#d96b8a');
    ctx.strokeStyle = '#c9a8a8';
    ctx.lineWidth = 3;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(86, 396);
    ctx.quadraticCurveTo(60, 404, 52, 388);
    ctx.stroke();
    line(ctx, 128, 392, 140, 390, 'rgba(90,80,70,0.7)', 1.5);
    line(ctx, 128, 394, 140, 396, 'rgba(90,80,70,0.7)', 1.5);
  }
  // Rolling pin and wheat sheaf.
  ctx.save();
  ctx.translate(66, 352);
  ctx.rotate(-0.18);
  fillRR(ctx, -34, -8, 68, 16, 8, '#d8b88a');
  fillRR(ctx, -48, -4, 16, 8, 4, '#a87c4a');
  fillRR(ctx, 32, -4, 16, 8, 4, '#a87c4a');
  ctx.restore();
}

export function draw(ctx, twin) {
  vgrad(ctx, 0, 0, 580, 460, [[0, '#f7e3c2'], [0.7, '#f2d8ae'], [1, '#e8c491']]);
  // Tiled wall band.
  ctx.fillStyle = 'rgba(125,160,150,0.35)';
  ctx.fillRect(0, 196, 580, 44);
  for (let i = 0; i < 15; i++) line(ctx, i * 40, 196, i * 40, 240, 'rgba(90,120,110,0.35)', 2);
  line(ctx, 0, 196, 580, 196, 'rgba(90,120,110,0.5)', 2);
  line(ctx, 0, 240, 580, 240, 'rgba(90,120,110,0.5)', 2);
  // Floor.
  ctx.fillStyle = '#b98a5e';
  ctx.fillRect(0, 448, 580, 12);
  lamp(ctx, 92, true);
  lamp(ctx, 188, !twin);   // twin lamp is dark
  lamp(ctx, 284, true);
  // Bunting of paper flags over the counter.
  ctx.strokeStyle = '#8a6a3a';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(330, 40);
  ctx.quadraticCurveTo(430, 84, 552, 34);
  ctx.stroke();
  const cols = ['#c65b39', '#d9a441', '#5d8a6b', '#d96b8a', '#4a7a9a'];
  for (let i = 0; i < 7; i++) {
    const t = (i + 0.5) / 7;
    const mt = 1 - t;
    const x = mt * mt * 330 + 2 * mt * t * 430 + t * t * 552;
    const y = mt * mt * 40 + 2 * mt * t * 84 + t * t * 34;
    poly(ctx, [[x - 11, y], [x + 11, y], [x, y + 24]], cols[i % cols.length]);
  }
  shelfGoods(ctx, twin);
  chalkboard(ctx, twin);
  counter(ctx, twin);
  flourAndMouse(ctx, twin);
  speckle(ctx, 580, 460, 9001, 440, '#8a5a2a', 0.05);
  vignette(ctx, 580, 460, 0.13);
}
