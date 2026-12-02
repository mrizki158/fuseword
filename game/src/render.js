// Painting only: every screen is drawn from the world state, and the same helpers that
// draw the clickable things answer "what is under this point?" for input.

import { FIELD, PALETTE, FONT, ROUNDS, ROUND_SECONDS } from './config.js';

export const SCREEN_TITLE = 'title';
export const SCREEN_PLAY = 'play';
export const SCREEN_PAUSED = 'paused';
export const SCREEN_OVER = 'over';

const TILE_W = 300;
const TILE_H = 84;
const TILE_GAP_X = 24;
const TILE_GAP_Y = 20;
const GRID_X = (FIELD.width - (TILE_W * 3 + TILE_GAP_X * 2)) / 2;
const GRID_Y = 400;

const HINT = { x: 1050, y: 636, w: 150, h: 52 };
const START = { x: 490, y: 560, w: 300, h: 64 };
const RESTART = { x: 490, y: 520, w: 300, h: 64 };

export function tileRect(index) {
  const col = index % 3;
  const row = Math.floor(index / 3);
  return {
    x: GRID_X + col * (TILE_W + TILE_GAP_X),
    y: GRID_Y + row * (TILE_H + TILE_GAP_Y),
    w: TILE_W,
    h: TILE_H,
  };
}

function inside(rect, x, y) {
  return x >= rect.x && x < rect.x + rect.w && y >= rect.y && y < rect.y + rect.h;
}

/** What lives under point (x, y) on `screen`: a tile, the hint, or a start/restart button. */
export function hitTest(screen, state, x, y) {
  if (screen === SCREEN_TITLE && inside(START, x, y)) return { type: 'confirm' };
  if (screen === SCREEN_OVER && inside(RESTART, x, y)) return { type: 'confirm' };
  if (screen === SCREEN_PLAY) {
    for (let i = 0; i < state.tiles.length; i += 1) {
      if (inside(tileRect(i), x, y)) return { type: 'tile', index: i };
    }
    if (inside(HINT, x, y)) return { type: 'hint' };
  }
  return null;
}

function roundRect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

function wrapText(ctx, text, maxWidth) {
  const words = text.split(' ');
  const lines = [];
  let line = '';
  for (const word of words) {
    const trial = line === '' ? word : `${line} ${word}`;
    if (ctx.measureText(trial).width > maxWidth && line !== '') {
      lines.push(line);
      line = word;
    } else {
      line = trial;
    }
  }
  if (line !== '') lines.push(line);
  return lines;
}

function drawButton(ctx, rect, label, enabled) {
  ctx.save();
  ctx.fillStyle = enabled ? PALETTE.accent : '#b9ac93';
  ctx.shadowColor = PALETTE.shadow;
  ctx.shadowBlur = 8;
  ctx.shadowOffsetY = 3;
  roundRect(ctx, rect.x, rect.y, rect.w, rect.h, 12);
  ctx.fill();
  ctx.restore();
  ctx.fillStyle = '#fffaf0';
  ctx.font = `700 ${rect.h > 60 ? 26 : 22}px ${FONT}`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(label, rect.x + rect.w / 2, rect.y + rect.h / 2 + 1);
}

function drawHearts(ctx, lives, x, y) {
  for (let i = 0; i < 3; i += 1) {
    ctx.fillStyle = i < lives ? PALETTE.heart : PALETTE.heartEmpty;
    ctx.font = '26px ' + FONT;
    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    ctx.fillText('♥', x + i * 32, y);
  }
}

function drawHeader(ctx, state) {
  ctx.fillStyle = PALETTE.ink;
  ctx.font = `800 30px ${FONT}`;
  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  ctx.fillText('FUSEWORD', 48, 44);
  ctx.fillStyle = PALETTE.accent;
  ctx.font = `700 15px ${FONT}`;
  ctx.fillText('FUSE TWO HALVES · ONE WORD', 48, 70);

  ctx.fillStyle = PALETTE.ink;
  ctx.font = `800 26px ${FONT}`;
  ctx.textAlign = 'center';
  ctx.fillText(`SCORE  ${state.score}`, FIELD.width / 2, 40);
  ctx.fillStyle = PALETTE.muted;
  ctx.font = `600 15px ${FONT}`;
  ctx.fillText(
    state.streak > 1 ? `STREAK ×${(1 + 0.1 * (state.streak - 1)).toFixed(1)}  ·  ${state.streak} in a row` : 'ROUND ' + state.round + ' / ' + ROUNDS,
    FIELD.width / 2,
    68,
  );

  ctx.textAlign = 'right';
  ctx.fillStyle = PALETTE.ink;
  ctx.font = `700 20px ${FONT}`;
  ctx.fillText(`ROUND ${state.round}/${ROUNDS}`, FIELD.width - 48, 36);
  drawHearts(ctx, state.lives, FIELD.width - 148, 66);
}

