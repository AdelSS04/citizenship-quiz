import { shuffle } from '../lib/random';
import type { QuizMode } from '../lib/progress';

export type SessionKind = 'practice' | 'exam' | 'single';

export interface QuizSession {
  kind: SessionKind;
  mode: QuizMode;
  ids: number[];
  /** Display order of the four options, per question. */
  orders: number[][];
  /** Option index chosen for each question (original index, not display position). */
  picks: (number | null)[];
  pos: number;
  finished: boolean;
  startedAt: number;
  /** Exam only: when time runs out (ms). */
  deadline?: number;
}

export type SessionAction =
  | { type: 'pick'; option: number }
  | { type: 'go'; pos: number }
  | { type: 'finish' };

export function createSession(kind: SessionKind, mode: QuizMode, ids: number[], now = Date.now(), examMinutes = 30): QuizSession {
  return {
    kind,
    mode,
    ids,
    orders: ids.map(() => shuffle([0, 1, 2, 3])),
    picks: ids.map(() => null),
    pos: 0,
    finished: false,
    startedAt: now,
    ...(kind === 'exam' ? { deadline: now + examMinutes * 60_000 } : {}),
  };
}

export function sessionReducer(state: QuizSession, action: SessionAction): QuizSession {
  switch (action.type) {
    case 'pick': {
      if (state.finished) return state;
      // In practice the first answer is final; in an exam it can change until the end.
      if (state.kind !== 'exam' && state.picks[state.pos] !== null) return state;
      const picks = state.picks.slice();
      picks[state.pos] = action.option;
      return { ...state, picks };
    }
    case 'go':
      if (action.pos < 0 || action.pos >= state.ids.length) return state;
      return { ...state, pos: action.pos };
    case 'finish':
      return { ...state, finished: true };
  }
}

/** Right answers and answered count, given each question's correct option. */
export function score(state: QuizSession, answerOf: (id: number) => number): { correct: number; answered: number } {
  let correct = 0, answered = 0;
  state.ids.forEach((id, k) => {
    const pick = state.picks[k];
    if (pick === null) return;
    answered++;
    if (pick === answerOf(id)) correct++;
  });
  return { correct, answered };
}
