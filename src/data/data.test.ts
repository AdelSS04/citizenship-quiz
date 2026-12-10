import { describe, expect, it } from 'vitest';
import { KEY_DATES } from './dates';
import { ERAS } from './eras';
import { PEOPLE } from './people';
import { PROVINCES } from './provinces';
import { QUESTIONS } from './questions';
import { REVISION_SECTIONS } from './revision';
import { THEMES } from './themes';
import { expandRefs } from '../lib/text';
import type { RevisionBlock } from './types';

describe('questions', () => {
  it('have ids 1..N with no gap or duplicate', () => {
    expect(QUESTIONS.map((q) => q.id)).toEqual(QUESTIONS.map((_, i) => i + 1));
  });

  it.each(QUESTIONS.map((q) => [q.id, q] as const))('nº %i is well formed', (_, q) => {
    expect(q.question.trim()).not.toBe('');
    expect(q.options).toHaveLength(4);
    expect(new Set(q.options.map((o) => o.trim().toLowerCase())).size).toBe(4);
    expect(q.answer).toBeGreaterThanOrEqual(0);
    expect(q.answer).toBeLessThan(4);
    expect(q.explanation.trim()).not.toBe('');
  });

  it('cover every theme', () => {
    for (const t of THEMES) expect(QUESTIONS.some((q) => q.theme === t.id)).toBe(true);
  });
});

describe('question references in the guides', () => {
  const refsOfBlock = (b: RevisionBlock): string[] => {
    if (b.kind === 'facts') return b.items.map((f) => f.refs ?? '');
    if (b.kind === 'table') return b.rows.flat().map((f) => f.refs ?? '');
    return [];
  };
  const all = [
    ...REVISION_SECTIONS.flatMap((s) => [s.refs ?? '', ...[...s.columns.flat(), ...(s.after ?? [])].flatMap(refsOfBlock)]),
    ...KEY_DATES.map((d) => d.refs ?? ''),
    ...PEOPLE.map((p) => p.refs ?? ''),
    ...ERAS.flatMap((e) => e.events.map((ev) => ev.refs ?? '')),
  ].filter(Boolean);

  it('point to existing questions', () => {
    const bad = all.flatMap(expandRefs).filter((id) => id < 1 || id > QUESTIONS.length);
    expect(bad).toEqual([]);
  });
});

describe('timeline data', () => {
  it('lists era events in date order', () => {
    for (const era of ERAS) {
      const years = era.events.map((e) => e.year);
      expect(years).toEqual([...years].sort((a, b) => a - b));
    }
  });

  it('has contiguous eras', () => {
    for (let i = 1; i < ERAS.length; i++) expect(ERAS[i].from).toBe(ERAS[i - 1].to);
  });

  it('lists people and key dates in date order', () => {
    for (const list of [PEOPLE, KEY_DATES]) {
      const years = list.map((p) => p.year);
      expect(years).toEqual([...years].sort((a, b) => a - b));
    }
  });

  it('has 10 provinces and 3 territories', () => {
    expect(PROVINCES.filter((p) => p.kind === 'province')).toHaveLength(10);
    expect(PROVINCES.filter((p) => p.kind === 'territoire')).toHaveLength(3);
  });
});
