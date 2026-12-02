// The screenshot scenes behind ?shot=start|play|end. Each one plays the real rules
// forward from a fresh game with the seeded random source, so the frame is what a short
// game really looks like and the same seed always gives the same frame.
//
// start: the title screen, with the how-to-play panel.
// play: four rounds fused correctly, mid-way through round 5 with one tile picked and
//   the streak and score showing.
// end: every fuse wrong until the hearts run out — the game-over card with the score.

import { EVENT_OVER, PHASE_OVER } from './world.js';
import { SCREEN_OVER, SCREEN_PLAY, SCREEN_TITLE } from './render.js';
import { STEP } from './config.js';

function correctTiles(world) {
  const { word, tiles } = world.state;
  return [tiles.indexOf(word.a), tiles.indexOf(word.b)];
}

function wrongTiles(world) {
  const { word, tiles } = world.state;
  const wrong = tiles.map((t, i) => i).filter((i) => tiles[i] !== word.a && tiles[i] !== word.b);
  return wrong.slice(0, 2);
}

function playRound(world, tiles, settleSeconds) {
  world.pick(tiles[0]);
  world.pick(tiles[1]);
  // Step through the feedback card until the next round is dealt.
  for (let t = 0; t < settleSeconds; t += STEP) world.step(STEP);
}

export function stageShot(name, world) {
  world.reset();
  if (name !== 'play' && name !== 'end') {
    return { screen: SCREEN_TITLE, best: 0 };
  }
  if (name === 'play') {
    for (let round = 0; round < 4; round += 1) {
      playRound(world, correctTiles(world), 2.0);
    }
    // Round 5: one tile picked, the fuse half-built, the clock running.
    world.pick(correctTiles(world)[0]);
    for (let t = 0; t < 3; t += STEP) world.step(STEP);
    return { screen: SCREEN_PLAY, best: 0 };
  }
  // end: fuse wrong, three times, until the game is over.
  for (let round = 0; round < 10; round += 1) {
    if (world.state.phase === PHASE_OVER) break;
    playRound(world, wrongTiles(world), 2.0);
    if (world.state.phase === PHASE_OVER) break;
    // The feedback step already advanced the round or ended the game; loop on.
    let guard = 0;
    while (world.state.phase !== PHASE_OVER && world.state.phase !== 'clue' && guard < 600) {
      world.step(STEP);
      guard += 1;
    }
  }
  // Make sure the over screen is reached even if the loop above stopped mid-feedback.
  let guard = 0;
  while (world.state.phase !== PHASE_OVER && guard < 1200) {
    const events = world.step(STEP);
    if (events & EVENT_OVER) break;
    guard += 1;
  }
  return { screen: SCREEN_OVER, best: 0 };
}
