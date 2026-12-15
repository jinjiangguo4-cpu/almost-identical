// Scene 4 — The Bakery Counter. Six differences: a jar of jam changing
// flavour, the chalkboard sketch redrawn, a loaf gone from the top shelf,
// a pendant lamp gone dark, the cherry off the domed cake, and a mouse
// that is no longer peeking from the flour sack.
import { grad, fillRR, circ, ell, poly, line, shadow, speckle, star, text } from './art.js';

export const bakery = {
  id: 'bakery',
  diffs: [
    { x: 150, y: 220, r: 23, label: 'One jar of jam changed flavour' },
    { x: 512, y: 202, r: 25, label: 'The chalkboard sketch was redrawn' },
    { x: 356, y: 126, r: 25, label: 'A loaf is missing from the top shelf' },
    { x: 302, y: 88, r: 23, label: 'The middle pendant lamp is dark' },
    { x: 302, y: 394, r: 21, label: 'The cherry is off the domed cake' },
    { x: 122, y: 466, r: 21, label: 'The mouse left the flour sack' },
  ],
  draw(ctx, variant, t) {
    grad(ctx, 0, 0, 604, 544, '#fdf0dc', '#f6ddba');
    drawTiles(ctx);
    drawAwning(ctx);
    drawLamps(ctx, variant, t);
    drawShelves(ctx, variant);
    drawChalkboard(ctx, variant);
    drawCounter(ctx, variant);
    drawFlourSack(ctx, variant);
    drawStools(ctx);
  },
};

function drawTiles(ctx) {
  ctx.strokeStyle = 'rgba(190,150,100,0.28)';
  ctx.lineWidth = 2;
  for (let x = 0; x <= 604; x += 52) line(ctx, x, 64, x, 400, 'rgba(190,150,100,0.28)', 2);
  for (let y = 64; y <= 400; y += 52) line(ctx, 0, y, 604, y, 'rgba(190,150,100,0.28)', 2);
  grad(ctx, 0, 470, 604, 74, '#b07a4a', '#8f5f36');
  for (let i = 0; i < 8; i++) line(ctx, i * 86, 470, i * 86 - 20, 544, 'rgba(90,55,25,0.35)', 2.4);
}

function drawAwning(ctx) {
  for (let i = 0; i < 12; i++) {
    const x = i * 52 - 6;
    ctx.fillStyle = i % 2 ? '#fdf6e9' : '#d64541';
    ctx.fillRect(x, 0, 52, 44);
    ctx.beginPath();
    ctx.arc(x + 26, 44, 26, 0, Math.PI);
    ctx.fill();
  }
  ctx.fillStyle = 'rgba(120,40,35,0.18)';
  ctx.fillRect(0, 40, 604, 6);
}

function drawLamps(ctx, variant, t) {
  [120, 302, 484].forEach((x, i) => {
    line(ctx, x, 52, x, 78, '#4a3525', 3.4);
    // Difference: the middle lamp is dark.
    const lit = !(variant === 1 && i === 1);
    if (lit) circ(ctx, x, 96, 44 + Math.sin(t * 2.6 + i) * 2, 'rgba(255,205,110,0.20)');
    poly(ctx, [[x - 30, 104], [x + 30, 104], [x + 15, 76], [x - 15, 76]], '#1f7a72');
    circ(ctx, x, 106, 9, lit ? '#ffe9b0' : '#8a8296');
  });
}

function loaf(ctx, x, y, w, color) {
  ell(ctx, x, y, w / 2, w * 0.30, color);
  ctx.strokeStyle = 'rgba(120,70,30,0.55)';
  ctx.lineWidth = 2.6;
  ctx.lineCap = 'round';
  for (let i = -1; i <= 1; i++) {
    ctx.beginPath();
    ctx.moveTo(x + i * w * 0.22 - 6, y - w * 0.16);
    ctx.lineTo(x + i * w * 0.22 + 6, y - w * 0.05);
    ctx.stroke();
  }
}

