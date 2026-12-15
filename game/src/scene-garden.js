// Scene 3 — The Garden Party. Six differences: a balloon repainted, one
// bunting flag losing its stripes, a cherry missing from the cake, a
// butterfly with plain wings, one flower the wrong colour, and the dog
// wearing a different bandana.
import { grad, fillRR, circ, ell, poly, line, shadow, speckle, cloud, flower, leaf, rng } from './art.js';

export const garden = {
  id: 'garden',
  diffs: [
    { x: 524, y: 146, r: 27, label: 'One balloon changed colour' },
    { x: 320, y: 136, r: 23, label: 'A bunting flag lost its stripes' },
    { x: 272, y: 350, r: 21, label: 'A cherry is missing from the cake' },
    { x: 118, y: 428, r: 23, label: 'The butterfly lost its wing spots' },
    { x: 478, y: 500, r: 21, label: 'One flower in the bed is the wrong colour' },
    { x: 477, y: 458, r: 21, label: 'The dog is wearing a different bandana' },
  ],
  draw(ctx, variant, t) {
    grad(ctx, 0, 0, 604, 300, '#a8dcf0', '#e6f7e3');
    circ(ctx, 70, 64, 30, '#ffd95e');
    circ(ctx, 70, 64, 42, 'rgba(255,217,94,0.3)');
    cloud(ctx, 250, 58, 0.95, '#ffffff');
    cloud(ctx, 470, 44, 0.75, '#ffffff');
    cloud(ctx, 380, 104, 0.6, 'rgba(255,255,255,0.9)');
    drawFence(ctx);
    grad(ctx, 0, 300, 604, 244, '#8fce6e', '#5da34c');
    speckle(ctx, 0, 310, 604, 230, 150, 'rgba(40,110,45,0.25)', 61, 2);
    drawGrassTufts(ctx);
    drawTree(ctx, t);
    drawBunting(ctx, variant);
    drawBalloons(ctx, variant, t);
    drawBlanket(ctx, variant);
    drawDog(ctx, variant, t);
    drawFlowerBeds(ctx, variant);
    drawButterfly(ctx, variant, t);
    drawWateringCan(ctx);
  },
};

function drawFence(ctx) {
  ctx.fillStyle = '#f3e6cf';
  for (let x = 6; x < 604; x += 34) {
    poly(ctx, [[x, 268], [x + 11, 254], [x + 22, 268], [x + 22, 318], [x, 318]], '#f3e6cf');
  }
  ctx.fillStyle = '#e4d2b2';
  ctx.fillRect(0, 282, 604, 8);
  ctx.fillRect(0, 304, 604, 8);
  // Hedge blobs behind the fence gaps.
  for (let i = 0; i < 7; i++) ell(ctx, 40 + i * 88, 262, 44, 26, '#6fb463');
}

function drawGrassTufts(ctx) {
  const rand = rng(67);
  ctx.strokeStyle = 'rgba(45,120,55,0.65)';
  ctx.lineWidth = 2.2;
  ctx.lineCap = 'round';
  for (let i = 0; i < 70; i++) {
    const x = rand() * 604;
    const y = 326 + rand() * 206;
    const h = 7 + rand() * 8;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x - 3, y - h);
    ctx.moveTo(x + 3, y);
    ctx.lineTo(x + 5, y - h - 2);
    ctx.stroke();
  }
  // Stepping stones to the blanket.
  ell(ctx, 120, 520, 30, 10, '#cfc4ae');
  ell(ctx, 176, 496, 26, 9, '#bfb298');
  ell(ctx, 226, 474, 22, 8, '#cfc4ae');
}

function drawTree(ctx, t) {
  shadow(ctx, 128, 452, 92, 14, 0.16);
  poly(ctx, [[112, 452], [126, 300], [142, 300], [152, 452]], '#7a4a2b');
  line(ctx, 132, 330, 84, 262, '#7a4a2b', 13);
  line(ctx, 136, 318, 196, 250, '#7a4a2b', 11);
  const sway = Math.sin(t * 0.9) * 2;
  const blobs = [[128, 196, 86], [66, 240, 56], [196, 238, 58], [96, 150, 58], [168, 152, 56]];
  for (const [x, y, r] of blobs) circ(ctx, x + sway, y, r, '#4da35c');
  for (const [x, y, r] of blobs) circ(ctx, x + sway - r * 0.25, y - r * 0.3, r * 0.55, '#63b96f');
  speckle(ctx, 30, 110, 220, 190, 80, 'rgba(30,90,40,0.3)', 71, 3);
  // Apples.
  const apples = [[84, 206], [150, 168], [196, 226], [116, 258], [64, 262], [172, 128], [104, 140]];
  for (const [x, y] of apples) {
    circ(ctx, x + sway, y, 8, '#d64541');
    circ(ctx, x + sway - 2.5, y - 2.5, 2.6, 'rgba(255,255,255,0.6)');
    leaf(ctx, x + sway + 2, y - 7, 11, -0.7, '#3d8a4a');
  }
  // A swing hanging from the right branch.
  line(ctx, 196, 252, 188, 356, '#a8895c', 3.4);
  line(ctx, 216, 258, 224, 356, '#a8895c', 3.4);
  fillRR(ctx, 180, 356, 52, 10, 4, '#b07a4a');
}

