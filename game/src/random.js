// random.js — a tiny seeded random number generator (mulberry32). The live game seeds it
// from the clock; the screenshot scenes seed it with a fixed number so a scene is the same
// every time it is staged.

/** A generator that returns numbers in [0, 1); the same seed always gives the same run. */
export function createRandom(seed) {
  let a = seed >>> 0;
  return function next() {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** A random whole number from 0 up to (but not including) `limit`. */
export function randomInt(rng, limit) {
  return Math.floor(rng() * limit);
}

/** One item of `items`, chosen by `rng`. */
export function pick(rng, items) {
  return items[randomInt(rng, items.length)];
}

/** True with probability `p` (0 to 1), decided by `rng`. */
export function chance(rng, p) {
  return rng() < p;
}
