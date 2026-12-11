import { useDeferredValue, useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router';
import { QUESTIONS } from '../../data/questions';
import { isStarred, statusOf, type Progress, type QuestionStatus } from '../../lib/progress';
import { matches } from '../../lib/text';
import { SearchField } from '../common/SearchField';
import styles from './stats.module.css';

type ListFilter = 'any' | QuestionStatus | 'star';

/** Rows rendered at first; the rest come in pages so the 600+ rows do not all weigh on the first paint. */
export const PAGE_SIZE = 40;

const FILTERS: { value: ListFilter; label: string }[] = [
  { value: 'any', label: 'Tous les statuts' },
  { value: 'new', label: 'Jamais vues' },
  { value: 'wrong', label: 'Ratées' },
  { value: 'right', label: 'Maîtrisées' },
  { value: 'star', label: 'Favoris' },
];

/** Searchable list of every question; clicking one opens it in the quiz card. */
export function QuestionBrowser({ progress, onOpen }: { progress: Progress; onOpen: (id: number) => void }) {
  const [query, setQuery] = useState('');
  const [filter, setFilter] = useState<ListFilter>('any');
  const deferredQuery = useDeferredValue(query);
  const [shown, setShown] = useState(PAGE_SIZE);
  useEffect(() => setShown(PAGE_SIZE), [filter, deferredQuery]);

  const items = useMemo(
    () =>
      QUESTIONS.filter((q) => {
        if (filter === 'star' ? !isStarred(progress, q.id) : filter !== 'any' && statusOf(progress, q.id) !== filter) return false;
        return matches(`${q.id} ${q.question} ${q.options.join(' ')}`, deferredQuery);
      }),
    [progress, filter, deferredQuery],
  );

  return (
    <section className={styles.section} aria-labelledby="list-title">
      <h2 id="list-title">Toutes les questions</h2>
      <div className={styles.tools}>
        <SearchField value={query} onChange={setQuery} placeholder="Rechercher (ex. : Vimy, Nunavut, 1867)…" label="Rechercher une question" />
        <select value={filter} onChange={(e) => setFilter(e.target.value as ListFilter)} aria-label="Filtrer par statut">
          {FILTERS.map((f) => (
            <option key={f.value} value={f.value}>
              {f.label}
            </option>
          ))}
        </select>
      </div>
      <p className={styles.hint} aria-live="polite">
        {items.length} question{items.length > 1 ? 's' : ''}
      </p>
      {items.length === 0 ? (
        <p className={styles.empty}>Aucune question trouvée.</p>
      ) : (
        <ul className={styles.list}>
          {items.slice(0, shown).map((q) => {
            const p = progress.questions[q.id];
            const status = statusOf(progress, q.id);
            const attempts = p ? p.correct + p.wrong : 0;
            return (
              <li key={q.id}>
                <button type="button" className={styles.item} onClick={() => onOpen(q.id)}>
                  <span role="img" className={`${styles.dot} ${status === 'new' ? '' : styles[status]}`} aria-label={STATUS_LABEL[status]} />
                  <span className={styles.itemNum}>{q.id}</span>
                  <span>{q.question}</span>
                  <span className={styles.score}>
                    {attempts ? `${p!.correct}✓ ${p!.wrong}✗` : ''}
                    {p?.starred ? ' ★' : ''}
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
      )}
      <div className={styles.more}>
        {shown < items.length && (
          <button type="button" onClick={() => setShown((n) => n + PAGE_SIZE * 5)}>
            Afficher plus ({items.length - shown} restantes)
          </button>
        )}
        <Link to="/questions">Toutes les questions et leurs réponses →</Link>
      </div>
    </section>
  );
}

const STATUS_LABEL: Record<QuestionStatus, string> = { new: 'Jamais vue', right: 'Maîtrisée', wrong: 'Ratée' };
