/**
 * Mulberry32 PRNG
 * Fast, deterministic 32-bit pseudo-random number generator.
 * Produces consistent mathematical drawings given the same seed.
 */
export function createPRNG(seed: number) {
  let s = Math.floor(seed) || 123456789
  return function next(): number {
    s |= 0
    s = (s + 0x6d2b79f5) | 0
    let t = Math.imul(s ^ (s >>> 15), 1 | s)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

/**
 * Hash string to integer seed
 */
export function hashStringToSeed(str: string): number {
  let hash = 0
  for (let i = 0; i < str.length; i++) {
    const char = str.charCodeAt(i)
    hash = (hash << 5) - hash + char
    hash |= 0
  }
  return Math.abs(hash)
}