function flagPos(i) {
  const f = i / 8;
  return { x: 168 + i * 38, y: 96 + Math.sin(f * Math.PI) * 34 - i * 1.1 };
}

function drawBunting(ctx, variant) {
  const colors = ['#e4572e', '#f2a541', '#1f7a72', '#ef7fa8', '#4a6fa5', '#8e4585', '#d64541', '#3d8a4a', '#f2a541'];
  ctx.strokeStyle = 'rgba(90,70,50,0.75)';
  ctx.lineWidth = 2.4;
  ctx.beginPath();
  for (let i = 0; i <= 40; i++) {
    const f = i / 40;
    const x = 150 + f * 330;
    const y = 88 + Math.sin(f * Math.PI) * 36 - f * 10;
    if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
  }
  ctx.stroke();
  line(ctx, 480, 78, 480, 330, '#8a6a44', 7);
  circ(ctx, 480, 74, 7, '#e4572e');
  for (let i = 0; i < 9; i++) {
    const { x, y } = flagPos(i);
    const wave = Math.sin(i * 1.3) * 3;
    poly(ctx, [[x - 15, y], [x + 15, y - 2], [x + wave, y + 30]], colors[i]);
    // Difference: the middle flag's white stripes.
    if (i === 4 && variant === 0) {
      line(ctx, x - 9, y + 8, x + 9, y + 6, '#fdf6e9', 4);
      line(ctx, x - 5, y + 17, x + 6, y + 16, '#fdf6e9', 4);
    }
  }
}

function drawBalloons(ctx, variant, t) {
  const bob = Math.sin(t * 1.1) * 4;
  const bunch = [
    { x: 524, y: 146, c: variant === 0 ? '#e4572e' : '#8e4585' },
    { x: 562, y: 176, c: '#f2a541' },
    { x: 492, y: 188, c: '#1f7a72' },
    { x: 540, y: 104, c: '#ef7fa8' },
  ];
  ctx.strokeStyle = 'rgba(90,70,50,0.6)';
  ctx.lineWidth = 1.8;
  for (const b of bunch) {
    ctx.beginPath();
    ctx.moveTo(b.x, b.y + bob + 34);
    ctx.quadraticCurveTo(b.x - 8, b.y + 90, 528, 322);
    ctx.stroke();
  }
  for (const b of bunch) {
    ell(ctx, b.x, b.y + bob, 27, 34, b.c);
    ell(ctx, b.x - 9, b.y + bob - 12, 8, 13, 'rgba(255,255,255,0.45)', 0.4);
    poly(ctx, [[b.x - 5, b.y + bob + 33], [b.x + 5, b.y + bob + 33], [b.x, b.y + bob + 41]], b.c);
  }
  // Tied to a picnic basket.
  fillRR(ctx, 498, 322, 62, 44, 8, '#c99a5e');
  fillRR(ctx, 498, 322, 62, 14, 7, '#a87c44');
  line(ctx, 510, 336, 510, 366, 'rgba(120,80,40,0.5)', 3);
  line(ctx, 529, 336, 529, 366, 'rgba(120,80,40,0.5)', 3);
  line(ctx, 548, 336, 548, 366, 'rgba(120,80,40,0.5)', 3);
  ctx.beginPath();
  ctx.arc(529, 322, 24, Math.PI, 0);
  ctx.strokeStyle = '#a87c44';
  ctx.lineWidth = 6;
  ctx.stroke();
  poly(ctx, [[506, 322], [522, 306], [536, 322]], '#fdf6e9');
}

