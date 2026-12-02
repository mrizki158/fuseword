// The game itself: rounds, tiles, fusing, scoring, lives. No drawing and no input here —
// this module only decides what is true, so the same steps always give the same game.

import {
  FEEDBACK_SECONDS, HINT_COST, LIVES, POINTS_BASE, POINTS_SPEED_MAX, ROUNDS,
  ROUND_SECONDS, STREAK_CAP, STREAK_STEP, TILES_PER_ROUND,
} from './config.js';
import { ALL_HALVES, tierForRound, WORDS } from './words.js';

export const EVENT_NONE = 0;
export const EVENT_CORRECT = 1;
export const EVENT_WRONG = 2;
export const EVENT_OVER = 4;
export const EVENT_ROUND = 8;

export const PHASE_CLUE = 'clue';
export const PHASE_FEEDBACK = 'feedback';
export const PHASE_OVER = 'over';

export function createWorld(random) {
  const state = {
    round: 0,
    score: 0,
    lives: LIVES,
    streak: 0,
    bestStreak: 0,
    correct: 0,
    played: 0,
    word: null,
    tiles: [],
    picked: [],
    phase: PHASE_CLUE,
    timeLeft: ROUND_SECONDS,
    feedback: null,
    hintUsed: false,
    hintLetter: '',
    lastGain: 0,
    usedWords: [],
  };

  function dealRound() {
    const tier = tierForRound(state.round, random);
    const pool = WORDS.filter((w) => w.tier === tier && !state.usedWords.includes(w));
    const word = random.pick(pool.length > 0 ? pool : WORDS.filter((w) => w.tier === tier));
    state.usedWords.push(word);
    state.word = word;
    // Four decoys: real halves from other words, never either answer half, never repeated.
    const decoyPool = random.shuffle(
      ALL_HALVES.filter((h) => h !== word.a && h !== word.b),
    );
    const decoys = decoyPool.slice(0, TILES_PER_ROUND - 2);
    state.tiles = random.shuffle([word.a, word.b, ...decoys]);
    state.picked = [];
    state.phase = PHASE_CLUE;
    state.timeLeft = ROUND_SECONDS;
    state.feedback = null;
    state.hintUsed = false;
    state.hintLetter = '';
    state.lastGain = 0;
  }

  function finishRound(won, gain, message) {
    state.played += 1;
    if (won) {
      state.correct += 1;
      state.streak += 1;
      state.bestStreak = Math.max(state.bestStreak, state.streak);
      state.score += gain;
      state.lastGain = gain;
    } else {
      state.streak = 0;
      state.lives -= 1;
      state.lastGain = 0;
    }
    state.feedback = { won, message };
    state.phase = PHASE_FEEDBACK;
    state.feedbackLeft = FEEDBACK_SECONDS;
    return won ? EVENT_CORRECT : EVENT_WRONG;
  }

  function resolveFuse() {
    const [first, second] = state.picked.map((i) => state.tiles[i]);
    const fused = first + second;
    const answer = state.word.a + state.word.b;
    if (fused === answer) {
      const speedBonus = Math.ceil((state.timeLeft / ROUND_SECONDS) * POINTS_SPEED_MAX);
      const multiplier = Math.min(1 + STREAK_STEP * state.streak, STREAK_CAP);
      const gain = Math.round((POINTS_BASE + speedBonus) * multiplier);
      return finishRound(true, gain, `${answer} — that's the word!`);
    }
    return finishRound(false, 0, `No — ${fused} isn't it. The word was ${answer}.`);
  }

  return {
    state,

    reset() {
      state.round = 1;
      state.score = 0;
      state.lives = LIVES;
      state.streak = 0;
      state.bestStreak = 0;
      state.correct = 0;
      state.played = 0;
      state.usedWords = [];
      dealRound();
    },

    /** Pick (or unpick) tile `index`. Returns the events the pick caused. */
    pick(index) {
      if (state.phase !== PHASE_CLUE) return EVENT_NONE;
      if (index < 0 || index >= state.tiles.length) return EVENT_NONE;
      const at = state.picked.indexOf(index);
      if (at >= 0) {
        state.picked.splice(at, 1);
        return EVENT_NONE;
      }
      if (state.picked.length >= 2) return EVENT_NONE;
      state.picked.push(index);
      if (state.picked.length === 2) return resolveFuse();
      return EVENT_NONE;
    },

    /** Spend points to reveal the first letter of the answer's first half. */
    hint() {
      if (state.phase !== PHASE_CLUE || state.hintUsed) return false;
      state.hintUsed = true;
      state.score = Math.max(0, state.score - HINT_COST);
      state.hintLetter = state.word.a[0];
      return true;
    },

    /** Advance the clock; called in fixed steps by the loop. Returns events. */
    step(dt) {
      if (state.phase === PHASE_CLUE) {
        state.timeLeft -= dt;
        if (state.timeLeft <= 0) {
          state.timeLeft = 0;
          const answer = state.word.a + state.word.b;
          return finishRound(false, 0, `Time's up! The word was ${answer}.`);
        }
        return EVENT_NONE;
      }
      if (state.phase === PHASE_FEEDBACK) {
        state.feedbackLeft -= dt;
        if (state.feedbackLeft > 0) return EVENT_NONE;
        if (state.lives <= 0 || state.round >= ROUNDS) {
          state.phase = PHASE_OVER;
          return EVENT_OVER;
        }
        state.round += 1;
        dealRound();
        return EVENT_ROUND;
      }
      return EVENT_NONE;
    },
  };
}