function jar(ctx, x, y, contents) {
  fillRR(ctx, x - 17, y - 26, 34, 52, 8, 'rgba(230,242,245,0.85)');
  fillRR(ctx, x - 13, y - 12, 26, 34, 6, contents);
  fillRR(ctx, x - 15, y - 34, 30, 10, 4, '#c65b39');
  ctx.fillStyle = 'rgba(255,255,255,0.55)';
  ctx.fillRect(x - 11, y - 20, 6, 38);
  circ(ctx, x, y + 5, 7, '#fdf6e9');
}

function drawShelves(ctx, variant) {
  // Top shelf: loaves. Difference: one loaf missing.
  fillRR(ctx, 44, 146, 380, 12, 5, '#8a5a33');
  line(ctx, 70, 158, 70, 176, '#6e4525', 6);
  line(ctx, 398, 158, 398, 176, '#6e4525', 6);
  const loaves = [[84, '#e0a458'], [152, '#c9823e'], [220, '#e8b04b'], [288, '#c9823e'], [356, '#e0a458']];
  loaves.forEach(([x, c], i) => {
    if (i === 4 && variant === 1) return;
    loaf(ctx, x, 128, 62, c);
  });
  // A pretzel hanging at the end of the shelf.
  ctx.strokeStyle = '#b07a3c';
  ctx.lineWidth = 9;
  ctx.beginPath(); ctx.arc(404, 122, 15, 0, Math.PI * 2); ctx.stroke();
  line(ctx, 393, 112, 415, 134, '#b07a3c', 8);
  line(ctx, 415, 112, 393, 134, '#b07a3c', 8);
  speckle(ctx, 388, 104, 34, 36, 10, '#fdf6e9', 83, 1.6);

  // Middle shelf: jam jars and bottles. Difference: one jar's flavour.
  fillRR(ctx, 44, 248, 380, 12, 5, '#8a5a33');
  line(ctx, 70, 260, 70, 278, '#6e4525', 6);
  line(ctx, 398, 260, 398, 278, '#6e4525', 6);
  jar(ctx, 84, 220, '#c22f4e');
  jar(ctx, 150, 220, variant === 0 ? '#c22f4e' : '#5da34c');
  jar(ctx, 216, 220, '#f2a541');
  jar(ctx, 282, 220, '#8e4585');
  // Bottles of cordial.
  for (const [x, c] of [[340, '#1f7a72'], [376, '#e4572e']]) {
    fillRR(ctx, x - 13, 196, 26, 52, 7, c);
    fillRR(ctx, x - 6, 178, 12, 22, 4, c);
    fillRR(ctx, x - 7, 172, 14, 8, 3, '#8a5a33');
    fillRR(ctx, x - 9, 214, 18, 20, 3, '#fdf6e9');
    circ(ctx, x, 224, 5, c);
  }
  // Lower shelf: croissant basket and stacked bowls.
  fillRR(ctx, 44, 348, 300, 12, 5, '#8a5a33');
  poly(ctx, [[70, 348], [196, 348], [184, 306], [82, 306]], '#c99a5e');
  for (let i = 0; i < 4; i++) line(ctx, 84 + i * 30, 310, 90 + i * 28, 344, 'rgba(120,80,40,0.55)', 3.4);
  for (const [x, y] of [[104, 304], [134, 296], [164, 304]]) croissant(ctx, x, y);
  for (let i = 0; i < 3; i++) {
    ctx.beginPath();
    ctx.arc(252, 330 - i * 13, 30, Math.PI * 0.08, Math.PI * 0.92);
    ctx.strokeStyle = ['#4a6fa5', '#e4572e', '#1f7a72'][i];
    ctx.lineWidth = 9;
    ctx.stroke();
  }
  // Rolling pin and wheat sheaf decoration.
  fillRR(ctx, 300, 322, 52, 16, 8, '#e0b57e');
  fillRR(ctx, 288, 326, 14, 8, 4, '#b07a4a');
  fillRR(ctx, 350, 326, 14, 8, 4, '#b07a4a');
}