function drawBlanket(ctx, variant) {
  shadow(ctx, 302, 478, 168, 20, 0.14);
  // Checked blanket in perspective.
  poly(ctx, [[168, 404], [436, 404], [472, 508], [132, 508]], '#fdf6e9');
  ctx.save();
  ctx.beginPath();
  ctx.moveTo(168, 404); ctx.lineTo(436, 404); ctx.lineTo(472, 508); ctx.lineTo(132, 508);
  ctx.closePath();
  ctx.clip();
  ctx.fillStyle = 'rgba(214,69,65,0.55)';
  for (let i = 0; i < 8; i++) ctx.fillRect(140 + i * 44, 400, 22, 112);
  for (let i = 0; i < 4; i++) ctx.fillRect(128, 404 + i * 30, 348, 15);
  ctx.restore();
  poly(ctx, [[168, 404], [436, 404], [472, 508], [132, 508]], 'rgba(0,0,0,0)', '#c9a0a0');
  drawCake(ctx, variant);
  // Lemonade jug and glasses.
  poly(ctx, [[196, 446], [228, 446], [224, 486], [200, 486]], 'rgba(255,230,150,0.9)');
  ell(ctx, 212, 446, 16, 5, '#f2d06b');
  circ(ctx, 206, 462, 7, '#ffd95e');
  circ(ctx, 218, 474, 6, '#ffd95e');
  fillRR(ctx, 238, 462, 16, 24, 3, 'rgba(255,230,150,0.85)');
  fillRR(ctx, 262, 466, 16, 24, 3, 'rgba(255,230,150,0.85)');
  line(ctx, 246, 462, 252, 446, '#e4572e', 3.4);
  // Plates of sandwiches and strawberries.
  ell(ctx, 352, 470, 34, 12, '#ffffff');
  poly(ctx, [[330, 466], [352, 450], [374, 466]], '#f7ead2');
  poly(ctx, [[330, 466], [374, 466], [352, 474]], '#e8cfa0');
  ell(ctx, 408, 446, 26, 10, '#ffffff');
  for (const [x, y] of [[396, 442], [410, 438], [420, 446]]) {
    poly(ctx, [[x - 7, y], [x + 7, y], [x, y + 13]], '#d64541');
    leaf(ctx, x, y - 2, 9, -1.2, '#3d8a4a');
  }
  // A sun hat left on the corner.
  ell(ctx, 196, 420, 34, 11, '#f2d06b');
  ell(ctx, 196, 414, 19, 12, '#f7dd8a');
  ctx.fillStyle = '#e4572e';
  ctx.fillRect(178, 416, 36, 6);
}

function drawCake(ctx, variant) {
  // Stand.
  line(ctx, 302, 412, 302, 446, '#9aa3ad', 6);
  ell(ctx, 302, 450, 30, 8, '#9aa3ad');
  ell(ctx, 302, 412, 58, 13, '#e8edf2');
  // Two tiers.
  fillRR(ctx, 254, 372, 96, 40, 8, '#f7c8d8');
  fillRR(ctx, 254, 372, 96, 14, 7, '#fdf6e9');
  fillRR(ctx, 270, 338, 64, 36, 8, '#fdf6e9');
  fillRR(ctx, 270, 338, 64, 12, 6, '#f7c8d8');
  for (let i = 0; i < 6; i++) circ(ctx, 264 + i * 16, 398, 5, '#ef7fa8');
  // Cherries along the top. Difference: the leftmost one.
  const cherries = [[272, 350], [288, 342], [304, 340], [320, 342], [334, 350]];
  cherries.forEach(([x, y], i) => {
    if (i === 0 && variant === 1) return;
    circ(ctx, x, y, 7.5, '#c22f4e');
    circ(ctx, x - 2.4, y - 2.4, 2.4, 'rgba(255,255,255,0.65)');
    line(ctx, x, y - 7, x + 5, y - 14, '#3d8a4a', 2);
  });
}

