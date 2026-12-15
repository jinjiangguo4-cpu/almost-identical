// Screenshot staging: ?shot=<name> puts the game into a real, playable
// state worth photographing — mid-hunt with rings on found differences,
// the scene map, a hint ring with the lens up, and a cleared summary.
// The states are reached through the same rules a player uses; only the
// clicks are scripted, at the differences' true positions.
import { startLevel, clickScene, useHint, say } from './state.js';
import { SCENES } from './state.js';

export function applyShot(game, params, now) {
  const shot = params.get('shot');
  if (!shot) return false;
  game.progress.unlocked = 6;
  game.progress.stars = { nook: 3, harbor: 2, garden: 2 };
  game.progress.best = { nook: 940, harbor: 720, garden: 665 };

  if (shot === 'menu') {
    game.screen = 'menu';
    return true;
  }
  if (shot === 'cover') {
    // Mid-hunt in the nook: two found and ringed, three still hiding.
    startLevel(game, 0, now - 38000);
    game.secondsLeft = 82;
    findAt(game, 0, 0, now - 9000);
    findAt(game, 2, 1, now - 4000);
    game.score = 225;
    say(game, '3 to find', now, 60000);
    return true;
  }
  if (shot === 'harbor') {
    // Harbor with the hint ring pulsing and the lens raised.
    startLevel(game, 1, now - 30000);
    game.secondsLeft = 74;
    findAt(game, 1, 0, now - 8000);
    findAt(game, 4, 1, now - 3500);
    game.score = 225;
    useHint(game, now);
    game.hint = { index: 0, until: now + 60000 };
    game.lens = true;
    // Lens raised over the dock lanterns, one of which has gone dark.
    game.mouse = { x: 652 + 290, y: 92 + 420, panel: 1, sceneX: 290, sceneY: 420 };
    say(game, 'Hint spent: -100 pts, -8s', now, 60000);
    return true;
  }
  if (shot === 'cleared') {
    startLevel(game, 2, now - 64000);
    const diffs = SCENES[2].diffs;
    diffs.forEach((d, i) => {
      if (i < diffs.length - 1) findAt(game, i, i % 2, now - 60000 + i * 9000);
    });
    game.secondsLeft = 46;
    game.mistakes = 1;
    findAt(game, diffs.length - 1, 1, now - 1400);
    game.clearedAt = now - 1500;
    return true;
  }
  if (shot === 'clocks') {
    startLevel(game, 5, now - 20000);
    game.secondsLeft = 63;
    findAt(game, 1, 0, now - 6000);
    findAt(game, 3, 1, now - 2500);
    game.score = 225;
    say(game, '5 to find', now, 60000);
    return true;
  }
  return false;
}

function findAt(game, diffIndex, panel, now) {
  const d = game && SCENES[game.levelIndex].diffs[diffIndex];
  if (d) clickScene(game, d.x, d.y, panel, now);
}
