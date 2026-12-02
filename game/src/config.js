// Every tuning number and colour in one place. The playfield is a fixed 1280x720 logical
// area; the renderer scales it to the window, so no rule below depends on the screen size.

export const FIELD = { width: 1280, height: 720 };

/** The simulation's fixed step, in seconds: 60 updates a second whatever the display's rate. */
export const STEP = 1 / 60;

/** One game: 10 rounds, 3 lives, 20 seconds a round. */
export const ROUNDS = 10;
export const LIVES = 3;
export const ROUND_SECONDS = 20;
export const TILES_PER_ROUND = 6;

/** Scoring: a right fuse pays 100 plus up to 50 for speed; a streak multiplies it. */
export const POINTS_BASE = 100;
export const POINTS_SPEED_MAX = 50;
export const STREAK_STEP = 0.1;
export const STREAK_CAP = 2.0;
export const HINT_COST = 25;

/** Seconds the feedback card stays up after a fuse, right or wrong. */
export const FEEDBACK_SECONDS = 1.6;

export const PALETTE = {
  backdrop: '#f6efe3',
  paper: '#fffaf0',
  panel: '#efe4cd',
  ink: '#2b2620',
  muted: '#7a6f5d',
  tile: '#ffffff',
  tileEdge: '#d8c9a8',
  tilePicked: '#ffd66e',
  tilePickedEdge: '#d9a400',
  tileRight: '#3f9d63',
  tileWrong: '#d05545',
  accent: '#c96f2e',
  accentDark: '#a8541f',
  bar: '#3f9d63',
  barLow: '#d05545',
  heart: '#d05545',
  heartEmpty: '#d8c9a8',
  shadow: 'rgba(43, 38, 32, 0.16)',
};

export const FONT = 'system-ui, -apple-system, "Segoe UI", sans-serif';

/** Where the best score is kept between visits (this browser only). */
export const BEST_KEY = 'fuseword.best';
