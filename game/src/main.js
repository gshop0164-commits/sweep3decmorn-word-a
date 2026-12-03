// main.js — wires the game together: modes, streaks, hints, keyboard
// input and the three demo states the screenshots are taken from.
// Modes: DAILY (one shared word a day) and RANDOM (a fresh word each round).
import { newRound, submitGuess, useHint, roundScore, pickDailyWord, pickRandomWord } from './logic.js';
import { buildBoard, buildKeyboard, paintRound, showMessage, showEndCard, hideEndCard } from './ui.js';

const boardRoot = document.getElementById('board');
const keyboardRoot = document.getElementById('keyboard');
const modeLabel = document.getElementById('mode-label');
const scoreLabel = document.getElementById('score-label');
const streakLabel = document.getElementById('streak-label');
const hintsLabel = document.getElementById('hints-label');
const hintBtn = document.getElementById('hint-btn');
const howto = document.getElementById('howto');
const newWordBtn = document.getElementById('newword-btn');
const modeBtn = document.getElementById('mode-btn');
const statusEl = document.getElementById('status');

const store = {
  get(key, fallback) {
    try {
      const v = localStorage.getItem(`limahuruf:${key}`);
      return v === null ? fallback : JSON.parse(v);
    } catch { return fallback; }
  },
  set(key, value) {
    try { localStorage.setItem(`limahuruf:${key}`, JSON.stringify(value)); } catch { /* private mode */ }
  },
};

let mode = 'daily';
let round = null;
let totalScore = store.get('totalScore', 0);
let streak = store.get('streak', 0);

function startRound() {
  const secret = mode === 'daily' ? pickDailyWord() : pickRandomWord();
  const seed = mode === 'daily'
    ? Math.floor(Date.now() / 86400000)
    : Math.floor(Math.random() * 100000);
  round = newRound(secret, seed);
  hideEndCard();
  refreshHud();
  paintRound(round);
  statusEl.textContent = `New ${mode} word. Six guesses, five letters each.`;
}

function refreshHud() {
  modeLabel.textContent = mode === 'daily' ? '📅 Daily word' : '🎲 Random word';
  scoreLabel.textContent = `Score ${totalScore}`;
  streakLabel.textContent = `Streak ${streak} 🔥`;
  hintsLabel.textContent = `Hints ${round ? round.hintsLeft : 0}/2`;
  hintBtn.disabled = !round || round.status !== 'playing' || round.hintsLeft <= 0;
}

function handleKey(key) {
  if (!round || round.status !== 'playing') return;
  if (key === 'ENTER') {
    const res = submitGuess(round);
    if (!res.ok) { showMessage(res.error, 'warn'); return; }
    paintRound(round);
    refreshHud();
    if (round.status === 'won') {
      totalScore += roundScore(round);
      streak += 1;
      store.set('totalScore', totalScore);
      store.set('streak', streak);
      showMessage(round.message, 'good');
      showEndCard(round, totalScore, streak, startRound);
      refreshHud();
    } else if (round.status === 'lost') {
      streak = 0;
      store.set('totalScore', totalScore);
      store.set('streak', streak);
      showMessage(round.message, 'bad');
      showEndCard(round, totalScore, streak, startRound);
      refreshHud();
    }
    return;
  }
  if (key === 'BACK') {
    round.current = round.current.slice(0, -1);
    paintRound(round);
    return;
  }
  if (/^[A-Z]$/.test(key) && round.current.length < 5) {
    round.current += key;
    paintRound(round);
  }
}

buildBoard(boardRoot);
buildKeyboard(keyboardRoot, handleKey);
document.addEventListener('keydown', (e) => {
  if (e.key === 'Enter') handleKey('ENTER');
  else if (e.key === 'Backspace') handleKey('BACK');
  else if (/^[a-zA-Z]$/.test(e.key)) handleKey(e.key.toUpperCase());
});

hintBtn.addEventListener('click', () => {
  const res = useHint(round);
  if (!res.ok) { showMessage(res.error, 'warn'); return; }
  showMessage(`Hint: column ${res.col + 1} is “${res.letter}” (−25 pts)`, 'info');
  paintRound(round);
  refreshHud();
});
newWordBtn.addEventListener('click', startRound);
modeBtn.addEventListener('click', () => {
  mode = mode === 'daily' ? 'random' : 'daily';
  modeBtn.textContent = mode === 'daily' ? 'Switch to Random' : 'Switch to Daily';
  startRound();
});
document.getElementById('howto-btn').addEventListener('click', () => {
  howto.classList.toggle('hidden');
});

// ---- demo states for the screenshots (?shot=start|play|end) ----
const params = new URLSearchParams(location.search);
const shot = params.get('shot');
if (shot === 'start') {
  startRound();
  howto.classList.remove('hidden');
} else if (shot === 'play') {
  startRound();
  // A round in progress: two guesses in, one green, one amber, third typed.
  round.secret = 'APPLE';
  round.golden = { row: 2, col: 1 };
  round.guesses = ['CRANE', 'PEACH'];
  round.marks = [
    ['absent', 'absent', 'present', 'absent', 'correct'],
    ['present', 'present', 'present', 'absent', 'absent'],
  ];
  round.current = 'PLA';
  round.goldenHit = false;
  paintRound(round);
  showMessage('Three ambers — P, E and A are all in the word!', 'good');
} else if (shot === 'end') {
  startRound();
  round.secret = 'APPLE';
  round.golden = { row: 2, col: 1 };
  round.guesses = ['CRANE', 'PEACH', 'APPLE'];
  round.marks = [
    ['absent', 'absent', 'present', 'absent', 'correct'],
    ['present', 'present', 'present', 'absent', 'absent'],
    ['correct', 'correct', 'correct', 'correct', 'correct'],
  ];
  round.status = 'won';
  round.goldenHit = true;
  round.message = 'You found it — and struck gold on the Golden Tile! +50';
  totalScore += roundScore(round);
  streak = 3;
  paintRound(round);
  showEndCard(round, totalScore, streak, startRound);
  refreshHud();
} else {
  startRound();
}
