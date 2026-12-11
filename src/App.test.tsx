import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { App } from './App';
import { PAGE_SIZE } from './components/stats/QuestionBrowser';
import { getQuestion, QUESTIONS } from './data/questions';
import { STORAGE_KEY } from './lib/progress';

const renderAt = (path: string) =>
  render(
    <MemoryRouter initialEntries={[path]}>
      <App />
    </MemoryRouter>,
  );

beforeEach(() => {
  localStorage.clear();
  window.scrollTo = () => {};
  Element.prototype.scrollIntoView = () => {};
});
afterEach(cleanup);

/** Lazy pages can take a while to import when every test file runs at once. */
const LAZY = { timeout: 10_000 };

describe('App', () => {
  it('opens a linked question and records the answer', () => {
    renderAt('/?q=42');
    const q = getQuestion(42)!;
    expect(screen.getByRole('heading', { name: q.question })).toBeTruthy();
    fireEvent.click(screen.getByRole('button', { name: new RegExp(`^[A-D]\\s*${escape(q.options[q.answer])}$`) }));
    expect(screen.getByText(/Bonne réponse/)).toBeTruthy();
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY)!);
    expect(saved.questions[42]).toMatchObject({ correct: 1, last: 'right' });
  });

  it('renders the study sheet and the timeline', async () => {
    renderAt('/revision');
    expect(await screen.findByRole('heading', { level: 1, name: 'Fiche de révision' }, LAZY)).toBeTruthy();
    cleanup();
    renderAt('/chronologie');
    expect(await screen.findByRole('heading', { level: 1, name: 'Le Canada dans le temps' }, LAZY)).toBeTruthy();
  });

  it('lists every question with its answer on /questions', async () => {
    renderAt('/questions');
    await screen.findByRole('heading', { level: 1, name: /Questions et réponses/ }, LAZY);
    const q = getQuestion(42)!;
    expect(screen.getByRole('heading', { level: 3, name: new RegExp(escape(q.question)) })).toBeTruthy();
    expect(document.querySelectorAll('li[id^="q-"]').length).toBe(QUESTIONS.length);
  });

  it('pages the question list and answers the exam FAQ', () => {
    renderAt('/');
    const list = screen.getByRole('heading', { name: 'Toutes les questions' }).parentElement!;
    expect(list.querySelectorAll('li').length).toBe(PAGE_SIZE);
    fireEvent.click(screen.getByRole('button', { name: /Afficher plus/ }));
    expect(list.querySelectorAll('li').length).toBe(PAGE_SIZE * 6);
    expect(screen.getByRole('heading', { level: 3, name: /Combien faut-il de bonnes réponses/ })).toBeTruthy();
  });

  it('keeps saved progress when the app starts', () => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify({ version: 2, questions: { 7: { correct: 2, wrong: 0, last: 'right' } }, sessions: [] }));
    renderAt('/');
    cleanup();
    expect(JSON.parse(localStorage.getItem(STORAGE_KEY)!).questions[7]).toMatchObject({ correct: 2 });
  });

  it('shows a not-found page', () => {
    renderAt('/nope');
    expect(screen.getByRole('heading', { name: 'Page introuvable' })).toBeTruthy();
  });
});

function escape(s: string) {
  return s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}