function drawClue(ctx, state) {
  ctx.save();
  ctx.fillStyle = PALETTE.paper;
  ctx.shadowColor = PALETTE.shadow;
  ctx.shadowBlur = 10;
  ctx.shadowOffsetY = 4;
  roundRect(ctx, 140, 108, 1000, 128, 16);
  ctx.fill();
  ctx.restore();

  ctx.fillStyle = PALETTE.accent;
  ctx.font = `700 15px ${FONT}`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'alphabetic';
  ctx.fillText('THE CLUE — FUSE THE WORD THAT MEANS THIS', FIELD.width / 2, 140);
  ctx.fillStyle = PALETTE.ink;
  ctx.font = `600 30px ${FONT}`;
  const lines = wrapText(ctx, `“${state.word.def}”`, 920);
  lines.forEach((line, i) => ctx.fillText(line, FIELD.width / 2, 178 + i * 36));

  // Timer bar.
  const frac = Math.max(0, state.timeLeft / ROUND_SECONDS);
  ctx.fillStyle = '#e3d6b8';
  roundRect(ctx, 140, 222, 1000, 8, 4);
  ctx.fill();
  ctx.fillStyle = frac < 0.25 ? PALETTE.barLow : PALETTE.bar;
  if (frac > 0) {
    roundRect(ctx, 140, 222, Math.max(16, 1000 * frac), 8, 4);
    ctx.fill();
  }
  ctx.fillStyle = PALETTE.muted;
  ctx.font = `700 14px ${FONT}`;
  ctx.textAlign = 'right';
  ctx.fillText(`${Math.ceil(state.timeLeft)}s`, 1140, 210);
}

function drawFuseLine(ctx, state) {
  const first = state.picked.length > 0 ? state.tiles[state.picked[0]] : '';
  const second = state.picked.length > 1 ? state.tiles[state.picked[1]] : '';
  const fused = first && second ? first + second : '';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.font = `800 34px ${FONT}`;
  ctx.fillStyle = PALETTE.ink;
  const y = 300;
  // Two slots and the fused result.
  const slot = (cx, text, filled) => {
    ctx.save();
    ctx.fillStyle = filled ? PALETTE.tilePicked : PALETTE.paper;
    ctx.strokeStyle = filled ? PALETTE.tilePickedEdge : PALETTE.tileEdge;
    ctx.lineWidth = 2;
    roundRect(ctx, cx - 130, y - 32, 260, 64, 12);
    ctx.fill();
    ctx.stroke();
    ctx.restore();
    ctx.fillStyle = PALETTE.ink;
    ctx.fillText(text || '· · ·', cx, y + 1);
  };
  slot(430, first, !!first);
  ctx.fillStyle = PALETTE.muted;
  ctx.font = `800 30px ${FONT}`;
  ctx.fillText('+', 610, y);
  slot(790, second, !!second);
  if (fused) {
    const ok = fused === state.word.a + state.word.b;
    ctx.fillStyle = ok ? PALETTE.tileRight : PALETTE.ink;
    ctx.font = `800 30px ${FONT}`;
    ctx.fillText('= ' + fused, 1010, y);
  }
  if (state.hintUsed) {
    ctx.fillStyle = PALETTE.muted;
    ctx.font = `600 16px ${FONT}`;
    ctx.fillText(`Hint: the first half starts with “${state.hintLetter}”`, FIELD.width / 2, 348);
  }
}

