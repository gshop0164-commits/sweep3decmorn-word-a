// logic.js — the rules of LIMA HURUF, kept apart from the screen.
// A round hides one five-letter word. The player gets six guesses. After
// each guess every tile is coloured: green for the right letter in the
// right place, amber for a right letter in the wrong place, grey for a
// letter the word does not hold (counting repeats the way the word does).
//
// THE TWIST — the Golden Tile: each round one square of the board is
// golden. Land the correct letter on it and the round pays a +50 bonus
// and a star. A HINT (two per round) uncovers one letter of the secret
// word, but it costs 25 points, so a hint is a trade, not a freebie.
import { WORD_SET, wordAt, dailyWord } from './words.js';

export const WORD_LEN = 5;
export const MAX_GUESSES = 6;
export const GOLDEN_BONUS = 50;
export const HINT_COST = 25;
export const HINTS_PER_ROUND = 2;

export function scoreGuess(secret, guess) {
  const result = Array(WORD_LEN).fill('absent');
  const remaining = {};
  for (let i = 0; i < WORD_LEN; i++) {
    if (guess[i] === secret[i]) result[i] = 'correct';
    else remaining[secret[i]] = (remaining[secret[i]] || 0) + 1;
  }
  for (let i = 0; i < WORD_LEN; i++) {
    if (result[i] === 'correct') continue;
    if (remaining[guess[i]] > 0) {
      result[i] = 'present';
      remaining[guess[i]]--;
    }
  }
  return result;
}

export function newRound(secret, seed) {
  const goldenRow = Math.floor(seed / 7) % MAX_GUESSES;
  const goldenCol = seed % WORD_LEN;
  return {
    secret,
    guesses: [],
    marks: [],
    current: '',
    golden: { row: goldenRow, col: goldenCol },
    goldenHit: false,
    hintsLeft: HINTS_PER_ROUND,
    revealed: Array(WORD_LEN).fill(false),
    status: 'playing', // 'playing' | 'won' | 'lost'
    message: '',
  };
}

export function submitGuess(round) {
  const guess = round.current.toUpperCase();
  if (guess.length !== WORD_LEN) return { ok: false, error: 'Not enough letters' };
  if (!WORD_SET.has(guess)) return { ok: false, error: 'Not in the word list' };
  const marks = scoreGuess(round.secret, guess);
  round.guesses.push(guess);
  round.marks.push(marks);
  round.current = '';
  const row = round.guesses.length - 1;
  if (row === round.golden.row && marks[round.golden.col] === 'correct') {
    round.goldenHit = true;
  }
  if (guess === round.secret) {
    round.status = 'won';
    round.message = round.goldenHit
      ? 'You found it — and struck gold on the Golden Tile! +50'
      : 'You found it!';
  } else if (round.guesses.length >= MAX_GUESSES) {
    round.status = 'lost';
    round.message = `Out of guesses — the word was ${round.secret}.`;
  }
  return { ok: true };
}

export function useHint(round) {
  if (round.status !== 'playing') return { ok: false, error: 'Round is over' };
  if (round.hintsLeft <= 0) return { ok: false, error: 'No hints left' };
  const hidden = [];
  for (let i = 0; i < WORD_LEN; i++) if (!round.revealed[i]) hidden.push(i);
  if (hidden.length === 0) return { ok: false, error: 'Nothing left to reveal' };
  const pick = hidden[Math.floor(Math.random() * hidden.length)];
  round.revealed[pick] = true;
  round.hintsLeft--;
  return { ok: true, col: pick, letter: round.secret[pick] };
}

/** Points for a finished round: fewer guesses pay more, gold pays extra. */
export function roundScore(round) {
  if (round.status !== 'won') return 0;
  let score = (MAX_GUESSES - round.guesses.length + 1) * 100;
  if (round.goldenHit) score += GOLDEN_BONUS;
  score -= (HINTS_PER_ROUND - round.hintsLeft) * HINT_COST;
  return Math.max(score, 0);
}

export function pickRandomWord() {
  return wordAt(Math.floor(Math.random() * 100000));
}

export function pickDailyWord() {
  return dailyWord().word;
}
