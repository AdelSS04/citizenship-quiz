import { describe, expect, it } from 'vitest';
import type { Question } from '../data/types';
import { buildPool } from './pool';
import { emptyProgress, recordAnswer, toggleStar } from './progress';

const q = (id: number, theme: Question['theme']): Question => ({
  id,
  theme,
  question: `Q${id}`,
  options: ['a', 'b', 'c', 'd'],
  answer: 0,
  explanation: '',
});
const QS = [q(1, 'droits'), q(2, 'droits'), q(3, 'histoire'), q(4, 'histoire')];

// 1 right, 2 wrong, 3 starred and never answered, 4 new.
let progress = recordAnswer(emptyProgress(), 1, true);
progress = recordAnswer(progress, 2, false);
progress = toggleStar(progress, 3);

const pool = (mode: Parameters<typeof buildPool>[2]['mode'], extra: Partial<Parameters<typeof buildPool>[2]> = {}) =>
  buildPool(QS, progress, { mode, theme: null, answered: 'any', ...extra });

describe('buildPool', () => {
  it('filters by mode', () => {
    expect(pool('all')).toEqual([1, 2, 3, 4]);
    expect(pool('new')).toEqual([3, 4]);
    expect(pool('wrong')).toEqual([2]);
    expect(pool('star')).toEqual([3]);
  });

  it('filters by theme', () => {
    expect(pool('all', { theme: 'histoire' })).toEqual([3, 4]);
  });

  it('filters by answered state', () => {
    expect(pool('all', { answered: 'answered' })).toEqual([1, 2]);
    expect(pool('all', { answered: 'right' })).toEqual([1]);
    expect(pool('all', { answered: 'wrong' })).toEqual([2]);
    expect(pool('all', { answered: 'new' })).toEqual([3, 4]);
  });
});
