// input.js — turns raw browser events into game actions. Keyboard: a letter key buys that
// letter, Backspace returns the last letter bought, Enter confirms (open the market, sell
// the word, or trade again). Mouse: a press is reported in canvas coordinates, and the
// game decides what was hit from the renderer's layout.

import { VIEW_H, VIEW_W } from './render.js';

/**
 * Wire the canvas and keyboard to `handlers`:
 *   press(x, y) — a click or tap, in the canvas's own 1280×800 coordinates
 *   letter(ch)  — a letter key, upper case
 *   backspace() — the Backspace key
 *   enter()     — the Enter key
 */
export function createInput(canvas, handlers) {
  canvas.addEventListener('pointerdown', (event) => {
    const box = canvas.getBoundingClientRect();
    const x = ((event.clientX - box.left) / box.width) * VIEW_W;
    const y = ((event.clientY - box.top) / box.height) * VIEW_H;
    handlers.press(x, y);
  });
  window.addEventListener('keydown', (event) => {
    if (event.key === 'Enter') {
      // A held Enter key must not sell, restart and sell again in one press.
      if (!event.repeat) handlers.enter();
      event.preventDefault();
    } else if (event.key === 'Backspace') {
      event.preventDefault();
      handlers.backspace();
    } else if (/^[a-zA-Z]$/.test(event.key) && !event.metaKey && !event.ctrlKey && !event.altKey) {
      handlers.letter(event.key.toUpperCase());
    }
  });
}
