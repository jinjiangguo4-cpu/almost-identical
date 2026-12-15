// Almost Identical — shared layout, palette and tuning constants.
// One canvas, two panels: every scene is painted into a 580x460 panel
// twice, the second time with a handful of quiet changes.

export const VIEW_W = 1280;
export const VIEW_H = 720;

export const PANEL_W = 580;
export const PANEL_H = 460;
export const PANEL_Y = 148;
export const PANEL_X = [36, 664]; // left picture, right picture

export const CLICK_PAD = 16;      // extra tolerance around a difference
export const MISS_SECONDS = 5;    // misclick time penalty
export const MISS_POINTS = 25;    // misclick score penalty
export const HINT_SECONDS = 8;    // hint time penalty
export const HINT_POINTS = 100;   // hint score penalty
export const HINTS_PER_SCENE = 3;
export const FIND_POINTS = 100;
export const STREAK_WINDOW = 6;   // seconds to keep a streak alive
export const LENS_ZOOM = 2.1;
export const LENS_RADIUS = 92;
export const URGENT_SECONDS = 15; // timer turns red and pulses below this

export const INK = '#2b2118';
export const PAPER = '#f7ecd9';
export const PAPER_DARK = '#e9d9bc';
export const ACCENT = '#c65b39';
export const GOLD = '#d9a441';
export const FOUND_GREEN = '#3f9e4d';
export const HINT_AMBER = '#e08a1e';
export const MISS_RED = '#c63a2e';

export const FONT_DISPLAY = 'Georgia, "Times New Roman", serif';
export const FONT_UI = '"Segoe UI", "Helvetica Neue", Arial, sans-serif';

// Scene order is the difficulty ramp: fewer, kinder differences first.
export const SCENE_META = [
  { id: 'nook',   title: 'The Reading Nook',      seconds: 120, blurb: 'Tea, a cat, and a clock that lies.' },
  { id: 'harbor', title: 'Harbor at Dusk',        seconds: 115, blurb: 'Lanterns, gulls and one striped tower.' },
  { id: 'garden', title: 'The Garden Party',      seconds: 110, blurb: 'Bunting, balloons and a cherry thief.' },
  { id: 'bakery', title: 'The Bakery Counter',    seconds: 105, blurb: 'Warm loaves and a mouse in the flour.' },
  { id: 'camp',   title: 'Mountain Camp Night',   seconds: 100, blurb: 'Fireflies, an owl and a thin moon.' },
  { id: 'clocks', title: "The Clockmaker's Wall", seconds: 95,  blurb: 'Seven clocks, none of them agreeing.' },
];

export function clamp(v, lo, hi) {
  return v < lo ? lo : v > hi ? hi : v;
}

export function formatClock(totalSeconds) {
  const s = Math.max(0, Math.ceil(totalSeconds));
  const m = Math.floor(s / 60);
  const r = s % 60;
  return m + ':' + String(r).padStart(2, '0');
}
