// ui.js — everything the player sees: the board, the keyboard, the
// how-to-play panel and the end-of-round card. All drawing is plain DOM,
// so the game stays readable at a glance when it is shrunk to a screenshot.
import { WORD_LEN, MAX_GUESSES, roundScore } from './logic.js';

const KEY_ROWS = ['QWERTYUIOP', 'ASDFGHJKL', 'ZXCVBNM'];

export function buildBoard(root) {
  root.innerHTML = '';
  const grid = document.createElement('div');
  grid.className = 'grid';
  for (let r = 0; r < MAX_GUESSES; r++) {
    const row = document.createElement('div');
    row.className = 'row';
    for (let c = 0; c < WORD_LEN; c++) {
      const tile = document.createElement('div');
      tile.className = 'tile';
      tile.id = `tile-${r}-${c}`;
      row.appendChild(tile);
    }
    grid.appendChild(row);
  }
  root.appendChild(grid);
  return grid;
}

export function buildKeyboard(root, onKey) {
  root.innerHTML = '';
  for (const row of KEY_ROWS) {
    const rowEl = document.createElement('div');
    rowEl.className = 'kb-row';
    if (row === 'ZXCVBNM') {
      const enter = document.createElement('button');
      enter.className = 'key wide';
      enter.textContent = 'ENTER';
      enter.addEventListener('click', () => onKey('ENTER'));
      rowEl.appendChild(enter);
    }
    for (const letter of row) {
      const key = document.createElement('button');
      key.className = 'key';
      key.textContent = letter;
      key.id = `key-${letter}`;
      key.addEventListener('click', () => onKey(letter));
      rowEl.appendChild(key);
    }
    if (row === 'ZXCVBNM') {
      const back = document.createElement('button');
      back.className = 'key wide';
      back.textContent = '⌫';
      back.addEventListener('click', () => onKey('BACK'));
      rowEl.appendChild(back);
    }
    root.appendChild(rowEl);
  }
}

export function paintRound(round) {
  for (let r = 0; r < MAX_GUESSES; r++) {
    for (let c = 0; c < WORD_LEN; c++) {
      const tile = document.getElementById(`tile-${r}-${c}`);
      if (!tile) continue;
      tile.className = 'tile';
      tile.textContent = '';
      if (r === round.golden.row && c === round.golden.col) tile.classList.add('golden');
      if (r < round.guesses.length) {
        tile.textContent = round.guesses[r][c];
        tile.classList.add(round.marks[r][c]);
      } else if (r === round.guesses.length) {
        tile.textContent = round.current[c] || '';
        if (round.current[c]) tile.classList.add('filled');
      }
      if (round.revealed[c] && r === round.guesses.length) {
        tile.classList.add('hinted');
        tile.textContent = round.secret[c];
      }
    }
  }
  const best = {};
  round.guesses.forEach((guess, gi) => {
    for (let c = 0; c < WORD_LEN; c++) {
      const letter = guess[c];
      const mark = round.marks[gi][c];
      const rank = { correct: 3, present: 2, absent: 1 }[mark];
      if ((best[letter] || 0) < rank) best[letter] = rank;
    }
  });
  for (const letter of Object.keys(best)) {
    const key = document.getElementById(`key-${letter}`);
    if (!key) continue;
    key.classList.remove('correct', 'present', 'absent');
    key.classList.add(['', 'absent', 'present', 'correct'][best[letter]]);
  }
}

export function showMessage(text, kind = 'info') {
  const el = document.getElementById('message');
  el.textContent = text;
  el.className = `message show ${kind}`;
  clearTimeout(showMessage._t);
  showMessage._t = setTimeout(() => { el.className = 'message'; }, 2600);
}

export function showEndCard(round, totalScore, streak, onNext) {
  const card = document.getElementById('endcard');
  const title = document.getElementById('end-title');
  const body = document.getElementById('end-body');
  const score = roundScore(round);
  if (round.status === 'won') {
    title.textContent = round.goldenHit ? '★ You found it — and struck gold! ★' : 'You found it!';
    body.innerHTML =
      `<p>The word was <strong>${round.secret}</strong>, in ${round.guesses.length} of ${MAX_GUESSES} guesses.</p>` +
      `<p>Round score: <strong>${score}</strong> points` +
      (round.goldenHit ? ' (includes the +50 Golden Tile bonus)' : '') +
      `.</p><p>Total score: <strong>${totalScore}</strong> &nbsp;•&nbsp; Streak: <strong>${streak} 🔥</strong></p>`;
  } else {
    title.textContent = 'Out of guesses';
    body.innerHTML =
      `<p>The word was <strong>${round.secret}</strong>.</p>` +
      `<p>Total score: <strong>${totalScore}</strong> &nbsp;•&nbsp; Streak reset.</p>`;
  }
  const next = document.getElementById('next-btn');
  next.textContent = 'Play another word →';
  next.onclick = onNext;
  card.classList.remove('hidden');
}

export function hideEndCard() {
  document.getElementById('endcard').classList.add('hidden');
}
