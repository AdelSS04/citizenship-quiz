import { useCallback, useEffect, useRef, useState } from 'react';
import { getQuestion } from '../../data/questions';
import { createSession, score, sessionReducer, type QuizSession, type SessionAction } from '../../hooks/quizSession';
import { useProgress } from '../../hooks/ProgressContext';
import { EXAM_MINUTES } from '../../lib/pool';
import { QuestionCard } from './QuestionCard';
import { SessionResult } from './SessionResult';
import styles from './quiz.module.css';

const answerOf = (id: number) => getQuestion(id)!.answer;

interface FixedQuizProps {
  /** Questions of the series, in order. */
  ids: number[];
  kind: 'exam' | 'practice';
  /** Theme label saved with a practice series. */
  theme?: string;
  /** Number of the mock exam, saved with the result. */
  exam?: number;
  /** New series for "Recommencer" / "Nouvel examen". */
  onRestart: () => void;
}

/**
 * A quiz over a fixed list of questions: a theme series or a numbered mock exam. It is only shown after the visitor
 * clicks "Commencer", so it never runs on the server (shuffled options and the timer would not match the HTML).
 */
export function FixedQuiz({ ids, kind, theme, exam, onRestart }: FixedQuizProps) {
  const { progress, answer, answerMany, toggleStar, saveSession } = useProgress();
  const [session, setSession] = useState<QuizSession>(() => createSession(kind, kind === 'exam' ? 'exam' : 'all', ids, Date.now(), EXAM_MINUTES));
  const scored = useRef<number | null>(null);
  const cardRef = useRef<HTMLDivElement>(null);

  const dispatch = useCallback((action: SessionAction) => setSession((s) => sessionReducer(s, action)), []);
  const finish = useCallback(() => dispatch({ type: 'finish' }), [dispatch]);

  const id = session.ids[session.pos];
  const question = getQuestion(id)!;
  const { correct, answered } = score(session, answerOf);

  useEffect(() => {
    cardRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }, [session.startedAt, session.finished]);

  // Practice: every answer is saved at once. Exam: answers are saved when it ends.
  useEffect(() => {
    if (session.kind !== 'practice' || answered === 0) return;
    saveSession({ startedAt: session.startedAt, endedAt: Date.now(), mode: 'all', ...(theme ? { theme } : {}), correct, answered });
  }, [session.kind, session.startedAt, answered, correct]); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    if (session.kind !== 'exam' || !session.finished || scored.current === session.startedAt) return;
    scored.current = session.startedAt;
    answerMany(session.ids.flatMap((qid, k) => (session.picks[k] === null ? [] : [{ id: qid, isCorrect: session.picks[k] === answerOf(qid) }])));
    saveSession({ startedAt: session.startedAt, endedAt: Date.now(), mode: 'exam', ...(exam ? { exam } : {}), correct, answered: session.ids.length });
  }, [session, correct, exam, answerMany, saveSession]);

  const onPick = (option: number) => {
    if (session.finished) return;
    if (session.kind !== 'exam') {
      if (session.picks[session.pos] !== null) return;
      answer(question.id, option === question.answer);
    }
    dispatch({ type: 'pick', option });
  };

  const onNext = () => {
    if (session.pos + 1 < session.ids.length) dispatch({ type: 'go', pos: session.pos + 1 });
    else finish();
  };

  /** Practice series over the questions missed in this series. */
  const reviewMistakes = () => {
    const missed = session.ids.filter((qid, k) => session.picks[k] !== answerOf(qid));
    setSession(createSession('practice', 'wrong', missed.length ? missed : session.ids));
  };

  return (
    <div ref={cardRef} className={styles.card} style={{ scrollMarginTop: 72 }}>
      {session.finished ? (
        <SessionResult session={session} correct={correct} answered={answered} onRestart={onRestart} onReviewMistakes={reviewMistakes} />
      ) : (
        <QuestionCard
          session={session}
          question={question}
          stats={progress.questions[question.id]}
          onPick={onPick}
          onPrev={() => dispatch({ type: 'go', pos: session.pos - 1 })}
          onNext={onNext}
          onToggleStar={() => toggleStar(question.id)}
          onExpire={finish}
          sessionScore={session.kind === 'practice' && answered > 0 ? { correct, answered } : undefined}
        />
      )}
    </div>
  );
}
