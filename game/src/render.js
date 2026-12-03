// render.js — everything the player sees, drawn on one canvas in a newspaper-and-ledger
// style: warm paper, ink rules, a serif masthead, prices in a typewriter face. It also
// computes the layout (where every tile and button sits) so the input code can hit-test
// clicks against exactly what was drawn.

import { contractText, priceWord } from './market.js';

export const VIEW_W = 1280;
export const VIEW_H = 800;

export const SCREEN_TITLE = 'title';
export const SCREEN_PLAY = 'play';
export const SCREEN_OVER = 'over';

const PAPER = '#f7f2e7';
const PANEL = '#fffdf4';
const PANEL_SHADE = '#efe7d2';
const INK = '#24313d';
const FAINT = '#7d7462';
const RED = '#b3402a';
const TEAL = '#17685a';
const GOLD = '#a87c14';
const TILE_FACE = '#fffef9';

const SERIF = 'Georgia, "Times New Roman", serif';
const MONO = '"Courier New", ui-monospace, monospace';

function rect(ctx, x, y, w, h, fill) {
  ctx.fillStyle = fill;
  ctx.fillRect(x, y, w, h);
}

function panel(ctx, x, y, w, h, fill = PANEL) {
  ctx.fillStyle = 'rgba(36, 49, 61, 0.18)';
  ctx.fillRect(x + 3, y + 4, w, h);
  rect(ctx, x, y, w, h, fill);
  ctx.strokeStyle = INK;
  ctx.lineWidth = 2;
  ctx.strokeRect(x, y, w, h);
}

function text(ctx, str, x, y, font, color = INK, align = 'left') {
  ctx.font = font;
  ctx.fillStyle = color;
  ctx.textAlign = align;
  ctx.textBaseline = 'alphabetic';
  ctx.fillText(str, x, y);
}

function rule(ctx, x, y, w, color = INK, width = 2) {
  rect(ctx, x, y, w, width, color);
}

/** Break `str` into lines that fit `maxWidth` in the current font, at most `maxLines`. */
function wrapLines(ctx, str, maxWidth, maxLines) {
  const words = str.split(' ');
  const lines = [];
  let line = '';
  for (const word of words) {
    const trial = line === '' ? word : `${line} ${word}`;
    if (ctx.measureText(trial).width > maxWidth && line !== '') {
      lines.push(line);
      line = word;
      if (lines.length === maxLines) return lines;
    } else {
      line = trial;
    }
  }
  if (line !== '' && lines.length < maxLines) lines.push(line);
  return lines;
}

function formatClock(seconds) {
  const s = Math.max(0, Math.ceil(seconds));
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
}

/**
 * Where everything clickable sits for the state's current screen. Tiles and tray letters
 * carry their index; buttons carry a name. The input code walks this list front to back.
 */
export function computeLayout(state) {
  const layout = { tiles: [], tray: [], buttons: [] };
  if (state.screen === SCREEN_TITLE) {
    layout.buttons.push({ name: 'start', x: 0, y: 0, w: VIEW_W, h: VIEW_H });
    return layout;
  }
  if (state.screen === SCREEN_OVER) {
    layout.buttons.push({ name: 'again', x: 0, y: 0, w: VIEW_W, h: VIEW_H });
    return layout;
  }
  state.market.tiles.forEach((tile, i) => {
    const col = i % 4;
    const row = Math.floor(i / 4);
    layout.tiles.push({ index: i, x: 40 + col * 160, y: 172 + row * 108, w: 148, h: 96 });
  });
  state.tray.forEach((item, i) => {
    layout.tray.push({ index: i, x: 712 + i * 64, y: 150, w: 58, h: 74 });
  });
  layout.buttons.push({ name: 'sell', x: 712, y: 300, w: 248, h: 58 });
  layout.buttons.push({ name: 'refresh', x: 976, y: 300, w: 248, h: 58 });
  return layout;
}

