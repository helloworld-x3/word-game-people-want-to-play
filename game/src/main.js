// main.js — The Letter Market: the state of one trading session and the rules that move
// it. Screens: title (with the how-to-play panel), the market floor, and the closing bell.
// The clock runs only on the floor; when it runs out the day ends, win or lose.
//
// ?seed=N fixes the market draws. ?shot=title|market|sold|close (with &seed=N) stages a
// scene for a screenshot instead of running the loop, paints it and sets
// window.__shotReady.

import { createMarket, priceWord, REFRESH_COST, RESTOCK_FEE } from './market.js';
import { isWord, MAX_WORD_LEN, MIN_WORD_LEN } from './words.js';
import { createRandom } from './random.js';
import { createInput } from './input.js';
import { draw, computeLayout, SCREEN_OVER, SCREEN_PLAY, SCREEN_TITLE } from './render.js';
import { sfx } from './audio.js';
import { stageShot } from './shots.js';

export const GOAL = 150;
export const START_PURSE = 50;
export const DURATION = 90;

const canvas = document.getElementById('game');
const ctx = canvas.getContext('2d');
const status = document.getElementById('status');

const params = new URLSearchParams(window.location.search);
const seedParam = Number.parseInt(params.get('seed') ?? '', 10);
const seed = Number.isInteger(seedParam) ? seedParam : Math.floor(Math.random() * 4294967296);
const rng = createRandom(seed);

function freshState(screen) {
  return {
    screen,
    purse: START_PURSE,
    goal: GOAL,
    duration: DURATION,
    timeLeft: DURATION,
    market: null,
    tray: [],
    feedback: null,
    sales: [],
    best: null,
    shakeUntil: 0,
  };
}

let state = freshState(SCREEN_TITLE);
let layout = computeLayout(state);

function say(message) {
  if (status) status.textContent = message;
}

function feedback(text, kind) {
  state.feedback = { text, kind };
  say(text);
}

function openMarket() {
  state.market = createMarket(rng);
  state.tray = [];
}

function startGame() {
  state = freshState(SCREEN_PLAY);
  openMarket();
  feedback('The market is open. Buy letters, sell words.', 'info');
  sfx.refresh();
}

function endGame() {
  state.screen = SCREEN_OVER;
  state.timeLeft = 0;
  sfx.bell();
  if (state.purse >= state.goal) sfx.win();
  say(state.purse >= state.goal ? 'The bell rings. You beat the market.' : 'The bell rings. The market has closed.');
}

function buyTile(index) {
  const tile = state.market.tiles[index];
  if (!tile || tile.stock === 0) return;
  if (state.tray.length >= MAX_WORD_LEN) { feedback(`A word holds at most ${MAX_WORD_LEN} letters.`, 'bad'); sfx.refuse(); return; }
  if (state.purse < tile.price) { feedback(`Not enough in the purse for ${tile.letter} at ${tile.price}¢.`, 'bad'); sfx.refuse(); return; }
  tile.stock -= 1;
  state.purse -= tile.price;
  state.tray.push({ letter: tile.letter, price: tile.price, tile: index });
  sfx.buy();
  feedback(`Bought ${tile.letter} for ${tile.price}¢${tile.letter === state.market.demand ? ' — in demand, pays double' : ''}.`, 'info');
}

function buyLetter(letter) {
  const index = state.market.tiles.findIndex((t) => t.letter === letter);
  if (index === -1) { feedback(`No ${letter} on the market today.`, 'bad'); sfx.refuse(); return; }
  buyTile(index);
}

function giveBack(index) {
  const item = state.tray[index];
  if (!item) return;
  state.tray.splice(index, 1);
  state.market.tiles[item.tile].stock += 1;
  const refund = Math.max(0, item.price - RESTOCK_FEE);
  state.purse += refund;
  sfx.giveBack();
  feedback(`Returned ${item.letter}: ${refund}¢ back after the ${RESTOCK_FEE}¢ restocking fee.`, 'info');
}

function sellWord() {
  const quote = priceWord(state.tray, state.market);
  const word = quote.word;
  if (word.length < MIN_WORD_LEN) { feedback(`Words need at least ${MIN_WORD_LEN} letters.`, 'bad'); sfx.refuse(); return; }
  if (!isWord(word)) {
    state.shakeUntil = performance.now() + 350;
    feedback(`The house does not know “${word}”. Your letters stay yours.`, 'bad');
    sfx.refuse();
    return;
  }
  state.purse += quote.total;
  state.sales.push({ word, total: quote.total });
  if (!state.best || quote.total > state.best.total) state.best = { word, total: quote.total };
  const parts = [`letters ${quote.letters}¢`];
  if (quote.demandExtra) parts.push(`demand +${quote.demandExtra}¢`);
  if (quote.lengthBonus) parts.push(`length +${quote.lengthBonus}¢`);
  if (quote.contractBonus) parts.push(`WANTED bonus +${quote.contractBonus}¢`);
  feedback(`SOLD “${word}” for ${quote.total}¢ — ${parts.join(' · ')}.`, 'good');
  sfx.sell();
  openMarket();
}

function refreshMarket() {
  // Letters in hand go back on the shelf free of the restocking fee; the 2¢ pays for the
  // new draw itself. The purse is checked first, so a refused refresh changes nothing.
  if (state.purse < REFRESH_COST) { feedback('A new market costs 2¢ and the purse is short.', 'bad'); sfx.refuse(); return; }
  for (const item of state.tray) state.market.tiles[item.tile].stock += 1;
  state.tray = [];
  state.purse -= REFRESH_COST;
  state.market = createMarket(rng);
  sfx.refresh();
  feedback('A fresh market opens. New letters, new prices.', 'info');
}

function press(x, y) {
  const hit = (r) => x >= r.x && x <= r.x + r.w && y >= r.y && y <= r.y + r.h;
  if (state.screen !== SCREEN_PLAY) { startGame(); return; }
  for (const box of layout.tiles) if (hit(box)) { buyTile(box.index); return; }
  for (const box of layout.tray) if (hit(box)) { giveBack(box.index); return; }
  for (const button of layout.buttons) {
    if (!hit(button)) continue;
    if (button.name === 'sell') sellWord();
    else if (button.name === 'refresh') refreshMarket();
    return;
  }
}

function enter() {
  if (state.screen === SCREEN_PLAY) sellWord();
  else startGame();
}

function backspace() {
  if (state.screen === SCREEN_PLAY && state.tray.length > 0) giveBack(state.tray.length - 1);
}

function letter(ch) {
  if (state.screen === SCREEN_PLAY) buyLetter(ch);
}

// Screenshots stage a fixed scene and stop; a live game runs the loop.
const shot = params.get('shot');
if (shot) {
  stageShot(state, shot, seed);
  layout = draw(ctx, state, performance.now());
  requestAnimationFrame(() => {
    draw(ctx, state, performance.now());
    window.__shotReady = true;
  });
} else {
  createInput(canvas, { press, letter, backspace, enter });
  let last = performance.now();
  const frame = (now) => {
    const dt = Math.min(0.25, (now - last) / 1000);
    last = now;
    if (state.screen === SCREEN_PLAY) {
      state.timeLeft -= dt;
      if (state.timeLeft <= 0) endGame();
    }
    layout = draw(ctx, state, now);
    requestAnimationFrame(frame);
  };
  layout = draw(ctx, state, last);
  requestAnimationFrame(frame);
}
