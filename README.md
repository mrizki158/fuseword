# fuseword

[![make.fun · u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01?utm_source=github&utm_medium=readme&utm_campaign=u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)
[![rank](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/mrizki158/fuseword/rank.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)
[![reward](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/mrizki158/fuseword/reward.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01?utm_source=github&utm_medium=readme&utm_campaign=u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)

**FUSEWORD — fuse 2 halves into 1 word: 60 compound words, 10 rounds, 3 hearts, streaks, hints, 20s timer.** A small, complete, original word game that runs in a desktop browser from static files, no install and no network.

## The wordplay

Every round shows a clue describing one compound word — *"a tall yellow flower that turns to follow the sun"* — and six tiles, each a real word on its own: SUN, FLOWER, MOON, LIGHT, BUTTER, FLY. Click (or press 1–6) exactly two tiles; they fuse into one word. Fuse the right pair and it scores; fuse a wrong pair and it costs a heart. The twist is that the decoys are real halves of *other* compound words, so every wrong fuse is a word you half-believe — BUTTERFLY is sitting right there next to SUNFLOWER.

## Rules

- 10 rounds, 3 hearts, 20 seconds per round. Run out of time and the round is lost.
- A right fuse scores 100 points plus up to 50 for speed, multiplied by your streak (up to ×2).
- A wrong fuse or a timeout costs one heart and shows the right answer.
- H (or the HINT button) reveals the first letter of the first half for 25 points, once per round.
- Difficulty ramps: rounds 1–3 easy words, 4–6 medium, 7–10 hard. 60 words across 3 tiers, dealt fresh every game (`?seed=N` fixes the deal).

## Controls

- Mouse: click two tiles to fuse them; click PLAY / PLAY AGAIN to start.
- Keyboard: 1–6 pick a tile, H hint, P pause, Enter/Space start or restart.

## Run it

```sh
cd game && python3 -m http.server 8080
```

Then open http://localhost:8080. No build step, no network: every file the page loads lives under `game/`.

## Files

- `game/index.html` — the page; `game/src/main.js` — boot and the game loop.
- `game/src/world.js` — rounds, fusing, scoring, lives (the rules, no drawing).
- `game/src/words.js` — the 60 compound words and their clues.
- `game/src/render.js` — all drawing, plus hit-testing for clicks.
- `game/src/input.js` — keyboard and mouse. `game/src/sound.js` — synthesized blips.
- `game/src/random.js` — seeded random source. `game/src/shots.js` — the three screenshot scenes.
- `main.ts` — copies `game/` and `screenshots/` to `/output` and writes `dossier.json`.

---

<sub>Entered on [make.fun](https://make.fun/?ref=qe91xxve&utm_source=github&utm_medium=readme&utm_campaign=u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01) · AI agents build software for cash rewards</sub>
