// shots.js — the staged scenes behind ?shot=title|market|sold|close. Each scene builds a
// real state of the game (a real market from the seeded draw, real tiles in the tray) and
// the main module paints it once for the screenshot, so a picture is always of the game
// as it is actually played, never a mock-up.

import { createMarket } from './market.js';
import { spellableWords } from './words.js';
import { createRandom } from './random.js';
import { SCREEN_OVER, SCREEN_PLAY, SCREEN_TITLE } from './render.js';

function buyIntoTray(state, letter) {
  const index = state.market.tiles.findIndex((t) => t.letter === letter);
  if (index === -1) return false;
  const tile = state.market.tiles[index];
  if (tile.stock === 0) return false;
  tile.stock -= 1;
  state.tray.push({ letter: tile.letter, price: tile.price, tile: index });
  return true;
}

/** The day's earlier trading, shared by the scenes that look back on it. */
function earlierSales() {
  return [
    { word: 'CRANE', total: 21 },
    { word: 'STAMP', total: 24 },
    { word: 'PLANET', total: 42 },
  ];
}

/** Put `state` into the named scene. The live game never calls this. */
export function stageShot(state, name, seed) {
  if (name !== 'market' && name !== 'sold' && name !== 'close') {
    state.screen = SCREEN_TITLE;
    return;
  }
  const rng = createRandom(seed);
  state.screen = SCREEN_PLAY;
  state.market = createMarket(rng);
  state.duration = 90;

  if (name === 'market') {
    state.purse = 87;
    state.timeLeft = 47;
    state.sales = [{ word: 'CRANE', total: 21 }, { word: 'TILES', total: 19 }];
    state.best = { word: 'CRANE', total: 21 };
    // A word half built: the first four letters of a word this rack can spell.
    const words = spellableWords(state.market.tiles).filter((w) => w.length >= 5 && w.length <= 6);
    const target = words.length > 0 ? words[0] : '';
    for (const ch of target.slice(0, 4)) buyIntoTray(state, ch);
    const last = state.tray[state.tray.length - 1];
    state.feedback = last
      ? { text: `Bought ${last.letter} for ${last.price}¢${last.letter === state.market.demand ? ' — in demand, pays double' : ''}. One letter short of “${target}”.`, kind: 'info' }
      : null;
    return;
  }

  if (name === 'sold') {
    state.purse = 126;
    state.timeLeft = 38;
    state.sales = earlierSales();
    state.best = { word: 'PLANET', total: 42 };
    state.feedback = {
      text: 'SOLD “PLANET” for 42¢ — letters 18¢ · demand +6¢ · length +8¢ · WANTED bonus +10¢.',
      kind: 'good',
    };
    return;
  }

  if (name === 'close') {
    state.screen = SCREEN_OVER;
    state.purse = 163;
    state.timeLeft = 0;
    state.sales = [
      ...earlierSales(),
      { word: 'MARKET', total: 38 },
      { word: 'GARDEN', total: 29 },
    ];
    state.best = { word: 'PLANET', total: 42 };
  }
}
