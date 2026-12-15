import { useEffect, useRef } from 'react';
import { getTheme } from '../../data/themes';
import type { Question } from '../../data/types';
import type { QuestionProgress } from '../../lib/progress';
import type { QuizSession } from '../../hooks/quizSession';
import { ExamTimer } from './ExamTimer';
import { ReportQuestion } from './ReportQuestion';
import styles from './quiz.module.css';

const KEYS = ['A', 'B', 'C', 'D'];

interface QuestionCardProps {
  session: QuizSession;
  question: Question;
  stats: QuestionProgress | undefined;
  onPick: (option: number) => void;
  onPrev: () => void;
  onNext: () => void;
  onToggleStar: () => void;
  onExpire: () => void;
  /** Running score of a practice series. */
  sessionScore?: { correct: number; answered: number };
}

/** The current question: four choices, feedback in practice, a timer in the exam. */
export function QuestionCard({ session, question, stats, onPick, onPrev, onNext, onToggleStar, onExpire, sessionScore }: QuestionCardProps) {
  const exam = session.kind === 'exam';
  const pick = session.picks[session.pos];
  const order = session.orders[session.pos];
  const revealed = !exam && pick !== null;
  const last = session.pos + 1 >= session.ids.length;
  const nextRef = useRef<HTMLButtonElement>(null);

  // Keyboard: 1–4 or A–D to answer, Enter for the next question.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLElement && (e.target.matches('input, select, textarea') || e.target.closest('[data-no-shortcuts]'))) return;
      if (e.ctrlKey || e.metaKey || e.altKey) return;
      const k = e.key.toUpperCase();
      const idx = '1234'.includes(k) ? '1234'.indexOf(k) : KEYS.indexOf(k);
      if (k.length === 1 && idx >= 0 && !revealed) {
        e.preventDefault();
        onPick(order[idx]);
      } else if (e.key === 'Enter' && pick !== null) {
        e.preventDefault();
        onNext();
      }
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [order, pick, revealed, onPick, onNext]);

  useEffect(() => {
    if (revealed) nextRef.current?.focus({ preventScroll: true });
  }, [revealed]);

  const attempts = stats ? stats.correct + stats.wrong : 0;
  const isRight = pick === question.answer;

  const choiceClass = (option: number) => {
    if (revealed) {
      if (option === question.answer) return styles.right;
      if (option === pick) return styles.wrong;
      return '';
    }
    return exam && option === pick ? styles.selected : '';
  };

  return (
    <>
      <div className={styles.meta}>
        <span>
          {exam && 'Examen blanc · '}
          Question {session.pos + 1} / {session.ids.length} · <span className={styles.tag}>nº {question.id}</span>{' '}
          {getTheme(question.theme).label}
        </span>
        <span className={styles.metaRight}>
          {exam && session.deadline ? (
            <ExamTimer deadline={session.deadline} onExpire={onExpire} />
          ) : (
            <span className={styles.hint}>{attempts ? `Votre historique : ${stats!.correct} ✓ · ${stats!.wrong} ✗` : 'Première tentative'}</span>
          )}
          <button
            type="button"
            className={styles.star}
            aria-pressed={!!stats?.starred}
            aria-label="Favori"
            title="Favori"
            onClick={onToggleStar}
          >
            {stats?.starred ? '★' : '☆'}
          </button>
        </span>
      </div>

      <h2 className={styles.question}>{question.question}</h2>

      <ol className={styles.choices}>
        {order.map((option, k) => (
          <li key={option}>
            <button type="button" className={`${styles.choice} ${choiceClass(option)}`} disabled={revealed} onClick={() => onPick(option)}>
              <span className={styles.key}>{KEYS[k]}</span>
              <span>{question.options[option]}</span>
            </button>
          </li>
        ))}
      </ol>

      <div aria-live="polite">
        {revealed && (
          <div className={`${styles.feedback} ${isRight ? '' : styles.bad}`}>
            <b>{isRight ? '✓ Bonne réponse !' : `✗ Mauvaise réponse. La bonne réponse : ${question.options[question.answer]}`}</b>
            {question.explanation}
          </div>
        )}
      </div>
      {revealed && <ReportQuestion key={question.id} question={question} />}

      <div className={styles.actions}>
        <button type="button" className={`${styles.btn} ${styles.ghost}`} disabled={session.pos === 0} onClick={onPrev}>
          ← Précédente
        </button>
        {sessionScore && (
          <span className={styles.hint}>
            Bonnes réponses dans cette série : {sessionScore.correct} / {sessionScore.answered}
          </span>
        )}
        <button ref={nextRef} type="button" className={styles.btn} disabled={exam && pick === null} onClick={onNext}>
          {last ? 'Terminer' : 'Suivante →'}
        </button>
      </div>
    </>
  );
}
