# The Letter Market

[![bounty](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)
[![rank](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/helloworld-x3/word-game-people-want-to-play/rank.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)
[![reward](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/helloworld-x3/word-game-people-want-to-play/reward.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)

A word game where **letters have prices**. Built for the make.fun bounty
[Build a word game people want to play](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01).

## The game

You open a stall on the letter exchange with **50¢ and 90 seconds**. The market shows 12
letter tiles, each with a price that wobbles from market to market — common letters are
cheap, rare ones dear. One tile is on **SALE** at half price; one letter is **IN DEMAND**
and pays double inside a sold word.

Buy letters (click a tile, or type its letter), build a word of 3–8 letters, and sell it
back to the house. A sale pays the letters' prices — demand letters double — plus a
**length bonus**, plus the **WANTED contract bonus** when your word fits the poster on the
wall (a word ending in E, a word with a double letter, …). The house only buys words in
its dictionary of common English words; made-up words are refused and your letters stay
yours. Returning a letter costs a 1¢ restocking fee, a fresh market costs 2¢, and unsold
letters are worth nothing at the bell. Finish with **150¢ or more** when the closing bell
rings and you have beaten the market.

Every market is stocked so real words can always be spelled from it, and every contract
is drawn from words that very rack can spell — the bonus is always reachable.

## Play it

No install, no network: serve the `game/` folder with any static server and open
`game/index.html` in desktop Chrome. From this repository:

```
node serve.ts        # then open http://localhost:8080
```

Mouse and keyboard both work: type letters to buy, Backspace returns a letter, Enter
sells. The title screen carries the full rules.

## Layout

- `game/index.html` — the page and its styles
- `game/src/words.js` — the house dictionary (~2,000 common words) and letter values
- `game/src/market.js` — market draws, prices, the SALE tile, demand, WANTED contracts
- `game/src/main.js` — the session state and the rules that move it
- `game/src/render.js` — the newspaper-and-ledger drawing and the click layout
- `game/src/input.js` — keyboard and mouse, normalised to game actions
- `game/src/audio.js` — small WebAudio sounds, no audio files
- `game/src/shots.js` — the staged scenes behind the screenshots
- `main.ts` — hands the entry in: a pre-flight check, then copies `game/` and
  `screenshots/` to the output and writes `dossier.json`
- `screenshots/` — the title screen (cover), a market mid-trade, a word just sold with
  its price broken down, and the closing bell

## License

MIT — see `LICENSE`.
