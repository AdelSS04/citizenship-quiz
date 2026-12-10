import { describe, expect, it } from 'vitest';
import { EXAM_SIZE } from '../lib/pool';
import { EXAM_COUNT, examQuestionIds, examThemeCounts, isExamNumber } from './exams';
import { GLOSSARY } from './glossary';
import { LESSONS } from './lessons';
import { getProvinceBySlug, provinceQuestionIds, provinceSlug } from './provinceIndex';
import { PROVINCES } from './provinces';
import { QUESTIONS } from './questions';
import { REVISION_SECTIONS } from './revision';
import { THEMES } from './themes';
import { breadcrumbOf, ROUTES } from '../seo/site';

describe('mock exams', () => {
  it('are full, distinct series of existing questions', () => {
    expect(EXAM_COUNT).toBe(Math.floor(QUESTIONS.length / EXAM_SIZE));
    const all = Array.from({ length: EXAM_COUNT }, (_, k) => examQuestionIds(k + 1));
    for (const ids of all) expect(ids).toHaveLength(EXAM_SIZE);
    const flat = all.flat();
    expect(new Set(flat).size).toBe(flat.length);
    expect(flat.every((id) => id >= 1 && id <= QUESTIONS.length)).toBe(true);
  });

  it('are the same on every call', () => {
    expect(examQuestionIds(3)).toEqual(examQuestionIds(3));
  });

  it('count their themes', () => {
    expect(Object.values(examThemeCounts(1)).reduce((a, b) => a + b, 0)).toBe(EXAM_SIZE);
  });

  it('reject numbers out of range', () => {
    expect(isExamNumber(0)).toBe(false);
    expect(isExamNumber(EXAM_COUNT + 1)).toBe(false);
    expect(isExamNumber(1.5)).toBe(false);
  });
});

describe('lessons', () => {
  it('cover every theme and link to existing study-sheet sections', () => {
    expect(LESSONS.map((l) => l.theme).sort()).toEqual(THEMES.map((t) => t.id).sort());
    const sections = new Set(REVISION_SECTIONS.map((s) => s.id));
    for (const l of LESSONS) for (const s of l.sheet) expect(sections.has(s.id), s.id).toBe(true);
  });
});

describe('provinces', () => {
  it('have unique slugs that resolve back', () => {
    const slugs = PROVINCES.map(provinceSlug);
    expect(new Set(slugs).size).toBe(PROVINCES.length);
    for (const p of PROVINCES) expect(getProvinceBySlug(provinceSlug(p))).toBe(p);
    expect(provinceSlug(PROVINCES[1])).toBe('ile-du-prince-edouard');
  });

  it('each have questions', () => {
    for (const p of PROVINCES) expect(provinceQuestionIds(p).length, p.name).toBeGreaterThan(0);
  });
});

describe('glossary', () => {
  it('has unique terms that link to real pages', () => {
    expect(new Set(GLOSSARY.map((t) => t.term)).size).toBe(GLOSSARY.length);
    const paths = new Set(ROUTES.map((r) => r.path));
    for (const t of GLOSSARY) if (t.link) expect(paths.has(t.link), t.link).toBe(true);
  });
});

describe('breadcrumbs', () => {
  it('start at the home page and end at the page', () => {
    const exam = ROUTES.find((r) => r.path === '/examen/2')!;
    expect(breadcrumbOf(exam).map((r) => r.path)).toEqual(['/', '/examens', '/examen/2']);
    expect(breadcrumbOf(ROUTES[0]).map((r) => r.path)).toEqual(['/']);
  });

  it('only name existing parents', () => {
    const paths = new Set(ROUTES.map((r) => r.path));
    for (const r of ROUTES) if (r.parent) expect(paths.has(r.parent), r.path).toBe(true);
  });
});
