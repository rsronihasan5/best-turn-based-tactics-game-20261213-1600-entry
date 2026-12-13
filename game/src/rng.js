// Seeded random generator: same seed, same battle, every run.
export function makeRng(seed) {
  let s = (seed >>> 0) || 0x9e3779b9;
  return {
    next() { s ^= s << 13; s ^= s >>> 17; s ^= s << 5; s >>>= 0; return s / 4294967296; },
    int(n) { return Math.floor(this.next() * n); },
    range(lo, hi) { return lo + this.int(hi - lo + 1); },
    chance(pct) { return this.next() * 100 < pct; },
    pick(list) { return list[this.int(list.length)]; },
    state() { return s; },
  };
}
export function hashString(text) {
  let h = 2166136261;
  for (let i = 0; i < text.length; i++) { h ^= text.charCodeAt(i); h = Math.imul(h, 16777619); }
  return h >>> 0;
}
export function battleSeed(mapIndex, turn) { return hashString('bannerfall-' + mapIndex + '-' + turn); }
