// Scene 2 — Harbor at Dusk. Five differences: a lighthouse band repainted,
// a star gone from the big sail, one gull too many, a lantern gone dark,
// and the little boat flying the wrong flag.
import { grad, fillRR, circ, ell, poly, line, shadow, speckle, cloud, star, rng } from './art.js';

export const harbor = {
  id: 'harbor',
  diffs: [
    { x: 502, y: 253, r: 27, label: 'The lighthouse lost a red band' },
    { x: 222, y: 322, r: 27, label: 'The star is missing from the big sail' },
    { x: 118, y: 108, r: 24, label: 'There is one gull too many' },
    { x: 332, y: 448, r: 23, label: 'One dock lantern has gone dark' },
    { x: 402, y: 262, r: 22, label: 'The little boat flies a different flag' },
  ],
  draw(ctx, variant, t) {
    grad(ctx, 0, 0, 604, 330, '#3d2c5e', '#c65b6e');
    grad(ctx, 0, 200, 604, 140, 'rgba(242,140,80,0)', 'rgba(242,140,80,0.55)');
    speckle(ctx, 0, 0, 604, 150, 70, 'rgba(255,240,210,0.7)', 31, 1.4);
    // The low sun and its halo.
    circ(ctx, 238, 318, 74, 'rgba(255,170,90,0.28)');
    circ(ctx, 238, 318, 46, '#ffb45e');
    circ(ctx, 238, 318, 38, '#ffd95e');
    cloud(ctx, 110, 70, 1.1, 'rgba(90,60,110,0.85)');
    cloud(ctx, 330, 52, 0.9, 'rgba(90,60,110,0.8)');
    cloud(ctx, 470, 96, 0.8, 'rgba(120,70,105,0.85)');
    cloud(ctx, 180, 140, 0.7, 'rgba(200,110,110,0.75)');
    drawGulls(ctx, variant, t);
    // Far headland.
    poly(ctx, [[0, 330], [0, 288], [90, 262], [180, 292], [250, 330]], '#4a3566');
    poly(ctx, [[604, 330], [604, 300], [540, 276], [470, 330]], '#4a3566');
    drawSea(ctx, t);
    drawLighthouse(ctx, variant, t);
    drawBoats(ctx, variant, t);
    drawDock(ctx, variant, t);
  },
};

function gull(ctx, x, y, s, flap) {
  const lift = Math.sin(flap) * 4 * s;
  ctx.strokeStyle = '#f4ead8';
  ctx.lineWidth = 3 * s;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(x - 14 * s, y + lift);
  ctx.quadraticCurveTo(x - 5 * s, y - 6 * s, x, y);
  ctx.quadraticCurveTo(x + 5 * s, y - 6 * s, x + 14 * s, y + lift);
  ctx.stroke();
}

function drawGulls(ctx, variant, t) {
  gull(ctx, 70, 150, 0.9, t * 3);
  gull(ctx, 150, 178, 0.7, t * 3 + 1.4);
  gull(ctx, 392, 128, 0.8, t * 3 + 2.6);
  gull(ctx, 452, 168, 0.6, t * 3 + 0.7);
  // Difference: a fifth gull joins the flock.
  if (variant === 1) gull(ctx, 118, 108, 0.95, t * 3 + 2.0);
}

function drawSea(ctx, t) {
  grad(ctx, 0, 330, 604, 214, '#7a4a72', '#2e3a63');
  // Sun path on the water.
  const rand = rng(47);
  for (let i = 0; i < 46; i++) {
    const y = 338 + rand() * 150;
    const spread = 26 + (y - 330) * 0.55;
    const x = 238 + (rand() - 0.5) * 2 * spread;
    const w = 12 + rand() * 30;
    const shimmer = 0.35 + 0.3 * Math.sin(t * 2.4 + i * 1.7);
    ctx.fillStyle = `rgba(255,190,110,${Math.max(0.08, shimmer)})`;
    ctx.fillRect(x - w / 2, y, w, 3);
  }
  // General wave flecks.
  const rand2 = rng(53);
  ctx.fillStyle = 'rgba(220,225,255,0.28)';
  for (let i = 0; i < 60; i++) {
    const x = rand2() * 604;
    const y = 336 + rand2() * 160;
    ctx.fillRect(x, y, 8 + rand2() * 18, 2.4);
  }
  // Lighthouse reflection.
  for (let i = 0; i < 12; i++) {
    const y = 356 + i * 11;
    const w = 34 - i * 1.6 + Math.sin(t * 2 + i) * 5;
    ctx.fillStyle = i % 2 ? 'rgba(255,240,220,0.20)' : 'rgba(214,69,65,0.20)';
    ctx.fillRect(502 - w / 2, y, w, 5);
  }
}

