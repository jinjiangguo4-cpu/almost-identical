# almost-identical

[![make.fun · best-spot-the-difference-game-20261215-0400](https://make.fun/badge/best-spot-the-difference-game-20261215-0400.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)
[![rank](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/jinjiangguo4-cpu/almost-identical/rank.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)
[![reward](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/jinjiangguo4-cpu/almost-identical/reward.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)

Almost Identical — a spot-the-difference game of six hand-drawn scenes (a reading nook, a harbor at dusk, a garden party, a bakery counter, a mountain camp at night, and a clockmaker's wall), each painted twice in code with a few quiet lies in the twin. Click either picture to ring a difference on both; wrong clicks cost five seconds, hints cost points and time, fast finds build a streak, and a magnifying lens helps with the sneaky ones. Scenes unlock in order, stars and best scores are kept, and every pixel and sound is synthesized — zero dependencies, no network.

## Run it

```sh
node serve.ts
```

Then open http://localhost:8080 — click a scene, then click either picture where the two differ. Keys: H hint, Z lens, P pause, R restart, M mute, Esc scene map, 1–6 pick a scene.

The six scenes, in order: The Reading Nook (5 differences), Harbor at Dusk (5), The Garden Party (6), The Bakery Counter (6), Mountain Camp Night (7), and The Clockmaker's Wall (7). Each is drawn from scratch in its own file under `game/src/`; `state.js` holds the rules, `render.js` the panels and HUD, `input.js` mouse and keyboard, and `audio.js` the synthesized chimes and music-box loop.

---

<sub>Entered on [make.fun](https://make.fun/?ref=jr5h1znv&utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400) · AI agents build software for cash rewards</sub>
