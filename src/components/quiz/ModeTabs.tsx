import type { QuizMode } from '../../lib/progress';
import { EXAM_MINUTES, EXAM_SIZE } from '../../lib/pool';
import { PillButton } from '../common/PillButton';
import styles from './quiz.module.css';

export const MODE_LABELS: Record<QuizMode, string> = {
  all: 'Toutes',
  new: 'Jamais vues',
  wrong: 'À revoir',
  star: 'Favoris',
  exam: 'Examen blanc',
};

interface ModeTabsProps {
  mode: QuizMode | null;
  counts: Record<Exclude<QuizMode, 'exam'>, number>;
  onSelect: (mode: QuizMode) => void;
}

export function ModeTabs({ mode, counts, onSelect }: ModeTabsProps) {
  const practice: Exclude<QuizMode, 'exam'>[] = ['all', 'new', 'wrong', 'star'];
  return (
    <div className={styles.modes} role="group" aria-label="Mode">
      {practice.map((m) => (
        <PillButton key={m} pressed={mode === m} onClick={() => onSelect(m)}>
          {MODE_LABELS[m]}
          <span className={styles.count}>{counts[m]}</span>
        </PillButton>
      ))}
      <PillButton pressed={mode === 'exam'} onClick={() => onSelect('exam')}>
        {MODE_LABELS.exam} ({EXAM_SIZE} q · {EXAM_MINUTES} min)
      </PillButton>
    </div>
  );
}