function drawDog(ctx, variant, t) {
  const wag = Math.sin(t * 6) * 8;
  shadow(ctx, 448, 486, 48, 9, 0.16);
  ell(ctx, 448, 458, 38, 26, '#e8cfa0');
  ell(ctx, 448, 452, 32, 21, '#f2ddba');
  circ(ctx, 482, 436, 21, '#f2ddba');
  ell(ctx, 466, 428, 9, 17, '#c99a5e', 0.5);
  ell(ctx, 500, 446, 12, 9, '#f7ead2');
  circ(ctx, 510, 442, 5, '#2b2135');
  circ(ctx, 486, 432, 3.6, '#2b2135');
  ell(ctx, 496, 456, 7, 5, '#ef7fa8');
  // Difference: the bandana around its neck.
  poly(ctx, [[462, 448], [492, 452], [478, 476]], variant === 0 ? '#e4572e' : '#1f7a72');
  circ(ctx, 477, 458, 3, '#fdf6e9');
  // Legs and wagging tail.
  fillRR(ctx, 424, 472, 13, 20, 6, '#e8cfa0');
  fillRR(ctx, 458, 472, 13, 20, 6, '#e8cfa0');
  ctx.strokeStyle = '#e8cfa0';
  ctx.lineWidth = 10;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(414, 450);
  ctx.quadraticCurveTo(394, 438, 392, 418 + wag);
  ctx.stroke();
  circ(ctx, 448, 448, 10, '#c99a5e');
}

function drawFlowerBeds(ctx, variant) {
  // Left bed.
  ell(ctx, 84, 500, 84, 30, '#6e4a2f');
  ell(ctx, 84, 494, 78, 25, '#7d5638');
  const leftFlowers = [
    [36, 492, '#ef7fa8'], [66, 482, '#f2a541'], [96, 494, '#8e4585'],
    [124, 484, '#ef7fa8'], [52, 508, '#fdf6e9'], [112, 508, '#f2a541'],
  ];
  for (const [x, y, c] of leftFlowers) {
    line(ctx, x, y + 8, x, y + 20, '#3d8a4a', 3);
    flower(ctx, x, y, 10, c, '#ffd95e');
  }
  // Right bed. Difference: one flower turns white.
  ell(ctx, 512, 508, 92, 28, '#6e4a2f');
  ell(ctx, 512, 502, 86, 23, '#7d5638');
  const rightFlowers = [
    [452, 502, '#f2a541'], [478, 500, variant === 0 ? '#ef7fa8' : '#ffffff'],
    [506, 506, '#8e4585'], [534, 498, '#ef7fa8'], [562, 506, '#f2a541'],
    [492, 518, '#fdf6e9'], [548, 518, '#ef7fa8'],
  ];
  for (const [x, y, c] of rightFlowers) {
    line(ctx, x, y + 8, x, y + 20, '#3d8a4a', 3);
    flower(ctx, x, y, 10, c, '#ffd95e');
  }
  // Scattered daisies on the lawn.
  const rand = rng(73);
  for (let i = 0; i < 16; i++) {
    flower(ctx, 20 + rand() * 564, 340 + rand() * 180, 5, '#ffffff', '#ffd95e');
  }
}

function drawButterfly(ctx, variant, t) {
  const x = 118 + Math.sin(t * 0.9) * 7;
  const y = 428 + Math.sin(t * 1.7) * 5;
  const flap = 0.55 + Math.abs(Math.sin(t * 9)) * 0.45;
  ctx.save();
  ctx.translate(x, y);
  for (const side of [-1, 1]) {
    ctx.save();
    ctx.scale(side * flap, 1);
    ell(ctx, 15, -9, 16, 11, '#8e4585', -0.5);
    ell(ctx, 13, 9, 13, 9, '#b06ab0', 0.5);
    // Difference: the pale spots on each wing.
    if (variant === 0) {
      circ(ctx, 18, -11, 4.4, '#fdf6e9');
      circ(ctx, 10, -4, 3, '#ffd95e');
      circ(ctx, 14, 10, 3.4, '#fdf6e9');
    }
    ctx.restore();
  }
  ell(ctx, 0, 0, 4.5, 14, '#2b2135');
  circ(ctx, 0, -15, 5, '#2b2135');
  line(ctx, 0, -18, -9, -28, '#2b2135', 2);
  line(ctx, 0, -18, 9, -28, '#2b2135', 2);
  ctx.restore();
}

function drawWateringCan(ctx) {
  shadow(ctx, 268, 522, 36, 7, 0.15);
  fillRR(ctx, 244, 486, 48, 36, 9, '#1f7a72');
  poly(ctx, [[244, 494], [216, 472], [224, 464], [248, 482]], '#17635c');
  circ(ctx, 220, 468, 9, '#14554f');
  ctx.beginPath();
  ctx.arc(268, 486, 17, Math.PI, 0);
  ctx.strokeStyle = '#17635c';
  ctx.lineWidth = 6;
  ctx.stroke();
  circ(ctx, 268, 504, 9, '#f2a541');
  flower(ctx, 268, 504, 7, '#fdf6e9', '#e4572e');
}
