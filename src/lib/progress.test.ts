import { beforeEach, describe, expect, it } from 'vitest';
import {
  emptyProgress,
  LEGACY_KEY,
  loadProgress,
  migrateLegacy,
  recordAnswer,
  STORAGE_KEY,
  toggleStar,
  totals,
  upsertSession,
} from './progress';

describe('migrateLegacy', () => {
  it('moves stats from 0-based index to question id', () => {
    const p = migrateLegacy({ '0': { c: 2, w: 1, l: 1, s: 1, t: 5 }, '41': { c: 0, w: 3, l: 0 } }, []);
    expect(p.questions[1]).toEqual({ correct: 2, wrong: 1, last: 'right', starred: true, updatedAt: 5 });
    expect(p.questions[42]).toMatchObject({ correct: 0, wrong: 3, last: 'wrong', starred: false });
    expect(p.questions[0]).toBeUndefined();
  });

  it('keeps a starred question that was never answered', () => {
    expect(migrateLegacy({ '9': { s: 1, l: null } }, []).questions[10]).toMatchObject({ last: null, starred: true });
  });

  it('converts the session history', () => {
    const p = migrateLegacy({}, [{ d: 100, e: 200, m: 'exam', g: 16, n: 20 }, { d: 300, m: 'weird', th: 'Histoire', g: 1, n: 2 }]);
    expect(p.sessions).toEqual([
      { startedAt: 100, endedAt: 200, mode: 'exam', correct: 16, answered: 20 },
      { startedAt: 300, endedAt: 300, mode: 'all', theme: 'Histoire', correct: 1, answered: 2 },
    ]);
  });
});

describe('loadProgress', () => {
  beforeEach(() => localStorage.clear());

  it('starts empty', () => {
    expect(loadProgress()).toEqual(emptyProgress());
  });

  it('migrates v1 once and saves v2', () => {
    localStorage.setItem(LEGACY_KEY, JSON.stringify({ '4': { c: 1, w: 0, l: 1 } }));
    localStorage.setItem(`${LEGACY_KEY}-h`, JSON.stringify([{ d: 1, g: 1, n: 1, m: 'all' }]));
    const p = loadProgress();
    expect(p.questions[5]?.last).toBe('right');
    expect(p.sessions).toHaveLength(1);
    expect(JSON.parse(localStorage.getItem(STORAGE_KEY)!)).toEqual(p);
  });

  it('prefers v2 over v1', () => {
    localStorage.setItem(LEGACY_KEY, JSON.stringify({ '0': { c: 1, l: 1 } }));
    localStorage.setItem(STORAGE_KEY, JSON.stringify(emptyProgress()));
    expect(loadProgress().questions).toEqual({});
  });

  it('survives corrupt storage', () => {
    localStorage.setItem(STORAGE_KEY, '{nope');
    expect(loadProgress()).toEqual(emptyProgress());
  });
});

describe('updates', () => {
  it('records answers and stars', () => {
    let p = recordAnswer(emptyProgress(), 3, false, 1);
    p = recordAnswer(p, 3, true, 2);
    p = toggleStar(p, 3, 3);
    expect(p.questions[3]).toEqual({ correct: 1, wrong: 1, last: 'right', starred: true, updatedAt: 3 });
  });

  it('upserts sessions by start time', () => {
    let p = upsertSession(emptyProgress(), { startedAt: 1, endedAt: 1, mode: 'all', correct: 1, answered: 1 });
    p = upsertSession(p, { startedAt: 1, endedAt: 2, mode: 'all', correct: 1, answered: 2 });
    expect(p.sessions).toEqual([{ startedAt: 1, endedAt: 2, mode: 'all', correct: 1, answered: 2 }]);
  });

  it('computes totals', () => {
    let p = recordAnswer(emptyProgress(), 1, true);
    p = recordAnswer(p, 2, false);
    p = recordAnswer(p, 2, true);
    p = recordAnswer(p, 3, false);
    expect(totals(p, [1, 2, 3, 4])).toMatchObject({ answered: 3, mastered: 2, toReview: 1, accuracy: 0.5 });
  });
});
