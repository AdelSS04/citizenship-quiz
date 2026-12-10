import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { App } from './App';
import { getQuestion } from './data/questions';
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
    expect(await screen.findByRole('heading', { level: 1, name: 'Fiche de révision' })).toBeTruthy();
    cleanup();
    renderAt('/chronologie');
    expect(await screen.findByRole('heading', { level: 1, name: 'Le Canada dans le temps' })).toBeTruthy();
  });

  it('shows a not-found page', () => {
    renderAt('/nope');
    expect(screen.getByRole('heading', { name: 'Page introuvable' })).toBeTruthy();
  });
});

function escape(s: string) {
  return s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}
