// Scene 5 — Mountain Camp Night. Seven differences: the moon's phase,
// the owl's eyes, the tent window's shape, one firefly, the backpack
// pocket, a star from the constellation, and a mushroom on the log.
import { grad, fillRR, circ, ell, poly, line, shadow, speckle, star, rng } from './art.js';

export const camp = {
  id: 'camp',
  diffs: [
    { x: 512, y: 86, r: 29, label: 'The moon changed phase' },
    { x: 98, y: 152, r: 23, label: 'The owl closed its eyes' },
    { x: 198, y: 358, r: 25, label: 'The tent window changed shape' },
    { x: 454, y: 302, r: 21, label: 'A firefly is missing' },
    { x: 358, y: 479, r: 21, label: 'The backpack pocket changed colour' },
    { x: 302, y: 98, r: 21, label: 'A star left the constellation' },
    { x: 502, y: 488, r: 21, label: 'A mushroom is missing from the log' },
  ],
  draw(ctx, variant, t) {
    grad(ctx, 0, 0, 604, 380, '#141b3d', '#2c3a6b');
    speckle(ctx, 0, 0, 604, 300, 170, 'rgba(255,250,230,0.85)', 97, 1.5);
    // Milky way band.
    speckle(ctx, 60, 10, 420, 130, 130, 'rgba(200,215,255,0.35)', 101, 2.4);
    drawConstellation(ctx, variant);
    drawMoon(ctx, variant);
    drawPeaks(ctx);
    drawPines(ctx);
    grad(ctx, 0, 400, 604, 144, '#1e3a3a', '#142b2b');
    speckle(ctx, 0, 410, 604, 130, 90, 'rgba(120,200,160,0.16)', 103, 2);
    drawOwl(ctx, variant, t);
    drawTent(ctx, variant);
    drawFire(ctx, t);
    drawBackpack(ctx, variant);
    drawLogAndMushrooms(ctx, variant);
    drawFireflies(ctx, variant, t);
    drawLantern(ctx, t);
  },
};

function drawConstellation(ctx, variant) {
  const stars = [[196, 72], [232, 88], [268, 82], [302, 98], [330, 124], [318, 152], [284, 146]];
  ctx.strokeStyle = 'rgba(190,210,255,0.4)';
  ctx.lineWidth = 1.8;
  ctx.beginPath();
  stars.forEach(([x, y], i) => {
    // Difference: the fourth star, and its two links, are gone.
    if (variant === 1 && i === 3) return;
    if (i === 0 || (variant === 1 && i === 4)) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  });
  ctx.stroke();
  stars.forEach(([x, y], i) => {
    if (variant === 1 && i === 3) return;
    star(ctx, x, y, i === 3 ? 8 : 6, '#fff6d8');
  });
}

function drawMoon(ctx, variant) {
  circ(ctx, 512, 86, 52, 'rgba(255,240,200,0.14)');
  circ(ctx, 512, 86, 36, '#f7ead2');
  circ(ctx, 500, 74, 7, 'rgba(200,180,150,0.5)');
  circ(ctx, 524, 98, 5.5, 'rgba(200,180,150,0.45)');
  circ(ctx, 518, 68, 4, 'rgba(200,180,150,0.4)');
  // Difference: a shadow bites the other side, fuller becomes crescent.
  ctx.fillStyle = '#1a2450';
  ctx.beginPath();
  if (variant === 0) ctx.arc(492, 78, 31, 0, Math.PI * 2);
  else ctx.arc(536, 80, 32, 0, Math.PI * 2);
  ctx.fill();
}

function drawPeaks(ctx) {
  poly(ctx, [[-20, 400], [110, 238], [240, 400]], '#33477e');
  poly(ctx, [[82, 276], [110, 238], [140, 278], [122, 268], [108, 282], [96, 266]], '#e8eef8');
  poly(ctx, [[170, 400], [320, 208], [470, 400]], '#2b3d70');
  poly(ctx, [[282, 254], [320, 208], [360, 256], [338, 244], [318, 262], [300, 242]], '#eef3fb');
  poly(ctx, [[400, 400], [520, 262], [630, 400]], '#33477e');
  poly(ctx, [[494, 296], [520, 262], [548, 298], [530, 288], [518, 302], [506, 286]], '#e8eef8');
}

