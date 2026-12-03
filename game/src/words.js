// words.js — the word list for LIMA HURUF.
// Every entry is a common five-letter English word. The same list is both
// the pool of secret words and the set of accepted guesses, so every guess
// a player types is a word they could have been asked to find.
export const WORDS = [
  'APPLE', 'BRAVE', 'CLOUD', 'DANCE', 'EAGLE', 'FLAME', 'GRAPE', 'HEART',
  'IVORY', 'JUMBO', 'KARMA', 'LEMON', 'MANGO', 'NIGHT', 'OCEAN', 'PIANO',
  'QUEEN', 'RIVER', 'STONE', 'TIGER', 'UMBRA', 'VIVID', 'WATER', 'YOUTH',
  'ZEBRA', 'BREAD', 'CHAIR', 'DREAM', 'EARTH', 'FROST', 'GLASS', 'HONEY',
  'IGLOO', 'JELLY', 'KOALA', 'LIGHT', 'MUSIC', 'NOBLE', 'ORBIT', 'PEACH',
  'QUILT', 'ROBIN', 'SUGAR', 'TABLE', 'ULTRA', 'VALVE', 'WHALE', 'YEARN',
  'ZIPPY', 'ANGEL', 'BEACH', 'CRANE', 'DELTA', 'ELBOW', 'FABLE', 'GIANT',
  'HORSE', 'INDEX', 'JOINT', 'KAPPA', 'LANCE', 'MAPLE', 'NERVE', 'OASIS',
  'PEARL', 'QUICK', 'RADIO', 'SNAKE', 'TOWER', 'UNITY', 'VIRAL', 'WOVEN',
  'YACHT', 'ZESTY', 'AMBER', 'BISON', 'CANDY', 'DUSKY', 'EMBER', 'FUDGE',
  'GHOST', 'HABIT', 'INPUT', 'JOKER', 'KNIFE', 'LOGIC', 'MIRTH', 'NORTH',
  'OPERA', 'PLAZA', 'QUEST', 'RIDGE', 'SOLAR', 'TULIP', 'URBAN', 'VENOM',
  'WALTZ', 'YEAST', 'ZONAL', 'ACORN', 'BLISS', 'COBRA', 'DAISY', 'ELITE',
  'FERRY', 'GLOBE', 'HAVEN', 'INBOX', 'JUMPS', 'KAYAK', 'LLAMA', 'MELON',
  'NINJA', 'OXIDE', 'PIZZA', 'QUOTA', 'RAVEN', 'SCOUT', 'TANGO', 'USAGE',
  'VOICE', 'WHEAT', 'YODEL', 'ZIGGY', 'ALOFT', 'BERRY', 'CIVIC', 'DODGE',
  'EPOCH', 'FOCAL', 'GRAND', 'HELLO', 'IRONY', 'JAZZY', 'KNEEL', 'LEAPT',
  'MIMIC', 'NUDGE', 'OUGHT', 'PRISM', 'QUIRK', 'ROAST', 'SHEEP', 'THORN',
  'UPSET', 'VISTA', 'WAGER', 'YIELD', 'ZILCH', 'ABOVE', 'BLOOM', 'CHESS',
  'DIZZY', 'EAGER', 'FLINT', 'GRIND', 'HAPPY', 'IMAGE', 'JOUST', 'KNOLL',
];

export const WORD_SET = new Set(WORDS);

/** Pick a word from the list by an integer seed. */
export function wordAt(seed) {
  const i = ((seed % WORDS.length) + WORDS.length) % WORDS.length;
  return WORDS[i];
}

/** The daily word: the same word for everyone on the same calendar day. */
export function dailyWord(date = new Date()) {
  const day = Math.floor(Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()) / 86400000);
  return { word: wordAt(day * 7919 + 13), day };
}
