import { describe, expect, it } from 'vitest';
import { createSession, score, sessionReducer } from './quizSession';

const answerOf = () => 0;

describe('sessionReducer', () => {
  it('keeps the first answer in practice', () => {
    let s = createSession('practice', 'all', [1, 2]);
    s = sessionReducer(s, { type: 'pick', option: 2 });
    s = sessionReducer(s, { type: 'pick', option: 0 });
    expect(s.picks).toEqual([2, null]);
  });

  it('lets an exam answer change until the end', () => {
    let s = createSession('exam', 'exam', [1, 2], 0, 30);
    expect(s.deadline).toBe(30 * 60_000);
    s = sessionReducer(s, { type: 'pick', option: 2 });
    s = sessionReducer(s, { type: 'pick', option: 0 });
    s = sessionReducer(s, { type: 'finish' });
    s = sessionReducer(s, { type: 'pick', option: 3 });
    expect(s.picks).toEqual([0, null]);
    expect(score(s, answerOf)).toEqual({ correct: 1, answered: 1 });
  });

  it('stays within bounds', () => {
    const s = createSession('practice', 'all', [1, 2]);
    expect(sessionReducer(s, { type: 'go', pos: 5 }).pos).toBe(0);
    expect(sessionReducer(s, { type: 'go', pos: 1 }).pos).toBe(1);
  });

  it('shuffles each question’s options', () => {
    const s = createSession('practice', 'all', [1, 2, 3]);
    for (const order of s.orders) expect([...order].sort()).toEqual([0, 1, 2, 3]);
  });
});
