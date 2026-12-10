import { getQuestion } from '../../data/questions';
import { EXAM_PASS, EXAM_SIZE } from '../../lib/pool';
import type { QuizSession } from '../../hooks/quizSession';
import styles from './quiz.module.css';

interface SessionResultProps {
  session: QuizSession;
  correct: number;
  answered: number;
  onRestart: () => void;
  onReviewMistakes: () => void;
}

/** End of a practice series or of an exam (with the corrected answers). */
export function SessionResult({ session, correct, answered, onRestart, onReviewMistakes }: SessionResultProps) {
  const actions = (
    <div className={styles.actions}>
      <button type="button" className={styles.btn} onClick={onRestart}>
        {session.kind === 'exam' ? 'Nouvel examen' : 'Recommencer'}
      </button>
      <button type="button" className={`${styles.btn} ${styles.ghost}`} onClick={onReviewMistakes}>
        Revoir mes erreurs
      </button>
    </div>
  );

  if (session.kind !== 'exam') {
    return (
      <div className={styles.result}>
        <h2>Série terminée</h2>
        <p className={styles.big}>
          {correct} / {answered}
        </p>
        <p>bonnes réponses dans cette série.</p>
        {actions}
      </div>
    );
  }

  const passed = correct >= EXAM_PASS;
  return (
    <div className={styles.result}>
      <h2>{passed ? 'Réussi !' : 'Pas encore réussi'}</h2>
      <p className={styles.big}>
        {correct} / {EXAM_SIZE}
      </p>
      <p>
        La note de passage à l'examen officiel est de {EXAM_PASS} / {EXAM_SIZE} (75 %).
      </p>
      {actions}
      <ol className={styles.review}>
        {session.ids.map((id, k) => {
          const q = getQuestion(id)!;
          const pick = session.picks[k];
          const ok = pick === q.answer;
          return (
            <li key={id}>
              <span className={ok ? styles.ok : styles.ko}>{ok ? '✓' : '✗'}</span> <b>nº {id}.</b> {q.question}
              <br />
              {!ok && (
                <>
                  <span className={styles.hint}>Votre réponse : {pick === null ? 'aucune' : q.options[pick]}</span>
                  <br />
                </>
              )}
              <span className={styles.ok}>Bonne réponse : {q.options[q.answer]}</span>
              <br />
              <span className={styles.hint}>{q.explanation}</span>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
