import { normalize, slugify } from '../lib/text';
import { PROVINCES } from './provinces';
import { QUESTIONS } from './questions';
import type { Province } from './types';

export const provinceSlug = (p: Province) => slugify(p.name);

export function getProvinceBySlug(slug: string): Province | undefined {
  return PROVINCES.find((p) => provinceSlug(p) === slug);
}

/** Questions whose text, answer or explanation names the province or its capital. */
export function provinceQuestionIds(p: Province): number[] {
  const names = [p.name, p.capital].map(normalize);
  return QUESTIONS.filter((q) => {
    const text = normalize(`${q.question} ${q.options[q.answer]} ${q.explanation}`);
    return names.some((n) => text.includes(n));
  }).map((q) => q.id);
}