function pine(ctx, x, y, s, color) {
  poly(ctx, [[x, y - 74 * s], [x - 24 * s, y - 30 * s], [x + 24 * s, y - 30 * s]], color);
  poly(ctx, [[x, y - 56 * s], [x - 29 * s, y - 8 * s], [x + 29 * s, y - 8 * s]], color);
  poly(ctx, [[x, y - 38 * s], [x - 34 * s, y + 14 * s], [x + 34 * s, y + 14 * s]], color);
  ctx.fillStyle = '#3a2a20';
  ctx.fillRect(x - 4 * s, y + 12 * s, 8 * s, 14 * s);
}

function drawPines(ctx) {
  const back = [[26, 402, 1.15], [84, 396, 0.9], [150, 404, 1.25], [452, 400, 1.1], [520, 396, 0.95], [578, 404, 1.2]];
  for (const [x, y, s] of back) pine(ctx, x, y, s, '#1c3a44');
  const front = [[8, 452, 1.5], [596, 456, 1.55]];
  for (const [x, y, s] of front) pine(ctx, x, y, s, '#122c33');
}

function drawOwl(ctx, variant, t) {
  // Branch reaching in from the left pine.
  ctx.strokeStyle = '#3a2a20';
  ctx.lineWidth = 11;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(-6, 196);
  ctx.quadraticCurveTo(60, 182, 132, 188);
  ctx.stroke();
  line(ctx, 60, 186, 44, 164, '#3a2a20', 6);
  for (const [x, y] of [[30, 178], [58, 170], [118, 180]]) {
    ell(ctx, x, y, 13, 8, '#1e4a44', 0.4);
    ell(ctx, x + 10, y + 6, 11, 7, '#26594f', -0.3);
  }
  const blink = variant === 1 ? 1 : (Math.sin(t * 0.7) > 0.985 ? 1 : 0);
  shadow(ctx, 98, 196, 26, 6, 0.25);
  ell(ctx, 98, 152, 25, 31, '#8a6a4a');
  ell(ctx, 98, 160, 17, 21, '#d9c39a');
  for (let i = 0; i < 3; i++) {
    ctx.strokeStyle = 'rgba(120,90,55,0.6)';
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.arc(98, 150 + i * 11, 10 - i * 1.5, Math.PI * 0.2, Math.PI * 0.8);
    ctx.stroke();
  }
  poly(ctx, [[78, 130], [84, 114], [92, 128]], '#8a6a4a');
  poly(ctx, [[104, 128], [112, 114], [118, 130]], '#8a6a4a');
  circ(ctx, 88, 140, 10.5, '#f4e8d0');
  circ(ctx, 108, 140, 10.5, '#f4e8d0');
  // Difference: wide amber eyes, or closed lids.
  if (blink) {
    ctx.strokeStyle = '#4a3525';
    ctx.lineWidth = 2.8;
    ctx.beginPath(); ctx.arc(88, 138, 6, Math.PI * 0.15, Math.PI * 0.85); ctx.stroke();
    ctx.beginPath(); ctx.arc(108, 138, 6, Math.PI * 0.15, Math.PI * 0.85); ctx.stroke();
  } else {
    circ(ctx, 88, 140, 5.6, '#f2a541');
    circ(ctx, 108, 140, 5.6, '#f2a541');
    circ(ctx, 88, 140, 2.8, '#1c1420');
    circ(ctx, 108, 140, 2.8, '#1c1420');
    circ(ctx, 86.4, 138.4, 1.3, '#ffffff');
    circ(ctx, 106.4, 138.4, 1.3, '#ffffff');
  }
  poly(ctx, [[94, 150], [102, 150], [98, 157]], '#e08a3c');
  ell(ctx, 74, 152, 9, 20, '#77572f', 0.25);
  ell(ctx, 122, 152, 9, 20, '#77572f', -0.25);
  line(ctx, 88, 182, 88, 190, '#e08a3c', 4);
  line(ctx, 108, 182, 108, 190, '#e08a3c', 4);
}

