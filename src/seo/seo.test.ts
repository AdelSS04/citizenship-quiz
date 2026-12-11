import { describe, expect, it } from 'vitest';
import { faqWithCount } from '../data/examFaq';
import { QUESTIONS } from '../data/questions';
import { jsonLdFor } from './jsonLd';
import { ROUTES } from './site';

type Node = Record<string, unknown> & { '@type': string };
const graph = (path: string) => (jsonLdFor(path)['@graph'] as Node[]);
const ofType = (path: string, type: string): any => graph(path).find((n) => n['@type'] === type); // eslint-disable-line @typescript-eslint/no-explicit-any

describe('page metadata', () => {
  it('gives every route a unique title and a 120–165 character description', () => {
    expect(new Set(ROUTES.map((r) => r.title)).size).toBe(ROUTES.length);
    for (const r of ROUTES) {
      expect(r.title.length, r.title).toBeLessThanOrEqual(65);
      expect(r.description.length, r.path).toBeGreaterThanOrEqual(120);
      expect(r.description.length, r.path).toBeLessThanOrEqual(165);
    }
  });
});

describe('JSON-LD', () => {
  it('describes the site and its author on every page', () => {
    for (const r of ROUTES) {
      expect(ofType(r.path, 'WebSite')).toBeTruthy();
      expect(ofType(r.path, 'Person')).toBeTruthy();
      expect(ofType(r.path, 'WebPage')).toMatchObject({ url: expect.stringContaining('citizenship.adellajil.com') });
    }
  });

  it('marks up the exam FAQ shown on the quiz page', () => {
    const faq = ofType('/', 'FAQPage');
    expect(faq.mainEntity.map((q: { name: string }) => q.name)).toEqual(faqWithCount(QUESTIONS.length).map((f) => f.question));
  });

  it('lists every question with its accepted answer on /questions', () => {
    const quiz = ofType('/questions', 'Quiz');
    expect(quiz.hasPart).toHaveLength(QUESTIONS.length);
    expect(quiz.hasPart[0].acceptedAnswer.text).toBe(QUESTIONS[0].options[QUESTIONS[0].answer]);
  });

  it('adds breadcrumbs below the home page', () => {
    expect(ofType('/', 'BreadcrumbList')).toBeUndefined();
    expect(ofType('/revision', 'BreadcrumbList')).toBeTruthy();
  });
});
