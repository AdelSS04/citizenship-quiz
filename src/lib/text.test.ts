import { describe, expect, it } from 'vitest';
import { expandRefs, matches, parseRefs, parseStrong } from './text';

describe('text helpers', () => {
  it('searches without accents or case', () => {
    expect(matches('Québec fondée', 'quebec')).toBe(true);
    expect(matches('Québec', '  ')).toBe(true);
    expect(matches('Ottawa', 'vimy')).toBe(false);
  });

  it('splits bold markers', () => {
    expect(parseStrong('Capitale : **Ottawa**.')).toEqual([
      { text: 'Capitale : ', strong: false },
      { text: 'Ottawa', strong: true },
      { text: '.', strong: false },
    ]);
  });

  it('parses and expands refs', () => {
    expect(parseRefs('12, 15–17')).toEqual([
      { label: '12', id: 12 },
      { label: '15–17', id: 15 },
    ]);
    expect(expandRefs('12, 15–17')).toEqual([12, 15, 16, 17]);
  });
});
