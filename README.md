# LIMA HURUF — a five-letter word chase

[![Build a Word Game People Want to Play](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)
[![Rank](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/gshop0164-commits/sweep3decmorn-word-a/rank.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)
[![Reward](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/gshop0164-commits/sweep3decmorn-word-a/reward.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)

Guess the hidden five-letter word in six tries. Green means the right letter
in the right place, amber means the right letter in the wrong place, grey
means the word does not hold that letter.

**The twist — the Golden Tile:** one square of the board is golden each
round. Land the correct letter on it and you score a **+50 bonus** and a
star. Two hints per round reveal a letter of the word, at −25 points each,
so every hint is a trade, not a freebie.

**Modes:** 📅 Daily word — one shared word a day. 🎲 Random word — a fresh
word every round. Streaks and total score are kept on your device.

## How to play

Serve `game/` with any static server and open `index.html` in desktop
Chrome — no install, no network. Type with your keyboard or tap the
on-screen keys, press ENTER to submit a guess.

```
node serve.ts   # or: python3 -m http.server --directory game 8080
```

## Layout

- `game/index.html` — the page, with the how-to-play panel on screen
- `game/style.css` — warm paper look, tiles, keyboard
- `game/src/words.js` — the word list (secret words + accepted guesses)
- `game/src/logic.js` — scoring, Golden Tile, hints, round points
- `game/src/ui.js` — board, keyboard, messages, end-of-round card
- `game/src/main.js` — modes, streaks, input, screenshot demo states
- `main.ts` — copies `game/` + `screenshots/` to `/output`, writes `dossier.json`
- `screenshots/` — 3 real renders of the game (start, mid-round, win)

MIT licensed.