function drawMasthead(ctx, state) {
  text(ctx, 'THE LETTER MARKET', 40, 48, `bold 26px ${SERIF}`);
  text(ctx, 'est. today · the daily ledger of letters', 40, 72, `13px ${MONO}`, FAINT);
  // The purse and the goal, set like a bank balance.
  text(ctx, `PURSE ${state.purse}¢`, 1240, 44, `bold 30px ${MONO}`, INK, 'right');
  text(ctx, `goal ${state.goal}¢ by the bell`, 1240, 70, `14px ${MONO}`, FAINT, 'right');
  // The clock: a bar that drains, and the time left in figures.
  const frac = Math.max(0, state.timeLeft / state.duration);
  rect(ctx, 470, 26, 340, 16, PANEL_SHADE);
  ctx.strokeStyle = INK;
  ctx.lineWidth = 1.5;
  ctx.strokeRect(470, 26, 340, 16);
  rect(ctx, 472, 28, 336 * frac, 12, state.timeLeft <= 15 ? RED : TEAL);
  text(ctx, formatClock(state.timeLeft), 640, 66, `bold 18px ${MONO}`, state.timeLeft <= 15 ? RED : INK, 'center');
  rule(ctx, 40, 84, 1200);
}

function drawTile(ctx, tile, box, state) {
  const gone = tile.stock === 0;
  const afford = state.purse >= tile.price;
  ctx.globalAlpha = gone ? 0.35 : 1;
  panel(ctx, box.x, box.y, box.w, box.h, TILE_FACE);
  text(ctx, tile.letter, box.x + box.w / 2, box.y + 58, `bold 44px ${SERIF}`, INK, 'center');
  text(ctx, `${tile.price}¢`, box.x + 10, box.y + box.h - 10, `bold 17px ${MONO}`, afford ? INK : RED);
  // Stock, as pips in the corner: one dot per tile left.
  for (let i = 0; i < tile.stock; i += 1) {
    ctx.beginPath();
    ctx.arc(box.x + box.w - 14 - i * 13, box.y + 16, 4.5, 0, Math.PI * 2);
    ctx.fillStyle = TEAL;
    ctx.fill();
  }
  if (tile.sale) {
    rect(ctx, box.x, box.y, 52, 20, RED);
    text(ctx, 'SALE', box.x + 26, box.y + 15, `bold 12px ${MONO}`, '#fff', 'center');
  }
  if (state.market.demand === tile.letter) {
    text(ctx, '▲ pays ×2', box.x + box.w - 8, box.y + box.h - 10, `bold 13px ${MONO}`, GOLD, 'right');
  }
  if (gone) text(ctx, 'gone', box.x + box.w / 2, box.y + 82, `italic 14px ${SERIF}`, FAINT, 'center');
  ctx.globalAlpha = 1;
}

