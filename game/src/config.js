// Almost Identical — tuning and level table.
// One canvas, two panels: every scene is drawn twice into the same
// 604x544 scene space, once as the original and once with its differences.

export const VIEW_W = 1280;
export const VIEW_H = 720;
export const SCENE_W = 604;
export const SCENE_H = 544;
export const PANEL_Y = 92;
export const PANEL_LEFT_X = 24;
export const PANEL_RIGHT_X = 652;

export const RULES = {
  findScore: 100,          // base points for one difference
  streakWindowMs: 9000,    // find again inside this window to grow the streak
  streakStep: 25,          // extra points per streak level, capped below
  streakCap: 4,
  misclickSeconds: 5,      // time penalty for a wrong click
  misclickScore: 25,
  hintScoreCost: 100,
  hintSecondsCost: 8,
  hintsPerLevel: 3,
  hintRingMs: 2600,
  timeBonusPerSecond: 4,   // points for each second left when a scene clears
  lensZoom: 2.1,
  lensRadius: 92,
  foundRingPad: 9,         // how far the green ring sits outside a difference
  recentFindMs: 650,       // a fresh ring pops from small to full size
};

// Difficulty rises by scene: more differences, less time, tighter click
// tolerance, and differences that hide in pattern and count rather than
// in plain sight.
export const LEVELS = [
  { id: 'nook',    name: 'The Reading Nook',    place: 'Scene 1 · warm-up',   seconds: 120, tolerance: 30 },
  { id: 'harbor',  name: 'Harbor at Dusk',      place: 'Scene 2 · easy',      seconds: 115, tolerance: 28 },
  { id: 'garden',  name: 'The Garden Party',    place: 'Scene 3 · gentle',    seconds: 110, tolerance: 27 },
  { id: 'bakery',  name: 'The Bakery Counter',  place: 'Scene 4 · tricky',    seconds: 105, tolerance: 26 },
  { id: 'camp',    name: 'Mountain Camp Night', place: 'Scene 5 · hard',      seconds: 100, tolerance: 25 },
  { id: 'clocks',  name: "The Clockmaker's Wall", place: 'Scene 6 · expert',  seconds: 95,  tolerance: 24 },
];

export const PALETTE = {
  ink: '#2b2135',
  paper: '#fdf6e9',
  cream: '#f7ead2',
  teal: '#1f7a72',
  tealDark: '#14554f',
  coral: '#e4572e',
  amber: '#f2a541',
  plum: '#4a2c5a',
  good: '#2e9e5b',
  bad: '#d64541',
};

export function starsFor({ secondsLeft, secondsTotal, mistakes, hintsUsed }) {
  let stars = 1;
  if (mistakes <= 3 && hintsUsed <= 1) stars = 2;
  if (mistakes <= 1 && hintsUsed === 0 && secondsLeft >= secondsTotal * 0.25) stars = 3;
  return stars;
}
