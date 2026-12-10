import type { Question, QuestionData, ThemeId } from '../types';
import droits from './droits.json';
import autochtones from './autochtones.json';
import histoire from './histoire.json';
import gouvernement from './gouvernement.json';
import symboles from './symboles.json';
import regions from './regions.json';

/**
 * Questions live in one JSON file per theme. To add a question, append it to the right file with the next free id
 * (ids are never reused or renumbered: saved progress is stored against them). `npm test` checks the data.
 */
const SOURCES: Record<ThemeId, QuestionData[]> = {
  droits: droits as QuestionData[],
  autochtones: autochtones as QuestionData[],
  histoire: histoire as QuestionData[],
  gouvernement: gouvernement as QuestionData[],
  symboles: symboles as QuestionData[],
  regions: regions as QuestionData[],
};

/** Every question, sorted by id. */
export const QUESTIONS: readonly Question[] = (Object.entries(SOURCES) as [ThemeId, QuestionData[]][])
  .flatMap(([theme, list]) => list.map((q) => ({ ...q, theme })))
  .sort((a, b) => a.id - b.id);

const BY_ID = new Map(QUESTIONS.map((q) => [q.id, q]));

export function getQuestion(id: number): Question | undefined {
  return BY_ID.get(id);
}

export function countByTheme(theme: ThemeId): number {
  return SOURCES[theme].length;
}