function drawTent(ctx, variant) {
  shadow(ctx, 198, 486, 128, 14, 0.3);
  // Guy ropes and pegs.
  line(ctx, 104, 392, 58, 478, 'rgba(230,220,200,0.6)', 2.4);
  line(ctx, 292, 392, 340, 478, 'rgba(230,220,200,0.6)', 2.4);
  circ(ctx, 58, 480, 4, '#c9b18a');
  circ(ctx, 340, 480, 4, '#c9b18a');
  // Dome tent, warm from the lantern inside.
  ctx.beginPath();
  ctx.moveTo(84, 484);
  ctx.quadraticCurveTo(92, 330, 198, 318);
  ctx.quadraticCurveTo(304, 330, 312, 484);
  ctx.closePath();
  const g = ctx.createLinearGradient(84, 318, 312, 484);
  g.addColorStop(0, '#e8763a');
  g.addColorStop(1, '#c65b39');
  ctx.fillStyle = g;
  ctx.fill();
  ctx.strokeStyle = 'rgba(120,50,25,0.55)';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(198, 318);
  ctx.quadraticCurveTo(160, 400, 152, 484);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(198, 318);
  ctx.quadraticCurveTo(238, 400, 246, 484);
  ctx.stroke();
  // Door, half open with light spilling out.
  poly(ctx, [[176, 484], [198, 392], [222, 484]], '#7a3a20');
  poly(ctx, [[186, 484], [198, 410], [212, 484]], '#ffd98a');
  // Difference: round window or triangular window.
  if (variant === 0) {
    circ(ctx, 198, 358, 17, '#ffe9b0');
    ctx.strokeStyle = '#7a3a20';
    ctx.lineWidth = 4;
    ctx.beginPath(); ctx.arc(198, 358, 17, 0, Math.PI * 2); ctx.stroke();
    line(ctx, 181, 358, 215, 358, '#7a3a20', 3);
  } else {
    poly(ctx, [[198, 338], [220, 376], [176, 376]], '#ffe9b0', '#7a3a20');
    line(ctx, 198, 344, 198, 376, '#7a3a20', 3);
  }
  // Bunting across the tent front.
  const flagColors = ['#f2a541', '#1f7a72', '#ef7fa8', '#4a6fa5', '#f2a541'];
  ctx.strokeStyle = 'rgba(60,35,20,0.7)';
  ctx.lineWidth = 2.2;
  ctx.beginPath();
  ctx.moveTo(108, 380);
  ctx.quadraticCurveTo(198, 408, 290, 380);
  ctx.stroke();
  flagColors.forEach((c, i) => {
    const x = 132 + i * 34;
    const y = 392 + Math.sin((i / 4) * Math.PI) * 8;
    poly(ctx, [[x - 10, y], [x + 10, y], [x, y + 18]], c);
  });
  // Groundsheet and a pair of boots by the door.
  ell(ctx, 198, 488, 122, 12, '#14554f');
  fillRR(ctx, 238, 462, 15, 24, 5, '#5d3a20');
  fillRR(ctx, 238, 478, 24, 10, 5, '#5d3a20');
  fillRR(ctx, 268, 462, 15, 24, 5, '#6e4525');
  fillRR(ctx, 268, 478, 24, 10, 5, '#6e4525');
}