function croissant(ctx, x, y) {
  ctx.strokeStyle = '#e0a458';
  ctx.lineWidth = 13;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.arc(x, y, 15, Math.PI * 1.05, Math.PI * 1.95);
  ctx.stroke();
  ctx.strokeStyle = 'rgba(140,85,35,0.6)';
  ctx.lineWidth = 2.4;
  for (let i = -1; i <= 1; i++) {
    ctx.beginPath();
    ctx.moveTo(x + i * 11, y - 16);
    ctx.lineTo(x + i * 11, y - 6);
    ctx.stroke();
  }
}

function drawChalkboard(ctx, variant) {
  fillRR(ctx, 446, 128, 132, 196, 8, '#5d3a20');
  fillRR(ctx, 456, 138, 112, 176, 5, '#2e4038');
  text(ctx, 'TODAY', 512, 162, 19, '#fdf6e9', 'center', 700, 'Georgia, serif');
  line(ctx, 478, 178, 546, 178, 'rgba(253,246,233,0.6)', 2.4);
  // Difference: the chalk sketch, croissant or star.
  if (variant === 0) {
    ctx.strokeStyle = '#fdf6e9';
    ctx.lineWidth = 6;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.arc(512, 214, 24, Math.PI * 1.05, Math.PI * 1.95);
    ctx.stroke();
    for (let i = -1; i <= 1; i++) line(ctx, 512 + i * 15, 192, 512 + i * 15, 204, '#fdf6e9', 3);
  } else {
    star(ctx, 512, 202, 24, '#fdf6e9');
  }
  // Chalk menu lines with prices as dots.
  const rows = [242, 264, 286];
  rows.forEach((y, i) => {
    line(ctx, 470, y, 516 - i * 8, y, 'rgba(253,246,233,0.75)', 4);
    circ(ctx, 540, y, 3.4, '#ffd95e');
    circ(ctx, 552, y, 3.4, '#ffd95e');
  });
  text(ctx, 'fresh daily', 512, 306, 14, '#ffd95e', 'center', 400, 'Georgia, serif');
}

