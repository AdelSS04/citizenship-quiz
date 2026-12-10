import { EXAM_SIZE } from '../lib/pool';
import { seededRandom, shuffle } from '../lib/random';
import { getQuestion, QUESTIONS } from './questions';
import type { ThemeId } from './types';

/**
 * Numbered mock exams (/examen/1 …): the question bank shuffled once with a fixed seed, then cut into series of
 * EXAM_SIZE, so each exam is the same for every visitor. Adding questions reshuffles the series; that is fine because
 * progress is stored against question ids, never against an exam number.
 */
const ORDER = shuffle(
  QUESTIONS.map((q) => q.id),
  seededRandom(1867),
);

export const EXAM_COUNT = Math.floor(ORDER.length / EXAM_SIZE);

export function isExamNumber(n: number): boolean {
  return Number.isInteger(n) && n >= 1 && n <= EXAM_COUNT;
}

/** Question ids of exam `n` (1-based). */
export function examQuestionIds(n: number): number[] {
  if (!isExamNumber(n)) throw new Error(`No exam ${n}`);
  return ORDER.slice((n - 1) * EXAM_SIZE, n * EXAM_SIZE);
}

/** How many questions of each theme exam `n` has. */
export function examThemeCounts(n: number): Partial<Record<ThemeId, number>> {
  const counts: Partial<Record<ThemeId, number>> = {};
  for (const id of examQuestionIds(n)) {
    const theme = getQuestion(id)!.theme;
    counts[theme] = (counts[theme] ?? 0) + 1;
  }
  return counts;
}
