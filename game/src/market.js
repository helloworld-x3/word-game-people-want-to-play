// market.js — the market itself: which letter tiles are on sale today, what they cost, the
// one letter in demand, and the WANTED contract that pays a bonus. A market is always
// stocked so that real words can be spelled from it: the draw is repeated until the rack
// holds several spellable words, so a player is never stuck with impossible letters.

import { hasDoubleLetter, lengthBonus, letterWorth, spellableWords } from './words.js';
import { chance, pick, randomInt } from './random.js';

export const TILE_COUNT = 12;
export const MAX_STOCK = 3;
export const REFRESH_COST = 2;
export const RESTOCK_FEE = 1;

/** The letter bag, weighted the way English uses letters: plenty of E, very little Q. */
const BAG =
  'EEEEEEEEEEEE' + 'AAAAAAAAA' + 'IIIIIIIII' + 'OOOOOOOO' + 'NNNNNN' + 'RRRRRR' +
  'TTTTTT' + 'LLLL' + 'SSSS' + 'UUUU' + 'DDDD' + 'GGG' + 'BB' + 'CC' + 'MM' + 'PP' +
  'FF' + 'HH' + 'VV' + 'WW' + 'YY' + 'K' + 'J' + 'X' + 'Q' + 'Z';

/** Draw tiles until there are TILE_COUNT different letters and a healthy pile of copies. */
function drawTiles(rng) {
  const byLetter = new Map();
  let copies = 0;
  let guard = 0;
  while ((byLetter.size < TILE_COUNT || copies < 16) && guard < 400) {
    guard += 1;
    const letter = BAG[randomInt(rng, BAG.length)];
    const tile = byLetter.get(letter);
    if (tile) {
      if (tile.stock < MAX_STOCK) { tile.stock += 1; copies += 1; }
    } else if (byLetter.size < TILE_COUNT) {
      byLetter.set(letter, { letter, stock: 1, price: 0, sale: false });
      copies += 1;
    }
  }
  return [...byLetter.values()];
}

/**
 * A fresh market: tiles with wobbled prices, one tile on sale at half price, one letter in
 * demand (it pays double inside a sold word), and a contract drawn from words this very
 * rack can spell, so the bonus is always reachable.
 */
export function createMarket(rng) {
  let best = null;
  for (let attempt = 0; attempt < 60; attempt += 1) {
    const tiles = drawTiles(rng);
    const words = spellableWords(tiles);
    const good = words.filter((w) => w.length >= 4).length;
    const long = words.filter((w) => w.length >= 5).length;
    const score = good + 2 * long;
    if (!best || score > best.score) best = { tiles, words, score };
    if (good >= 4 && long >= 1) break;
  }
  const { tiles, words } = best;
  for (const tile of tiles) {
    tile.price = Math.max(1, letterWorth(tile.letter) + pick(rng, [-1, 0, 0, 1]));
  }
  const saleTile = tiles[randomInt(rng, tiles.length)];
  saleTile.sale = true;
  saleTile.price = Math.max(1, Math.floor(saleTile.price / 2));
  const letters = tiles.map((t) => t.letter);
  const pricey = letters.filter((l) => letterWorth(l) >= 4);
  const demand = pick(rng, pricey.length > 0 ? pricey : letters);
  return { tiles, demand, contract: pickContract(rng, words) };
}

/** The WANTED contract for a market, always one this rack can actually fulfil. */
export function pickContract(rng, words) {
  const pool = words.filter((w) => w.length >= 4);
  if (pool.length === 0) return { type: 'length', n: 3, bonus: 6 };
  const options = [];
  const maxLen = Math.max(...pool.map((w) => w.length));
  const n = Math.min(6, Math.max(4, maxLen - (chance(rng, 0.5) ? 0 : 1)));
  options.push({ type: 'length', n, bonus: 4 * n - 8 });
  const word = pick(rng, pool);
  options.push({ type: 'contains', letter: word[Math.floor(word.length / 2)], bonus: 10 });
  options.push({ type: 'starts', letter: word[0], bonus: 10 });
  options.push({ type: 'ends', letter: word[word.length - 1], bonus: 10 });
  if (pool.some(hasDoubleLetter)) options.push({ type: 'double', bonus: 12 });
  return pick(rng, options);
}

/** True when `word` fulfils the contract. */
export function contractMet(contract, word) {
  switch (contract.type) {
    case 'length': return word.length >= contract.n;
    case 'contains': return word.includes(contract.letter);
    case 'starts': return word.startsWith(contract.letter);
    case 'ends': return word.endsWith(contract.letter);
    case 'double': return hasDoubleLetter(word);
    default: return false;
  }
}

/** The contract as the poster on the wall words it. */
export function contractText(contract) {
  switch (contract.type) {
    case 'length': return `any word of ${contract.n} or more letters`;
    case 'contains': return `a word containing the letter ${contract.letter}`;
    case 'starts': return `a word starting with ${contract.letter}`;
    case 'ends': return `a word ending in ${contract.letter}`;
    case 'double': return 'a word with a double letter (BOOK, LETTER…)';
    default: return 'any word';
  }
}

/**
 * What a tray of bought letters fetches if sold now: each letter pays the price on its
 * tile, a letter in demand pays twice, and length and the contract add their bonuses.
 * Returns the parts as well as the total, so the game can show its working.
 */
export function priceWord(tray, market) {
  const word = tray.map((t) => t.letter).join('');
  let letters = 0;
  let demandExtra = 0;
  for (const t of tray) {
    letters += t.price;
    if (t.letter === market.demand) demandExtra += t.price;
  }
  const length = lengthBonus(word.length);
  const contract = contractMet(market.contract, word) ? market.contract.bonus : 0;
  return { word, letters, demandExtra, lengthBonus: length, contractBonus: contract, total: letters + demandExtra + length + contract };
}
