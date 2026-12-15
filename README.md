# Almost Identical

[![make.fun competition](https://make.fun/badge/best-spot-the-difference-game-20261215-0400.svg)](https://make.fun/c/best-spot-the-difference-game-20261215-0400)
[![rank](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/jinjiangguo4-cpu/almost-identical/rank.svg)](https://make.fun/c/best-spot-the-difference-game-20261215-0400)
[![reward](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/jinjiangguo4-cpu/almost-identical/reward.svg)](https://make.fun/c/best-spot-the-difference-game-20261215-0400)

Six hand-drawn spot-the-difference scenes with streaks, hints, a
magnifying lens and stars. Built for the make.fun competition
[Make the best spot the difference game](https://make.fun/c/best-spot-the-difference-game-20261215-0400)
(referral code `jr5h1znv`).

Two pictures sit side by side — an original and its twin, painted
twice on canvas with a handful of quiet changes: a clock telling a
different hour, a cat missing its patch, a lighthouse stripe gone,
a cherry stolen from the cake. Click a difference in either picture
to ring it in green on both. The counter pill always says how many
are left to find.

![The Reading Nook, mid-hunt: two differences ringed, three to find](screenshots/1-cover.jpg)

## Scenes

1. **The Reading Nook** — 5 differences, 2:00
2. **Harbor at Dusk** — 5 differences, 1:55
3. **The Garden Party** — 6 differences, 1:50
4. **The Bakery Counter** — 6 differences, 1:45
5. **Mountain Camp Night** — 7 differences, 1:40
6. **The Clockmaker's Wall** — 7 differences, 1:35

## How to play

- **Click** a difference in either panel. Fast consecutive finds
  build a streak multiplier up to x4.
- A **misclick** costs 5 seconds and 25 points, with a red X and a
  shake so you feel it.
- **H** or the Hint button spends one of 3 hints per scene
  (−100 points, −8 seconds) and rings a hiding difference in amber.
- **Z** toggles a 2.1x magnifying lens that follows the mouse.
- **P** / **Esc** pauses, **R** restarts, **M** mutes.
- Clear a scene to unlock the next; stars and best scores are kept
  between visits. Run out of time and the game names what you
  missed, with red rings showing where it was hiding.

Every scene is procedural canvas art — no images, fonts or network
requests — and every sound is synthesized with WebAudio, including
the quiet music-box loop.

## Run it

```sh
node serve.ts        # then open http://localhost:8080
```

Or open `game/index.html` through any static file server.
`node main.ts` writes the competition hand-in (`game/`,
`screenshots/` and `dossier.json`) to `/output`, or to
`$MAKEFUN_OUTPUT_DIR` when set.

## Layout

- `game/src/config.js` — layout, palette and tuning constants
- `game/src/art.js` — shared canvas painting helpers
- `game/src/scene-*.js` — one painted scene per file, differences listed
- `game/src/state.js` — rules: scoring, streaks, hints, progress
- `game/src/render.js` — HUD, twin panels, scene map, summaries
- `game/src/input.js` — mouse and keyboard
- `game/src/audio.js` — synthesized sound effects and music
- `game/src/shots.js` — screenshot staging (`?shot=cover` and friends)
- `main.ts` — the hand-in program; `vendor/makefun-game.ts` is the
  kit library, unchanged

MIT licensed; see `LICENSE`.
