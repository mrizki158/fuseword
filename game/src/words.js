// The word list: 60 compound words in three tiers, each with its two halves and the
// clue the player reads. Every half is a real English word on its own; only the two
// halves shown fuse into the word the clue describes.
export const TIERS = { EASY: 0, MEDIUM: 1, HARD: 2 };

// Rounds 1-3 draw easy, 4-6 medium, 7-8 medium or hard, 9-10 hard.
export function tierForRound(round, random) {
  if (round <= 3) return TIERS.EASY;
  if (round <= 6) return TIERS.MEDIUM;
  if (round <= 8) return random.next() < 0.5 ? TIERS.MEDIUM : TIERS.HARD;
  return TIERS.HARD;
}

export const WORDS = [
  // ---- Easy: everyday compounds, halves you can picture ----
  { a: 'SUN', b: 'FLOWER', def: 'a tall yellow flower that turns to follow the sun', tier: 0 },
  { a: 'BUTTER', b: 'FLY', def: 'an insect with big colourful wings', tier: 0 },
  { a: 'RAIN', b: 'BOW', def: 'a band of colours in the sky after rain', tier: 0 },
  { a: 'STAR', b: 'FISH', def: 'a five-armed creature on the sea floor', tier: 0 },
  { a: 'SNOW', b: 'MAN', def: 'a figure built from packed snow, with a carrot nose', tier: 0 },
  { a: 'FOOT', b: 'BALL', def: 'a game kicked around a field, eleven a side', tier: 0 },
  { a: 'BOOK', b: 'MARK', def: 'a strip that saves your place in a book', tier: 0 },
  { a: 'TEA', b: 'CUP', def: 'a small cup for a hot drink', tier: 0 },
  { a: 'FIRE', b: 'FLY', def: 'a beetle that glows in the dark', tier: 0 },
  { a: 'MOON', b: 'LIGHT', def: 'the pale glow of the night sky', tier: 0 },
  { a: 'SEA', b: 'SHELL', def: 'a hard case a shellfish lives in', tier: 0 },
  { a: 'HONEY', b: 'MOON', def: 'a holiday taken right after a wedding', tier: 0 },
  { a: 'WATER', b: 'FALL', def: 'a river dropping off a cliff', tier: 0 },
  { a: 'BED', b: 'ROOM', def: 'the room where you sleep', tier: 0 },
  { a: 'CUP', b: 'CAKE', def: 'a tiny frosted cake, one per person', tier: 0 },
  { a: 'DOG', b: 'HOUSE', def: 'a small shelter for a pet dog', tier: 0 },
  { a: 'PAN', b: 'CAKE', def: 'a flat fried batter, served with syrup', tier: 0 },
  { a: 'ICE', b: 'BERG', def: 'a floating mountain of ice', tier: 0 },
  { a: 'KEY', b: 'BOARD', def: 'the panel of keys you type on', tier: 0 },
  { a: 'SUN', b: 'SET', def: 'when the sun drops below the horizon', tier: 0 },
  // ---- Medium: familiar, but the halves can mislead ----
  { a: 'THUNDER', b: 'STORM', def: 'loud sky weather, with lightning and heavy rain', tier: 1 },
  { a: 'GRASS', b: 'HOPPER', def: 'a jumping insect in the meadow', tier: 1 },
  { a: 'LADY', b: 'BUG', def: 'a tiny red beetle with black spots', tier: 1 },
  { a: 'JELLY', b: 'FISH', def: 'a stinging sea creature with no bones', tier: 1 },
  { a: 'DRAGON', b: 'FLY', def: 'a long-winged insect that hunts over ponds', tier: 1 },
  { a: 'SPIDER', b: 'WEB', def: 'the silk threads an arachnid weaves to catch flies', tier: 1 },
  { a: 'LIGHT', b: 'HOUSE', def: 'a tower whose beam warns ships away from rocks', tier: 1 },
  { a: 'WIND', b: 'MILL', def: 'a tower whose sails grind grain', tier: 1 },
  { a: 'GOLD', b: 'FISH', def: 'a small orange pet that swims in a bowl', tier: 1 },
  { a: 'EARTH', b: 'QUAKE', def: 'when the ground itself shakes', tier: 1 },
  { a: 'CROSS', b: 'ROAD', def: 'the place where two roads meet', tier: 1 },
  { a: 'BIRTH', b: 'DAY', def: 'the yearly anniversary of the day you were born', tier: 1 },
  { a: 'FINGER', b: 'PRINT', def: 'the unique pattern on your fingertip', tier: 1 },
  { a: 'PASS', b: 'WORD', def: 'a secret phrase that unlocks an account', tier: 1 },
  { a: 'NOTE', b: 'BOOK', def: 'blank pages bound together for writing', tier: 1 },
  { a: 'TOOTH', b: 'BRUSH', def: 'what you scrub your teeth with', tier: 1 },
  { a: 'BACK', b: 'PACK', def: 'a bag you carry on your shoulders', tier: 1 },
  { a: 'AIR', b: 'PORT', def: 'where planes take off and land', tier: 1 },
  { a: 'GUARD', b: 'DOG', def: 'a dog trained to watch over a home', tier: 1 },
  { a: 'SUN', b: 'GLASSES', def: 'tinted lenses that shade your eyes', tier: 1 },
  // ---- Hard: the halves hide the meaning ----
  { a: 'BUTTER', b: 'SCOTCH', def: 'a sweet made from butter and brown sugar', tier: 2 },
  { a: 'HONEY', b: 'SUCKLE', def: 'a climbing flower with sweet nectar', tier: 2 },
  { a: 'PINE', b: 'APPLE', def: 'a spiky tropical fruit, yellow inside', tier: 2 },
  { a: 'STRAW', b: 'BERRY', def: 'a small red heart-shaped fruit', tier: 2 },
  { a: 'BLACK', b: 'BERRY', def: 'a dark fruit that grows on brambles', tier: 2 },
  { a: 'WATER', b: 'MELON', def: 'a huge green fruit with red flesh', tier: 2 },
  { a: 'GRAPE', b: 'FRUIT', def: 'a large, bitter citrus fruit', tier: 2 },
  { a: 'MOON', b: 'STONE', def: 'a gemstone that glows like the moon', tier: 2 },
  { a: 'STAR', b: 'DUST', def: 'cosmic glitter — magic in stories', tier: 2 },
  { a: 'SILVER', b: 'LINING', def: 'a hopeful side to bad news', tier: 2 },
  { a: 'BREAK', b: 'FAST', def: 'the first meal of the day', tier: 2 },
  { a: 'WORK', b: 'SHOP', def: 'a hands-on learning session', tier: 2 },
  { a: 'DOWN', b: 'LOAD', def: 'to fetch a file from the internet', tier: 2 },
  { a: 'OVER', b: 'COAT', def: 'a long warm outer coat', tier: 2 },
  { a: 'UNDER', b: 'GROUND', def: 'beneath the surface of the earth', tier: 2 },
  { a: 'AFTER', b: 'NOON', def: 'the time of day after midday', tier: 2 },
  { a: 'MID', b: 'NIGHT', def: "twelve o'clock at night", tier: 2 },
  { a: 'EVERY', b: 'THING', def: 'all of it, without exception', tier: 2 },
  { a: 'ANY', b: 'ONE', def: 'any person at all', tier: 2 },
  { a: 'HOME', b: 'WORK', def: 'school tasks done at home', tier: 2 },
];

// Every half in the list, for drawing decoy tiles that are real words too.
export const ALL_HALVES = [...new Set(WORDS.flatMap((w) => [w.a, w.b]))];
