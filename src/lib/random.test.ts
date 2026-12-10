import { describe, expect, it } from 'vitest';
import { seededRandom, shuffle } from './random';

describe('seededRandom', () => {
  it('repeats the same sequence for the same seed', () => {
    expect(shuffle([0, 1, 2, 3], seededRandom(1))).toEqual(shuffle([0, 1, 2, 3], seededRandom(1)));
    const r = seededRandom(42);
    for (let i = 0; i < 100; i++) {
      const x = r();
      expect(x).toBeGreaterThanOrEqual(0);
      expect(x).toBeLessThan(1);
    }
  });
});
