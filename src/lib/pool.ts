import type { Question, ThemeId } from '../data/types';
import { isStarred, statusOf, type Progress, type QuizMode } from './progress';

/** "Afficher" filter next to the theme filter. */
export type AnsweredFilter = 'any' | 'answered' | 'right' | 'wrong' | 'new';

export interface PoolOptions {
  mode: Exclude<QuizMode, 'exam'>;
  theme: ThemeId | null;
  answered: AnsweredFilter;
}

/** Ids of the questions a practice session should cover, in id order. */
export function buildPool(questions: readonly Question[], progress: Progress, { mode, theme, answered }: PoolOptions): number[] {
  return questions
    .filter((q) => {
      if (theme && q.theme !== theme) return false;
      const status = statusOf(progress, q.id);
      if (answered === 'answered' && status === 'new') return false;
      if (answered !== 'any' && answered !== 'answered' && status !== answered) return false;
      if (mode === 'new') return status === 'new';
      if (mode === 'wrong') return status === 'wrong';
      if (mode === 'star') return isStarred(progress, q.id);
      return true;
    })
    .map((q) => q.id);
}

export const EXAM_SIZE = 20;
export const EXAM_PASS = 15;
export const EXAM_MINUTES = 30;
