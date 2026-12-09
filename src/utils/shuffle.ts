/**
 * Returns a uniform random float in [0, 1).
 * Uses Web Crypto when available for stronger shuffling.
 */
export function defaultRandom(): number {
  if (typeof globalThis.crypto?.getRandomValues === 'function') {
    const buffer = new Uint32Array(1);
    globalThis.crypto.getRandomValues(buffer);
    return buffer[0] / 0x100000000;
  }
  return Math.random();
}

/**
 * Shuffles a copy of the array using Fisher-Yates without mutating the input
 * and without adding or dropping any elements.
 */
export function fisherYatesShuffle<T>(
  items: readonly T[],
  randomFn: () => number = defaultRandom,
): T[] {
  const result = [...items];
  for (let i = result.length - 1; i > 0; i -= 1) {
    const raw = randomFn();
    const bounded = Math.min(0.9999999999999999, Math.max(0, raw));
    const j = Math.floor(bounded * (i + 1));
    const temp = result[i];
    result[i] = result[j];
    result[j] = temp;
  }
  return result;
}