function drawFire(ctx, t) {
  shadow(ctx, 448, 500, 76, 12, 0.3);
  circ(ctx, 448, 452, 74, 'rgba(255,150,70,0.14)');
  // Stone ring.
  for (let i = 0; i < 9; i++) {
    const a = (i / 9) * Math.PI * 2;
    ell(ctx, 448 + Math.cos(a) * 52, 486 + Math.sin(a) * 15, 13, 9, '#5a6472');
  }
  // Logs.
  ctx.save();
  ctx.translate(448, 484);
  for (const rot of [-0.5, 0.15, 0.65]) {
    ctx.save();
    ctx.rotate(rot);
    fillRR(ctx, -42, -8, 84, 16, 8, '#6e4525');
    circ(ctx, 40, 0, 8, '#c99a5e');
    circ(ctx, 40, 0, 4.5, '#a87c44');
    ctx.restore();
  }
  ctx.restore();
  // Flames, same flicker in both panels.
  const flick = Math.sin(t * 9) * 3 + Math.sin(t * 15.7) * 2;
  flame(ctx, 448, 486, 34, 78 + flick, '#e4572e');
  flame(ctx, 448, 486, 24, 58 + flick * 0.7, '#f28c3a');
  flame(ctx, 448, 486, 14, 38 + flick * 0.5, '#ffd95e');
  // Sparks rising on a loop.
  const rand = rng(109);
  for (let i = 0; i < 14; i++) {
    const phase = (t * 0.24 + rand()) % 1;
    const x = 448 + (rand() - 0.5) * 44 + Math.sin(phase * 9 + i) * 7;
    const y = 452 - phase * 96;
    circ(ctx, x, y, 2.2 * (1 - phase) + 0.6, `rgba(255,190,90,${0.9 * (1 - phase)})`);
  }
  // Marshmallow on a stick, resting on a stone.
  line(ctx, 392, 508, 438, 452, '#a8895c', 3.4);
  fillRR(ctx, 432, 440, 17, 15, 6, '#fdf6e9');
  ell(ctx, 440, 452, 8, 4, '#e8b04b');
  // Enamel mugs on the sitting log.
  fillRR(ctx, 352, 486, 22, 20, 4, '#d64541');
  ctx.beginPath(); ctx.arc(376, 496, 7, -Math.PI / 2, Math.PI / 2);
  ctx.strokeStyle = '#d64541'; ctx.lineWidth = 4; ctx.stroke();
  fillRR(ctx, 520, 486, 22, 20, 4, '#1f7a72');
  ctx.beginPath(); ctx.arc(518, 496, 7, Math.PI / 2, Math.PI * 1.5);
  ctx.strokeStyle = '#1f7a72'; ctx.lineWidth = 4; ctx.stroke();
}

function flame(ctx, x, y, w, h, color) {
  ctx.beginPath();
  ctx.moveTo(x - w / 2, y);
  ctx.quadraticCurveTo(x - w / 2, y - h * 0.55, x, y - h);
  ctx.quadraticCurveTo(x + w / 2, y - h * 0.55, x + w / 2, y);
  ctx.quadraticCurveTo(x, y + 8, x - w / 2, y);
  ctx.fillStyle = color;
  ctx.fill();
}

function drawBackpack(ctx, variant) {
  shadow(ctx, 358, 512, 42, 9, 0.3);
  fillRR(ctx, 326, 430, 64, 80, 20, '#4a6fa5');
  fillRR(ctx, 326, 430, 64, 26, 13, '#3c5c8a');
  // Difference: the front pocket.
  fillRR(ctx, 340, 462, 36, 34, 10, variant === 0 ? '#e4572e' : '#1f7a72');
  line(ctx, 340, 474, 376, 474, 'rgba(40,30,50,0.45)', 3);
  circ(ctx, 358, 474, 3.4, '#f2d06b');
  // Rolled sleeping mat on top, straps down the sides.
  fillRR(ctx, 320, 408, 76, 24, 12, '#8e4585');
  ell(ctx, 396, 420, 10, 12, '#b06ab0');
  ell(ctx, 396, 420, 5, 7, '#8e4585');
  line(ctx, 338, 432, 338, 508, 'rgba(40,30,50,0.4)', 5);
  line(ctx, 378, 432, 378, 508, 'rgba(40,30,50,0.4)', 5);
  // Water bottle in the side pocket.
  fillRR(ctx, 392, 462, 17, 40, 7, '#7fc4d8');
  fillRR(ctx, 396, 452, 9, 12, 3, '#4a90b8');
}

