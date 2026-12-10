import { countByTheme } from '../../data/questions';
import { isThemeId, THEMES } from '../../data/themes';
import type { ThemeId } from '../../data/types';
import type { AnsweredFilter } from '../../lib/pool';
import styles from './quiz.module.css';

export interface Filters {
  shuffle: boolean;
  theme: ThemeId | null;
  answered: AnsweredFilter;
}

const ANSWERED_OPTIONS: { value: AnsweredFilter; label: string }[] = [
  { value: 'any', label: 'Toutes' },
  { value: 'answered', label: 'Déjà répondues (✓ ou ✗)' },
  { value: 'right', label: 'Réussies' },
  { value: 'wrong', label: 'Ratées' },
  { value: 'new', label: 'Non répondues' },
];

export function QuizFilters({ value, onChange }: { value: Filters; onChange: (next: Filters) => void }) {
  return (
    <div className={styles.filters}>
      <label>
        <input type="checkbox" checked={value.shuffle} onChange={(e) => onChange({ ...value, shuffle: e.target.checked })} />
        Ordre aléatoire
      </label>
      <label>
        Thème
        <select
          value={value.theme ?? ''}
          onChange={(e) => onChange({ ...value, theme: isThemeId(e.target.value) ? e.target.value : null })}
        >
          <option value="">Tous</option>
          {THEMES.map((t) => (
            <option key={t.id} value={t.id}>
              {t.label} ({countByTheme(t.id)})
            </option>
          ))}
        </select>
      </label>
      <label>
        Afficher
        <select value={value.answered} onChange={(e) => onChange({ ...value, answered: e.target.value as AnsweredFilter })}>
          {ANSWERED_OPTIONS.map((o) => (
            <option key={o.value} value={o.value}>
              {o.label}
            </option>
          ))}
        </select>
      </label>
    </div>
  );
}