function drawPlay(ctx, state, layout, now) {
  drawMasthead(ctx, state);
  // The WANTED poster: the contract and its bonus.
  panel(ctx, 40, 96, 628, 62, PANEL_SHADE);
  text(ctx, 'WANTED', 58, 134, `bold 24px ${SERIF}`, RED);
  text(ctx, contractText(state.market.contract), 178, 134, `19px ${SERIF}`);
  text(ctx, `bonus +${state.market.contract.bonus}¢`, 652, 134, `bold 17px ${MONO}`, RED, 'right');
  for (const box of layout.tiles) drawTile(ctx, state.market.tiles[box.index], box, state);
  text(ctx, 'Prices wobble at every new market. A SALE tile is half price. The ▲ letter pays double in a sold word.',
    40, 520, `14px ${SERIF}`, FAINT);
  text(ctx, `${state.market.demand} is in demand today`, 40, 544, `bold 14px ${MONO}`, GOLD);

  // The player's side: the word being built, what it fetches, and the buttons.
  panel(ctx, 692, 96, 548, 388);
  text(ctx, 'YOUR WORD', 712, 128, `bold 17px ${MONO}`, FAINT);
  const shake = state.shakeUntil && now < state.shakeUntil ? Math.sin(now / 18) * 5 : 0;
  if (state.tray.length === 0) {
    text(ctx, '— buy letters to build a word —', 712 + shake, 196, `italic 18px ${SERIF}`, FAINT);
  }
  for (const box of layout.tray) {
    const item = state.tray[box.index];
    panel(ctx, box.x + shake, box.y, box.w, box.h, TILE_FACE);
    text(ctx, item.letter, box.x + shake + box.w / 2, box.y + 50, `bold 34px ${SERIF}`, INK, 'center');
    text(ctx, `${item.price}¢`, box.x + shake + box.w / 2, box.y + 68, `12px ${MONO}`, FAINT, 'center');
  }
  const quote = priceWord(state.tray, state.market);
  if (state.tray.length > 0) {
    text(ctx, `“${quote.word}” fetches ${quote.total}¢ if the house knows it`, 712, 262, `16px ${SERIF}`);
    const parts = [`letters ${quote.letters}¢`];
    if (quote.demandExtra) parts.push(`demand +${quote.demandExtra}¢`);
    if (quote.lengthBonus) parts.push(`length +${quote.lengthBonus}¢`);
    if (quote.contractBonus) parts.push(`contract +${quote.contractBonus}¢`);
    text(ctx, parts.join(' · '), 712, 286, `13px ${MONO}`, FAINT);
  }
  // SELL and NEW MARKET buttons.
  const sell = layout.buttons.find((b) => b.name === 'sell');
  panel(ctx, sell.x, sell.y, sell.w, sell.h, TEAL);
  text(ctx, 'SELL WORD ⏎', sell.x + sell.w / 2, sell.y + 37, `bold 19px ${MONO}`, '#fff', 'center');
  const refresh = layout.buttons.find((b) => b.name === 'refresh');
  panel(ctx, refresh.x, refresh.y, refresh.w, refresh.h, PANEL);
  text(ctx, 'NEW MARKET · 2¢', refresh.x + refresh.w / 2, refresh.y + 37, `bold 16px ${MONO}`, INK, 'center');
  // The feedback line: the house's last word on what you did. A sale's full breakdown
  // runs long, so it wraps to a second line rather than running off the panel.
  if (state.feedback) {
    const color = state.feedback.kind === 'good' ? TEAL : state.feedback.kind === 'bad' ? RED : INK;
    ctx.font = `bold 17px ${SERIF}`;
    wrapLines(ctx, state.feedback.text, 508, 2).forEach((line, i) => {
      text(ctx, line, 712, 400 + i * 24, `bold 17px ${SERIF}`, color);
    });
  }
  text(ctx, 'Click a letter in your word to return it (1¢ restocking fee).', 712, 452, `13px ${SERIF}`, FAINT);
  text(ctx, 'Type letters to buy · BACKSPACE returns · ENTER sells', 712, 474, `13px ${MONO}`, FAINT);

  // The ledger: what has been sold so far, in the bookkeeper's hand.
  panel(ctx, 692, 500, 548, 196, PANEL);
  text(ctx, 'LEDGER — WORDS SOLD', 712, 532, `bold 15px ${MONO}`, FAINT);
  const sales = state.sales.slice(-5);
  sales.forEach((sale, i) => {
    const y = 562 + i * 26;
    text(ctx, sale.word, 712, y, `16px ${MONO}`);
    text(ctx, `+${sale.total}¢`, 1224, y, `16px ${MONO}`, TEAL, 'right');
  });
  if (sales.length === 0) text(ctx, 'nothing sold yet — the book is open', 712, 562, `italic 15px ${SERIF}`, FAINT);
  text(ctx, `words sold: ${state.sales.length}`, 40, 690, `15px ${MONO}`, FAINT);
  if (state.best) text(ctx, `best sale: ${state.best.word} for ${state.best.total}¢`, 40, 716, `15px ${MONO}`, FAINT);
  rule(ctx, 40, 748, 1200, FAINT, 1);
  text(ctx, 'Every word must be in the house dictionary (common English words, 3–8 letters). Unsold letters are worth nothing at the bell.',
    640, 776, `14px ${SERIF}`, FAINT, 'center');
}

