import type { Totals } from '../../lib/progress';
import styles from './quiz.module.css';

/** Answered / mastered / accuracy, shown in the red header. */
export function QuizStats({ totals, total }: { totals: Totals; total: number }) {
  const accuracy = totals.accuracy === null ? '–' : `${Math.round(totals.accuracy * 100)} %`;
  return (
    <>
      <div className={styles.stats}>
        <div>
          <b>{totals.answered}</b>répondues
        </div>
        <div>
          <b>{totals.mastered}</b>maîtrisées
        </div>
        <div>
          <b>{accuracy}</b>réussite
        </div>
      </div>
      <div
        className={styles.bar}
        role="progressbar"
        aria-label="Questions maîtrisées"
        aria-valuemin={0}
        aria-valuemax={total}
        aria-valuenow={totals.mastered}
      >
        <i style={{ width: `${(totals.mastered / total) * 100}%` }} />
      </div>
    </>
  );
}
