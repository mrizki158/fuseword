// A small seeded random source (mulberry32) so a ?seed=N game always deals the same
// rounds: the same seed gives the same screenshots, and the same playthrough.

export function createRandom(seed) {
  let state = seed >>> 0;
  return {
    next() {
      state = (state + 0x6d2b79f5) | 0;
      let t = Math.imul(state ^ (state >>> 15), 1 | state);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    },
    /** An integer in [0, n). */
    int(n) {
      return Math.floor(this.next() * n);
    },
    /** A shuffled copy of `items` (Fisher-Yates, driven by this source). */
    shuffle(items) {
      const out = items.slice();
      for (let i = out.length - 1; i > 0; i -= 1) {
        const j = this.int(i + 1);
        [out[i], out[j]] = [out[j], out[i]];
      }
      return out;
    },
    /** One item picked at random from `items`. */
    pick(items) {
      return items[this.int(items.length)];
    },
  };
}
