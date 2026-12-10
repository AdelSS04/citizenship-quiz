import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { useSearchParams } from 'react-router';
import { getQuestion, QUESTIONS } from '../data/questions';
import { getTheme } from '../data/themes';
import { createSession, score, sessionReducer, type QuizSession, type SessionAction } from '../hooks/quizSession';
import { useProgress } from '../hooks/ProgressContext';
import { buildPool, EXAM_MINUTES, EXAM_SIZE } from '../lib/pool';
import { totals, type Progress, type QuizMode } from '../lib/progress';
import { seededRandom, shuffle } from '../lib/random';
import { PageHero } from '../components/layout/PageHero';
import { EmptyState } from '../components/quiz/EmptyState';
import { ExamFaq } from '../components/quiz/ExamFaq';
import { ModeTabs } from '../components/quiz/ModeTabs';
import { QuestionCard } from '../components/quiz/QuestionCard';
import { QuizFilters, type Filters } from '../components/quiz/QuizFilters';
import { QuizStats } from '../components/quiz/QuizStats';
import { SessionResult } from '../components/quiz/SessionResult';
import { StudyLinks } from '../components/quiz/StudyLinks';
import { QuestionBrowser } from '../components/stats/QuestionBrowser';
import { ResetProgress } from '../components/stats/ResetProgress';
import { SessionHistory } from '../components/stats/SessionHistory';
import { ThemeProgress } from '../components/stats/ThemeProgress';
import styles from '../components/quiz/quiz.module.css';

const ALL_IDS = QUESTIONS.map((q) => q.id);
const answerOf = (id: number) => getQuestion(id)!.answer;

function newSession(mode: QuizMode, filters: Filters, progress: Progress): QuizSession {
  if (mode === 'exam') return createSession('exam', 'exam', shuffle(ALL_IDS).slice(0, EXAM_SIZE), Date.now(), EXAM_MINUTES);
  const ids = buildPool(QUESTIONS, progress, { mode, theme: filters.theme, answered: filters.answered });
  return createSession('practice', mode, filters.shuffle ? shuffle(ids) : ids);
}

/** Reads `?q=N`: a valid question id, or null. */
function questionParam(params: URLSearchParams): number | null {
  const id = Number(params.get('q'));
  return Number.isInteger(id) && getQuestion(id) ? id : null;
}

export function QuizPage() {
  const { progress, answer, answerMany, toggleStar, saveSession, reset } = useProgress();
  const [params, setParams] = useSearchParams();
  const [filters, setFilters] = useState<Filters>({ shuffle: false, theme: null, answered: 'any' });
  const [session, setSession] = useState<QuizSession>(() => {
    const q = questionParam(params);
    if (q) return createSession('single', 'all', [q]);
    // The first question is in the pre-rendered HTML: its option order must be the same on the server and in the
    // browser, so it is shuffled from its id. The others are shuffled at random as usual.
    const first = newSession('all', { shuffle: false, theme: null, answered: 'any' }, progress);
    return { ...first, orders: first.orders.map((o, k) => (k === 0 ? shuffle([0, 1, 2, 3], seededRandom(first.ids[0])) : o)) };
  });
  const cardRef = useRef<HTMLDivElement>(null);
  const scoredExam = useRef<number | null>(null);

  const dispatch = useCallback((action: SessionAction) => setSession((s) => sessionReducer(s, action)), []);

  const start = useCallback(
    (mode: QuizMode, nextFilters: Filters = filters) => {
      if (params.has('q')) setParams({}, { replace: true });
      setSession(newSession(mode, nextFilters, progress));
    },
    [filters, params, setParams, progress],
  );

  // A link such as /?q=42 (from the study sheet or the list below) opens that one question.
  const linked = questionParam(params);
  useEffect(() => {
    if (linked === null) return;
    setSession((s) => (s.kind === 'single' && s.ids[0] === linked ? s : createSession('single', 'all', [linked])));
    cardRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }, [linked]);

  const id = session.ids[session.pos];
  const question = id ? getQuestion(id) : undefined;
  const { correct, answered } = score(session, answerOf);

  const onPick = (option: number) => {
    if (!question || session.finished) return;
    if (session.kind !== 'exam') {
      if (session.picks[session.pos] !== null) return;
      answer(question.id, option === question.answer);
    }
    dispatch({ type: 'pick', option });
  };

  const finish = useCallback(() => dispatch({ type: 'finish' }), [dispatch]);

  const onNext = () => {
    if (session.pos + 1 < session.ids.length) dispatch({ type: 'go', pos: session.pos + 1 });
    else if (session.kind === 'single') start('all');
    else finish();
  };

  // Practice series are saved to the history as soon as one question is answered.
  useEffect(() => {
    if (session.kind !== 'practice' || answered === 0) return;
    saveSession({
      startedAt: session.startedAt,
      endedAt: Date.now(),
      mode: session.mode,
      ...(filters.theme ? { theme: getTheme(filters.theme).label } : {}),
      correct,
      answered,
    });
    // Only a new answer should update the record.
  }, [session.kind, session.startedAt, answered, correct]); // eslint-disable-line react-hooks/exhaustive-deps

  // An exam is scored once, when it ends (by the last question or the timer).
  useEffect(() => {
    if (session.kind !== 'exam' || !session.finished || scoredExam.current === session.startedAt) return;
    scoredExam.current = session.startedAt;
    answerMany(session.ids.flatMap((qid, k) => (session.picks[k] === null ? [] : [{ id: qid, isCorrect: session.picks[k] === answerOf(qid) }])));
    saveSession({ startedAt: session.startedAt, endedAt: Date.now(), mode: 'exam', correct, answered: EXAM_SIZE });
  }, [session, correct, answerMany, saveSession]);

  const overall = useMemo(() => totals(progress, ALL_IDS), [progress]);
  const counts = useMemo(() => {
    const count = (mode: Exclude<QuizMode, 'exam'>) => buildPool(QUESTIONS, progress, { mode, theme: filters.theme, answered: 'any' }).length;
    return { all: count('all'), new: count('new'), wrong: count('wrong'), star: count('star') };
  }, [progress, filters.theme]);

  const openQuestion = (qid: number) => setParams({ q: String(qid) });

  return (
    <main>
      <PageHero
        title="Quiz de citoyenneté canadienne"
        intro={`${QUESTIONS.length} questions pour préparer l'examen, avec l'explication de chaque réponse.`}
      >
        <QuizStats totals={overall} total={QUESTIONS.length} />
      </PageHero>

      <div className="wrap">
        <ModeTabs mode={session.kind === 'single' ? null : session.mode} counts={counts} onSelect={(m) => start(m)} />
        {session.kind !== 'exam' && (
          <QuizFilters
            value={filters}
            onChange={(next) => {
              setFilters(next);
              start(session.kind === 'single' ? 'all' : session.mode, next);
            }}
          />
        )}

        <div ref={cardRef} className={styles.card} style={{ scrollMarginTop: 72 }}>
          {session.ids.length === 0 || !question ? (
            <EmptyState mode={session.mode} />
          ) : session.finished ? (
            <SessionResult
              session={session}
              correct={correct}
              answered={answered}
              onRestart={() => start(session.mode)}
              onReviewMistakes={() => start('wrong')}
            />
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

        <StudyLinks total={QUESTIONS.length} />
        <ThemeProgress progress={progress} />
        <SessionHistory sessions={progress.sessions} />
        <QuestionBrowser progress={progress} onOpen={openQuestion} />
        <ExamFaq />
        <ResetProgress onReset={reset} />
      </div>
    </main>
  );
}