function drawTitle(ctx, state) {
  text(ctx, 'EST. TODAY · THE DAILY LEDGER OF LETTERS', 640, 92, `15px ${MONO}`, FAINT, 'center');
  text(ctx, 'The Letter Market', 640, 168, `bold 72px ${SERIF}`, INK, 'center');
  rule(ctx, 340, 192, 600, INK, 3);
  rule(ctx, 340, 200, 600, INK, 1);
  text(ctx, 'Buy letters low. Sell words high. Beat the closing bell.', 640, 240, `italic 22px ${SERIF}`, INK, 'center');
  panel(ctx, 200, 272, 880, 356);
  text(ctx, 'HOW TO PLAY', 640, 312, `bold 20px ${MONO}`, RED, 'center');
  const lines = [
    'You open with 50¢ and 90 seconds on the clock.',
    'The market shows 12 letter tiles, each with a price. Click a tile — or type its letter — to buy it.',
    'One tile is on SALE at half price. One letter is IN DEMAND (▲): it pays double inside a sold word.',
    'Build a word of 3 to 8 letters, then press ENTER or SELL. The house buys words it knows:',
    'common English words from its dictionary. Made-up words are refused, and your letters stay yours.',
    'A sale pays the letters’ prices (demand letters double), plus a length bonus, plus the',
    'WANTED contract bonus when your word fits the poster. Then a fresh market opens.',
    'Returning a letter costs a 1¢ restocking fee. A fresh market right now costs 2¢.',
    'When the bell rings, finish with 150¢ or more in your purse and you have beaten the market.',
  ];
  lines.forEach((line, i) => text(ctx, line, 640, 352 + i * 29, `17px ${SERIF}`, INK, 'center'));
  text(ctx, 'PRESS ENTER — OR CLICK — TO OPEN THE MARKET', 640, 692, `bold 20px ${MONO}`, TEAL, 'center');
  text(ctx, 'Mouse and keyboard both work. No network, no account, no hurry but the clock.', 640, 728, `14px ${SERIF}`, FAINT, 'center');
}

function drawOver(ctx, state) {
  const won = state.purse >= state.goal;
  text(ctx, 'THE BELL RINGS — TRADING IS OVER', 640, 130, `16px ${MONO}`, FAINT, 'center');
  text(ctx, won ? 'You beat the market.' : 'The market has closed.', 640, 208, `bold 58px ${SERIF}`, won ? TEAL : INK, 'center');
  rule(ctx, 440, 236, 400, INK, 2);
  panel(ctx, 340, 268, 600, 252);
  const rows = [
    ['Final purse', `${state.purse}¢`],
    ['The goal', `${state.goal}¢`],
    ['Words sold', `${state.sales.length}`],
    ['Best sale', state.best ? `${state.best.word} · ${state.best.total}¢` : '—'],
    ['Shortfall', won ? 'none — you cleared it' : `${state.goal - state.purse}¢ short`],
  ];
  rows.forEach((row, i) => {
    const y = 316 + i * 42;
    text(ctx, row[0], 380, y, `18px ${SERIF}`, FAINT);
    text(ctx, row[1], 900, y, `bold 19px ${MONO}`, INK, 'right');
  });
  const grade = state.purse >= 220 ? 'A legend of the exchange floor.'
    : state.purse >= state.goal ? 'A tidy profit. The floor applauds, politely.'
    : state.purse >= 110 ? 'So close — one more long word would have done it.'
    : state.purse >= 70 ? 'The market thanks you for the letters.'
    : 'The market keeps your letters and your dignity is negotiable.';
  text(ctx, grade, 640, 580, `italic 20px ${SERIF}`, INK, 'center');
  text(ctx, 'PRESS ENTER — OR CLICK — TO TRADE AGAIN', 640, 648, `bold 19px ${MONO}`, TEAL, 'center');
}

/** Paint the whole state. `now` is a millisecond clock for the tray shake. */
export function draw(ctx, state, now) {
  rect(ctx, 0, 0, VIEW_W, VIEW_H, PAPER);
  const layout = computeLayout(state);
  if (state.screen === SCREEN_TITLE) drawTitle(ctx, state);
  else if (state.screen === SCREEN_OVER) drawOver(ctx, state);
  else drawPlay(ctx, state, layout, now);
  return layout;
}