function drawLighthouse(ctx, variant, t) {
  // Rocks.
  poly(ctx, [[448, 368], [478, 330], [528, 330], [562, 368], [540, 384], [470, 384]], '#3a3350');
  poly(ctx, [[470, 384], [492, 356], [522, 384]], '#463d5e');
  ell(ctx, 462, 384, 26, 7, 'rgba(255,255,255,0.35)');
  ell(ctx, 548, 384, 24, 7, 'rgba(255,255,255,0.3)');
  // Tower, tapering, in bands. Difference: the middle red band.
  const bands = ['#d64541', '#fdf6e9', variant === 0 ? '#d64541' : '#fdf6e9', '#fdf6e9', '#d64541'];
  for (let i = 0; i < 5; i++) {
    const yTop = 168 + i * 34;
    const wTop = 30 + i * 4.5;
    const wBot = 30 + (i + 1) * 4.5;
    poly(ctx, [[502 - wTop / 2, yTop], [502 + wTop / 2, yTop], [502 + wBot / 2, yTop + 34], [502 - wBot / 2, yTop + 34]], bands[i]);
  }
  // Door and windows.
  fillRR(ctx, 494, 306, 16, 28, 7, '#3a2c28');
  circ(ctx, 502, 196, 6, '#ffd95e');
  circ(ctx, 502, 264, 6, '#3d2c5e');
  // Gallery and lamp room, beam sweeping slowly.
  fillRR(ctx, 474, 158, 56, 10, 4, '#2b2135');
  for (let i = 0; i < 6; i++) line(ctx, 480 + i * 9, 158, 480 + i * 9, 146, '#2b2135', 2.6);
  const beam = Math.sin(t * 0.45) * 0.35;
  ctx.save();
  ctx.translate(502, 136);
  ctx.rotate(beam);
  const g = ctx.createLinearGradient(0, 0, -300, 0);
  g.addColorStop(0, 'rgba(255,233,176,0.5)');
  g.addColorStop(1, 'rgba(255,233,176,0)');
  ctx.fillStyle = g;
  poly(ctx, [[-8, -7], [-300, -44], [-300, 40], [-8, 7]], 'rgba(255,233,176,0.0)');
  ctx.fill();
  ctx.restore();
  fillRR(ctx, 486, 120, 32, 28, 4, '#ffd95e');
  fillRR(ctx, 486, 120, 32, 28, 4, 'rgba(255,255,255,0.25)');
  line(ctx, 502, 120, 502, 148, '#2b2135', 3);
  poly(ctx, [[480, 120], [524, 120], [502, 96]], '#2b2135');
  circ(ctx, 502, 94, 5, '#d64541');
  // Keeper's cottage.
  fillRR(ctx, 540, 322, 52, 36, 4, '#fdf6e9');
  poly(ctx, [[534, 324], [598, 324], [566, 300]], '#8e4585');
  fillRR(ctx, 558, 336, 15, 22, 3, '#5d3a20');
  fillRR(ctx, 544, 332, 11, 11, 2, '#ffd95e');
}

function drawBoats(ctx, variant, t) {
  const bob = Math.sin(t * 1.3) * 3;
  const bob2 = Math.sin(t * 1.3 + 2.1) * 2.4;
  // Big sailboat, left of the sun path.
  ctx.save();
  ctx.translate(0, bob);
  line(ctx, 196, 238, 196, 392, '#4a3525', 6);
  poly(ctx, [[204, 246], [204, 368], [272, 368]], '#fdf6e9');
  poly(ctx, [[188, 258], [188, 368], [128, 368]], '#f7ead2');
  // Difference: the coral star on the mainsail.
  if (variant === 0) star(ctx, 222, 322, 19, '#e4572e');
  line(ctx, 196, 238, 272, 368, 'rgba(60,40,30,0.55)', 2);
  line(ctx, 196, 238, 128, 368, 'rgba(60,40,30,0.55)', 2);
  poly(ctx, [[196, 238], [224, 246], [196, 256]], '#f2a541');
  poly(ctx, [[112, 392], [288, 392], [262, 424], [140, 424]], '#1f7a72');
  poly(ctx, [[112, 392], [288, 392], [280, 404], [122, 404]], '#e4572e');
  circ(ctx, 176, 410, 7, '#fdf6e9');
  circ(ctx, 208, 410, 7, '#fdf6e9');
  circ(ctx, 240, 410, 7, '#fdf6e9');
  ctx.restore();
  ell(ctx, 200, 432 + bob * 0.4, 86, 7, 'rgba(255,255,255,0.28)');
  // Little boat with the flag. Difference: coral becomes teal.
  ctx.save();
  ctx.translate(0, bob2);
  line(ctx, 392, 252, 392, 384, '#4a3525', 5);
  poly(ctx, [[399, 268], [399, 366], [448, 366]], '#f7ead2');
  poly(ctx, [[385, 282], [385, 366], [344, 366]], '#fdf6e9');
  poly(ctx, [[392, 252], [420, 260], [392, 270]], variant === 0 ? '#e4572e' : '#1f7a72');
  poly(ctx, [[330, 384], [462, 384], [440, 410], [352, 410]], '#8e4585');
  poly(ctx, [[330, 384], [462, 384], [454, 395], [338, 395]], '#f2a541');
  circ(ctx, 396, 398, 6, '#fdf6e9');
  ctx.restore();
  ell(ctx, 396, 418 + bob2 * 0.4, 62, 6, 'rgba(255,255,255,0.25)');
  // A rowing boat far off, silhouette only.
  poly(ctx, [[52, 356], [118, 356], [104, 370], [64, 370]], '#3a2c4e');
  line(ctx, 84, 356, 84, 336, '#3a2c4e', 4);
  circ(ctx, 84, 330, 7, '#3a2c4e');
}