function drawCounter(ctx, variant) {
  shadow(ctx, 302, 532, 270, 12, 0.16);
  fillRR(ctx, 36, 448, 532, 86, 10, '#8a5a33');
  fillRR(ctx, 36, 448, 532, 18, 9, '#a87347');
  for (let i = 0; i < 6; i++) {
    fillRR(ctx, 60 + i * 86, 482, 64, 38, 6, '#7a4a2b');
    circ(ctx, 92 + i * 86, 501, 4.5, '#f2a541');
  }
  // Glass display case with pastries, left.
  fillRR(ctx, 56, 382, 168, 66, 8, 'rgba(200,230,238,0.5)');
  fillRR(ctx, 56, 382, 168, 66, 8, 'rgba(0,0,0,0)');
  ctx.strokeStyle = '#9aa3ad';
  ctx.lineWidth = 3;
  ctx.stroke();
  line(ctx, 56, 414, 224, 414, 'rgba(154,163,173,0.7)', 2.4);
  const pastryColors = ['#ef7fa8', '#f2a541', '#8e4585', '#e4572e'];
  pastryColors.forEach((c, i) => {
    const x = 84 + i * 40;
    fillRR(ctx, x - 13, 428, 26, 16, 5, '#f7ead2');
    circ(ctx, x, 426, 9, c);
    circ(ctx, x, 420, 3.6, '#c22f4e');
  });
  pastryColors.forEach((c, i) => {
    const x = 84 + i * 40;
    ell(ctx, x, 402, 14, 10, '#e0a458');
    circ(ctx, x, 396, 5, c);
  });
  // The domed cake, centre. Difference: its cherry.
  ell(ctx, 302, 448, 62, 11, '#e8edf2');
  line(ctx, 302, 448, 302, 462, '#9aa3ad', 7);
  fillRR(ctx, 258, 404, 88, 42, 9, '#f7c8d8');
  fillRR(ctx, 258, 404, 88, 15, 7, '#fdf6e9');
  for (let i = 0; i < 5; i++) circ(ctx, 272 + i * 16, 432, 5.5, '#ef7fa8');
  if (variant === 0) {
    circ(ctx, 302, 396, 9, '#c22f4e');
    circ(ctx, 299, 393, 3, 'rgba(255,255,255,0.65)');
    line(ctx, 302, 388, 310, 378, '#3d8a4a', 2.4);
  }
  ctx.beginPath();
  ctx.arc(302, 448, 58, Math.PI, 0);
  ctx.fillStyle = 'rgba(200,230,238,0.28)';
  ctx.fill();
  ctx.strokeStyle = 'rgba(154,163,173,0.8)';
  ctx.lineWidth = 3;
  ctx.stroke();
  circ(ctx, 302, 386, 7, '#9aa3ad');
  // Brass scale, right.
  line(ctx, 470, 448, 470, 386, '#b08a3c', 7);
  ell(ctx, 470, 452, 34, 9, '#b08a3c');
  line(ctx, 414, 392, 526, 392, '#b08a3c', 5);
  circ(ctx, 470, 392, 8, '#8a6a2c');
  for (const x of [414, 526]) {
    line(ctx, x, 392, x - 20, 424, '#8a6a2c', 2.4);
    line(ctx, x, 392, x + 20, 424, '#8a6a2c', 2.4);
    ctx.beginPath();
    ctx.arc(x, 424, 24, Math.PI * 0.1, Math.PI * 0.9);
    ctx.strokeStyle = '#b08a3c';
    ctx.lineWidth = 6;
    ctx.stroke();
  }
  loaf(ctx, 414, 418, 44, '#e0a458');
  circ(ctx, 514, 420, 9, '#9aa3ad');
  circ(ctx, 534, 422, 7, '#9aa3ad');
  // A small potted herb by the till end.
  poly(ctx, [[540, 448], [568, 448], [562, 424], [546, 424]], '#c65b39');
  for (let i = 0; i < 5; i++) {
    const a = -Math.PI / 2 + (i - 2) * 0.45;
    line(ctx, 554, 426, 554 + Math.cos(a) * 26, 426 + Math.sin(a) * 26, '#3d8a4a', 4);
    circ(ctx, 554 + Math.cos(a) * 28, 426 + Math.sin(a) * 28, 6, '#4da35c');
  }
}

function drawFlourSack(ctx, variant) {
  // Sits on the floor left of the counter... in front of it, bottom-left.
  poly(ctx, [[76, 534], [168, 534], [158, 472], [86, 472]], '#e8dcc2');
  ell(ctx, 122, 472, 37, 12, '#f4ecd8');
  ell(ctx, 122, 470, 28, 8, '#ffffff');
  text(ctx, 'FLOUR', 122, 508, 17, '#a8895c', 'center', 700, 'Georgia, serif');
  // Difference: the mouse peeking over the rim.
  if (variant === 0) {
    circ(ctx, 106, 458, 9, '#9aa3ad');
    circ(ctx, 138, 458, 9, '#9aa3ad');
    circ(ctx, 106, 458, 4.5, '#efb7c4');
    circ(ctx, 138, 458, 4.5, '#efb7c4');
    ell(ctx, 122, 468, 17, 12, '#aeb6bf');
    circ(ctx, 115, 465, 2.6, '#2b2135');
    circ(ctx, 129, 465, 2.6, '#2b2135');
    circ(ctx, 122, 472, 3, '#d97b8f');
  }
}

function drawStools(ctx) {
  for (const x of [250, 356, 462]) {
    ell(ctx, x, 540, 34, 8, 'rgba(60,35,15,0.25)');
    fillRR(ctx, x - 30, 512, 60, 13, 7, '#c65b39');
    line(ctx, x - 20, 525, x - 24, 544, '#6e4525', 6);
    line(ctx, x + 20, 525, x + 24, 544, '#6e4525', 6);
  }
}