function drawTiles(ctx, state) {
  state.tiles.forEach((tile, i) => {
    const r = tileRect(i);
    const picked = state.picked.includes(i);
    let fill = PALETTE.tile;
    let edge = PALETTE.tileEdge;
    if (state.phase === 'feedback' && picked) {
      const ok = state.feedback && state.feedback.won;
      fill = ok ? '#e3f3e8' : '#fbe7e3';
      edge = ok ? PALETTE.tileRight : PALETTE.tileWrong;
    } else if (picked) {
      fill = PALETTE.tilePicked;
      edge = PALETTE.tilePickedEdge;
    }
    ctx.save();
    ctx.fillStyle = fill;
    ctx.strokeStyle = edge;
    ctx.lineWidth = picked ? 3 : 2;
    ctx.shadowColor = PALETTE.shadow;
    ctx.shadowBlur = 6;
    ctx.shadowOffsetY = 3;
    roundRect(ctx, r.x, r.y, r.w, r.h, 14);
    ctx.fill();
    ctx.stroke();
    ctx.restore();
    ctx.fillStyle = PALETTE.ink;
    ctx.font = `800 ${tile.length > 6 ? 26 : 32}px ${FONT}`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(tile, r.x + r.w / 2, r.y + r.h / 2 + 1);
    ctx.fillStyle = PALETTE.muted;
    ctx.font = `600 13px ${FONT}`;
    ctx.fillText(String(i + 1), r.x + r.w - 16, r.y + 18);
  });
}

function drawFeedback(ctx, state) {
  if (state.phase !== 'feedback' || !state.feedback) return;
  const fb = state.feedback;
  ctx.save();
  ctx.fillStyle = fb.won ? '#e3f3e8' : '#fbe7e3';
  ctx.strokeStyle = fb.won ? PALETTE.tileRight : PALETTE.tileWrong;
  ctx.lineWidth = 2;
  ctx.shadowColor = PALETTE.shadow;
  ctx.shadowBlur = 10;
  ctx.shadowOffsetY = 4;
  roundRect(ctx, 290, 596, 700, 64, 14);
  ctx.fill();
  ctx.stroke();
  ctx.restore();
  ctx.fillStyle = PALETTE.ink;
  ctx.font = `700 22px ${FONT}`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(fb.message, 640, 622);
  if (fb.won && state.lastGain > 0) {
    ctx.fillStyle = PALETTE.tileRight;
    ctx.font = `800 22px ${FONT}`;
    ctx.textAlign = 'left';
    ctx.fillText(`+${state.lastGain}`, 1000, 622);
  }
}

function drawFooter(ctx, state) {
  ctx.fillStyle = PALETTE.muted;
  ctx.font = `600 15px ${FONT}`;
  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  ctx.fillText('Click two tiles to fuse them  ·  Keys 1–6 pick a tile  ·  H hint (−25)  ·  P pause', 48, 662);
  drawButton(ctx, HINT, state.hintUsed ? 'HINT USED' : 'HINT (−25)', !state.hintUsed && state.phase === 'clue');
}

function drawTitle(ctx, state, best) {
  ctx.fillStyle = PALETTE.backdrop;
  ctx.fillRect(0, 0, FIELD.width, FIELD.height);
  ctx.fillStyle = PALETTE.accent;
  ctx.font = `800 88px ${FONT}`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'alphabetic';
  ctx.fillText('FUSEWORD', FIELD.width / 2, 150);
  ctx.fillStyle = PALETTE.ink;
  ctx.font = `600 26px ${FONT}`;
  ctx.fillText('Two halves. One word. Fuse them before the clock runs out.', FIELD.width / 2, 196);

  // Example fuse, drawn live.
  ctx.font = `800 30px ${FONT}`;
  ctx.fillStyle = PALETTE.ink;
  ctx.fillText('SUN  +  FLOWER  =  SUNFLOWER', FIELD.width / 2, 258);
  ctx.fillStyle = PALETTE.muted;
  ctx.font = `600 17px ${FONT}`;
  ctx.fillText('“a tall yellow flower that turns to follow the sun”', FIELD.width / 2, 292);

  // How to play.
  ctx.save();
  ctx.fillStyle = PALETTE.paper;
  ctx.shadowColor = PALETTE.shadow;
  ctx.shadowBlur = 10;
  ctx.shadowOffsetY = 4;
  roundRect(ctx, 240, 330, 800, 190, 16);
  ctx.fill();
  ctx.restore();
  ctx.fillStyle = PALETTE.ink;
  ctx.font = `800 20px ${FONT}`;
  ctx.textAlign = 'left';
  ctx.fillText('HOW TO PLAY', 280, 368);
  ctx.font = `600 19px ${FONT}`;
  const steps = [
    '1. Read the clue — it describes one compound word.',
    '2. Click two tiles (or press 1–6). They fuse into one word.',
    '3. Right fuse scores; a wrong fuse costs a heart. 10 rounds, 3 hearts, 20s each.',
    'Streaks multiply your points. Stuck? H costs 25 points and reveals a letter.',
  ];
  steps.forEach((line, i) => ctx.fillText(line, 280, 402 + i * 32));
  ctx.textAlign = 'center';
  ctx.fillStyle = PALETTE.muted;
  ctx.font = `600 17px ${FONT}`;
  ctx.fillText('60 compound words · 3 difficulty tiers · no two games deal the same rounds', FIELD.width / 2, 540);
  drawButton(ctx, START, 'PLAY  —  ENTER', true);
  if (best > 0) {
    ctx.fillStyle = PALETTE.ink;
    ctx.font = `700 18px ${FONT}`;
    ctx.fillText(`Best score: ${best}`, FIELD.width / 2, 662);
  }
}