function drawDock(ctx, variant, t) {
  // Foreground dock planks.
  grad(ctx, 0, 486, 604, 58, '#6e4a2f', '#54371f');
  for (let i = 0; i < 10; i++) line(ctx, i * 68, 486, i * 68 - 14, 544, 'rgba(40,24,12,0.5)', 3);
  line(ctx, 0, 486, 604, 486, '#8a5f3a', 5);
  // Posts with a string of lanterns between them.
  const posts = [56, 196, 332, 468, 560];
  for (const x of posts) {
    fillRR(ctx, x - 7, 428, 14, 66, 5, '#4a3525');
    circ(ctx, x, 426, 9, '#5d4330');
  }
  for (let s = 0; s < posts.length - 1; s++) {
    const x1 = posts[s];
    const x2 = posts[s + 1];
    ctx.strokeStyle = 'rgba(30,20,40,0.8)';
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.moveTo(x1, 432);
    ctx.quadraticCurveTo((x1 + x2) / 2, 462, x2, 432);
    ctx.stroke();
    for (let i = 1; i <= 3; i++) {
      const f = i / 4;
      const lx = x1 + (x2 - x1) * f;
      const ly = 432 + Math.sin(f * Math.PI) * 22;
      lantern(ctx, lx, ly + 8, true, t + i);
    }
  }
  // The post lanterns. Difference: the middle one is dark.
  posts.forEach((x, i) => {
    const lit = !(variant === 1 && i === 2);
    lantern(ctx, x, 448, lit, t + i * 1.3);
  });
  // Crates and a barrel waiting on the dock.
  fillRR(ctx, 84, 448, 44, 38, 4, '#a06a3c');
  line(ctx, 84, 448, 128, 486, '#7a4a2b', 3);
  line(ctx, 128, 448, 84, 486, '#7a4a2b', 3);
  fillRR(ctx, 96, 416, 36, 32, 4, '#b07a4a');
  line(ctx, 96, 416, 132, 448, '#7a4a2b', 3);
  line(ctx, 132, 416, 96, 448, '#7a4a2b', 3);
  ell(ctx, 512, 470, 22, 26, '#7a4a2b');
  ell(ctx, 512, 448, 20, 7, '#96683f');
  line(ctx, 491, 458, 533, 458, '#4a3525', 4);
  line(ctx, 491, 480, 533, 480, '#4a3525', 4);
  // Coiled rope.
  ctx.strokeStyle = '#d9b380';
  ctx.lineWidth = 5;
  ctx.beginPath(); ctx.ellipse(252, 508, 30, 11, 0, 0, Math.PI * 2); ctx.stroke();
  ctx.beginPath(); ctx.ellipse(252, 506, 19, 7, 0, 0, Math.PI * 2); ctx.stroke();
  // A cat watching the boats, tail tip flicking.
  shadow(ctx, 420, 520, 34, 7, 0.25);
  ell(ctx, 418, 502, 24, 17, '#2b2135');
  circ(ctx, 438, 488, 13, '#2b2135');
  poly(ctx, [[429, 479], [432, 466], [438, 477]], '#2b2135');
  poly(ctx, [[441, 477], [448, 466], [450, 479]], '#2b2135');
  const flick = Math.sin(t * 2.2) * 5;
  ctx.strokeStyle = '#2b2135';
  ctx.lineWidth = 7;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(396, 508);
  ctx.quadraticCurveTo(376, 496, 380 + flick, 474);
  ctx.stroke();
}

function lantern(ctx, x, y, lit, t) {
  if (lit) circ(ctx, x, y, 17 + Math.sin(t * 3) * 1.6, 'rgba(255,205,110,0.30)');
  fillRR(ctx, x - 8, y - 11, 16, 22, 6, lit ? '#ffd95e' : '#5a5468');
  line(ctx, x - 8, y - 4, x + 8, y - 4, lit ? '#e08a3c' : '#403a4c', 2);
  line(ctx, x - 8, y + 4, x + 8, y + 4, lit ? '#e08a3c' : '#403a4c', 2);
  fillRR(ctx, x - 5, y - 15, 10, 5, 2, '#2b2135');
}