function drawLogAndMushrooms(ctx, variant) {
  // Sitting log right of the fire.
  fillRR(ctx, 478, 500, 112, 26, 13, '#6e4525');
  ell(ctx, 590, 513, 13, 13, '#c99a5e');
  ell(ctx, 590, 513, 7, 7, '#a87c44');
  line(ctx, 492, 508, 576, 508, 'rgba(50,30,15,0.5)', 3);
  line(ctx, 492, 518, 576, 518, 'rgba(50,30,15,0.4)', 3);
  // Mushrooms clustered at its left end. Difference: the middle one.
  mushroom(ctx, 486, 502, 1);
  if (variant === 0) mushroom(ctx, 502, 496, 1.25);
  mushroom(ctx, 518, 503, 0.85);
  // A guitar leaning on the log.
  ctx.save();
  ctx.translate(556, 462);
  ctx.rotate(0.32);
  ell(ctx, 0, 22, 24, 20, '#c9823e');
  ell(ctx, 0, 2, 18, 16, '#d99a4e');
  circ(ctx, 0, 10, 8, '#4a2c18');
  fillRR(ctx, -5, -52, 10, 46, 4, '#8a5a33');
  fillRR(ctx, -8, -66, 16, 16, 4, '#6e4525');
  ctx.restore();
}

function mushroom(ctx, x, y, s) {
  fillRR(ctx, x - 4 * s, y - 12 * s, 8 * s, 13 * s, 3 * s, '#f4ecd8');
  ctx.beginPath();
  ctx.arc(x, y - 11 * s, 13 * s, Math.PI, 0);
  ctx.fillStyle = '#d64541';
  ctx.fill();
  circ(ctx, x - 5 * s, y - 17 * s, 2.6 * s, '#fdf6e9');
  circ(ctx, x + 4 * s, y - 20 * s, 2.2 * s, '#fdf6e9');
  circ(ctx, x + 7 * s, y - 13 * s, 1.8 * s, '#fdf6e9');
}

function drawFireflies(ctx, variant, t) {
  const spots = [[120, 356], [330, 330], [454, 302], [548, 352], [262, 392], [70, 420]];
  spots.forEach(([x, y], i) => {
    // Difference: the bright one over the clearing.
    if (variant === 1 && i === 2) return;
    const driftX = Math.sin(t * 0.8 + i * 2.1) * 9;
    const driftY = Math.cos(t * 1.1 + i * 1.6) * 6;
    const pulse = 0.55 + 0.45 * Math.sin(t * 2.4 + i * 2.4);
    circ(ctx, x + driftX, y + driftY, 11, `rgba(255,240,150,${0.22 * pulse})`);
    circ(ctx, x + driftX, y + driftY, 3.4, `rgba(255,246,180,${0.55 + 0.45 * pulse})`);
  });
}

function drawLantern(ctx, t) {
  // On a stump left of the tent.
  fillRR(ctx, 40, 486, 44, 40, 8, '#6e4525');
  ell(ctx, 62, 488, 22, 8, '#c99a5e');
  ell(ctx, 62, 488, 12, 4.5, '#a87c44');
  circ(ctx, 62, 452, 40 + Math.sin(t * 3.1) * 2, 'rgba(255,205,110,0.16)');
  fillRR(ctx, 48, 428, 28, 40, 8, '#2b2135');
  fillRR(ctx, 53, 434, 18, 28, 6, '#ffd98a');
  flame(ctx, 62, 458, 11, 20 + Math.sin(t * 8) * 2, '#f28c3a');
  ctx.beginPath();
  ctx.arc(62, 428, 13, Math.PI, 0);
  ctx.strokeStyle = '#2b2135';
  ctx.lineWidth = 4;
  ctx.stroke();
}