function drawOver(ctx, state, best) {
  ctx.fillStyle = 'rgba(43, 38, 32, 0.45)';
  ctx.fillRect(0, 0, FIELD.width, FIELD.height);
  ctx.save();
  ctx.fillStyle = PALETTE.paper;
  ctx.shadowColor = PALETTE.shadow;
  ctx.shadowBlur = 16;
  ctx.shadowOffsetY = 6;
  roundRect(ctx, 340, 130, 600, 470, 18);
  ctx.fill();
  ctx.restore();
  ctx.textAlign = 'center';
  ctx.fillStyle = PALETTE.ink;
  ctx.font = `800 44px ${FONT}`;
  ctx.fillText(state.lives > 0 ? 'YOU FUSED THEM ALL!' : 'GAME OVER', 640, 210);
  ctx.font = `800 64px ${FONT}`;
  ctx.fillStyle = PALETTE.accent;
  ctx.fillText(String(state.score), 640, 300);
  ctx.fillStyle = PALETTE.muted;
  ctx.font = `600 18px ${FONT}`;
  ctx.fillText('POINTS', 640, 332);
  ctx.fillStyle = PALETTE.ink;
  ctx.font = `600 20px ${FONT}`;
  const accuracy = state.played > 0 ? Math.round((state.correct / state.played) * 100) : 0;
  ctx.fillText(`${state.correct} / ${state.played} words fused  ·  best streak ${state.bestStreak}  ·  ${accuracy}% right`, 640, 392);
  ctx.fillText(`Best score: ${best}`, 640, 424);
  if (state.score >= best && state.score > 0) {
    ctx.fillStyle = PALETTE.tileRight;
    ctx.font = `800 20px ${FONT}`;
    ctx.fillText('★ NEW BEST! ★', 640, 462);
  }
  drawButton(ctx, RESTART, 'PLAY AGAIN  —  ENTER', true);
}

export function createRenderer(canvas) {
  const ctx = canvas.getContext('2d');
  function fit() {
    const scale = Math.min(
      canvas.clientWidth / FIELD.width,
      canvas.clientHeight / FIELD.height,
    );
    const w = Math.floor(FIELD.width * scale);
    const h = Math.floor(FIELD.height * scale);
    if (canvas.width !== w || canvas.height !== h) {
      canvas.width = w;
      canvas.height = h;
    }
    return scale;
  }
  return {
    draw(state, screen, best) {
      const scale = fit();
      ctx.setTransform(scale, 0, 0, scale, 0, 0);
      ctx.fillStyle = PALETTE.backdrop;
      ctx.fillRect(0, 0, FIELD.width, FIELD.height);
      if (screen === SCREEN_TITLE) {
        drawTitle(ctx, state, best);
        return;
      }
      drawHeader(ctx, state);
      drawClue(ctx, state);
      drawFuseLine(ctx, state);
      drawTiles(ctx, state);
      drawFeedback(ctx, state);
      drawFooter(ctx, state);
      if (screen === SCREEN_PAUSED) {
        ctx.fillStyle = 'rgba(43, 38, 32, 0.45)';
        ctx.fillRect(0, 0, FIELD.width, FIELD.height);
        ctx.fillStyle = PALETTE.paper;
        roundRect(ctx, 440, 280, 400, 160, 16);
        ctx.fill();
        ctx.fillStyle = PALETTE.ink;
        ctx.font = `800 36px ${FONT}`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('PAUSED', 640, 340);
        ctx.font = `600 18px ${FONT}`;
        ctx.fillStyle = PALETTE.muted;
        ctx.fillText('Press P or Enter to keep playing', 640, 392);
      }
      if (screen === SCREEN_OVER) drawOver(ctx, state, best);
    },
  };
}
