// Drawing primitives shared by every scene.
// Scenes are painted with these helpers so both panels share one hand:
// soft shapes, a darker outline shade, flat colour with a light gradient,
// and seeded speckle that lands identically on the left and right panel.

export function rng(seed) {
  let s = seed >>> 0 || 1;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

export function shade(hex, amt) {
  if (!/^#[0-9a-f]{6}$/i.test(hex)) return hex;
  const n = parseInt(hex.slice(1), 16);
  const r = Math.max(0, Math.min(255, (n >> 16) + amt));
  const g = Math.max(0, Math.min(255, ((n >> 8) & 255) + amt));
  const b = Math.max(0, Math.min(255, (n & 255) + amt));
  return `rgb(${r},${g},${b})`;
}

export function grad(ctx, x, y, w, h, top, bottom) {
  const g = ctx.createLinearGradient(x, y, x, y + h);
  g.addColorStop(0, top);
  g.addColorStop(1, bottom);
  ctx.fillStyle = g;
  ctx.fillRect(x, y, w, h);
  return g;
}

export function rr(ctx, x, y, w, h, r) {
  const rad = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + rad, y);
  ctx.arcTo(x + w, y, x + w, y + h, rad);
  ctx.arcTo(x + w, y + h, x, y + h, rad);
  ctx.arcTo(x, y + h, x, y, rad);
  ctx.arcTo(x, y, x + w, y, rad);
  ctx.closePath();
}

export function fillRR(ctx, x, y, w, h, r, color, outline) {
  rr(ctx, x, y, w, h, r);
  ctx.fillStyle = color;
  ctx.fill();
  if (outline) {
    ctx.strokeStyle = outline;
    ctx.lineWidth = 2;
    ctx.stroke();
  }
}

export function circ(ctx, x, y, r, color, outline) {
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.fillStyle = color;
  ctx.fill();
  if (outline) {
    ctx.strokeStyle = outline;
    ctx.lineWidth = 2;
    ctx.stroke();
  }
}

export function ell(ctx, x, y, rx, ry, color, rot = 0) {
  ctx.beginPath();
  ctx.ellipse(x, y, rx, ry, rot, 0, Math.PI * 2);
  ctx.fillStyle = color;
  ctx.fill();
}

export function poly(ctx, points, color, outline) {
  ctx.beginPath();
  ctx.moveTo(points[0][0], points[0][1]);
  for (let i = 1; i < points.length; i++) ctx.lineTo(points[i][0], points[i][1]);
  ctx.closePath();
  ctx.fillStyle = color;
  ctx.fill();
  if (outline) {
    ctx.strokeStyle = outline;
    ctx.lineWidth = 2;
    ctx.lineJoin = 'round';
    ctx.stroke();
  }
}

export function line(ctx, x1, y1, x2, y2, color, width = 3, cap = 'round') {
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.lineTo(x2, y2);
  ctx.strokeStyle = color;
  ctx.lineWidth = width;
  ctx.lineCap = cap;
  ctx.stroke();
}

export function shadow(ctx, x, y, rx, ry, alpha = 0.18) {
  ell(ctx, x, y, rx, ry, `rgba(43,33,53,${alpha})`);
}

// Seeded speckle: the same seed always scatters the same dots, so texture
// never becomes an accidental seventh difference.
export function speckle(ctx, x, y, w, h, count, color, seed, rMax = 2.2) {
  const rand = rng(seed);
  ctx.fillStyle = color;
  for (let i = 0; i < count; i++) {
    const px = x + rand() * w;
    const py = y + rand() * h;
    const r = 0.7 + rand() * rMax;
    ctx.beginPath();
    ctx.arc(px, py, r, 0, Math.PI * 2);
    ctx.fill();
  }
}

export function star(ctx, x, y, r, color, rot = -Math.PI / 2) {
  ctx.beginPath();
  for (let i = 0; i < 10; i++) {
    const rad = i % 2 === 0 ? r : r * 0.45;
    const a = rot + (i * Math.PI) / 5;
    const px = x + Math.cos(a) * rad;
    const py = y + Math.sin(a) * rad;
    if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
  }
  ctx.closePath();
  ctx.fillStyle = color;
  ctx.fill();
}

export function cloud(ctx, x, y, s, color) {
  ell(ctx, x, y, 34 * s, 15 * s, color);
  ell(ctx, x - 24 * s, y + 5 * s, 24 * s, 12 * s, color);
  ell(ctx, x + 26 * s, y + 5 * s, 26 * s, 13 * s, color);
  ell(ctx, x + 2 * s, y - 10 * s, 24 * s, 14 * s, color);
}

export function leaf(ctx, x, y, len, angle, color) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(angle);
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.quadraticCurveTo(len * 0.5, -len * 0.34, len, 0);
  ctx.quadraticCurveTo(len * 0.5, len * 0.34, 0, 0);
  ctx.fillStyle = color;
  ctx.fill();
  line(ctx, 2, 0, len - 3, 0, shade(color.startsWith('#') ? color : '#3d7a44', -28), 1.6);
  ctx.restore();
}

export function flower(ctx, x, y, r, petal, center) {
  for (let i = 0; i < 5; i++) {
    const a = (i / 5) * Math.PI * 2 - Math.PI / 2;
    ell(ctx, x + Math.cos(a) * r * 0.72, y + Math.sin(a) * r * 0.72, r * 0.62, r * 0.62, petal);
  }
  circ(ctx, x, y, r * 0.42, center);
}

export function bookRow(ctx, x, y, widths, colors, height) {
  let cx = x;
  widths.forEach((w, i) => {
    const h = height - (i % 3) * 4;
    fillRR(ctx, cx, y + (height - h), w, h, 2, colors[i % colors.length]);
    ctx.fillStyle = 'rgba(255,255,255,0.35)';
    ctx.fillRect(cx + 2, y + (height - h) + 6, w - 4, 3);
    ctx.fillRect(cx + 2, y + height - 10, w - 4, 3);
    cx += w + 3;
  });
  return cx;
}

export function text(ctx, str, x, y, size, color, align = 'center', weight = 700, font = 'Georgia, serif') {
  ctx.font = `${weight} ${size}px ${font}`;
  ctx.textAlign = align;
  ctx.textBaseline = 'middle';
  ctx.fillStyle = color;
  ctx.fillText(str, x, y);
}
