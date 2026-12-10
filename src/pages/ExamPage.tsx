import { useState } from 'react';
import { Link, useParams } from 'react-router';
import { EXAM_COUNT, examQuestionIds, examThemeCounts, isExamNumber } from '../data/exams';
import { THEMES } from '../data/themes';
import { useProgress } from '../hooks/ProgressContext';
import { EXAM_MINUTES, EXAM_PASS, EXAM_SIZE } from '../lib/pool';
import { bestExamScores } from '../lib/progress';
import { PageHero } from '../components/layout/PageHero';
import { FixedQuiz } from '../components/quiz/FixedQuiz';
import { NotFoundPage } from './NotFoundPage';
import styles from '../components/pages/pages.module.css';

export function ExamPage() {
  const n = Number(useParams().n);
  if (!isExamNumber(n)) return <NotFoundPage />;
  return <ExamView key={n} n={n} />;
}

function ExamView({ n }: { n: number }) {
  const { progress } = useProgress();
  const best = bestExamScores(progress.sessions).get(n);
  const counts = examThemeCounts(n);
  // The exam starts on click: its timer and shuffled options never run on the server.
  const [run, setRun] = useState(0);

  return (
    <main>
      <PageHero
        title={`Examen blanc nº ${n}`}
        intro={`${EXAM_SIZE} questions en ${EXAM_MINUTES} minutes. Vous pouvez changer vos réponses jusqu'à la fin ; il en faut ${EXAM_PASS} bonnes pour réussir.`}
      />
      <div className="wrap">
        {run === 0 ? (
          <section className={styles.callout} aria-labelledby="start-title">
            <div>
              <h2 id="start-title">Prêt ?</h2>
              <p>
                Le chronomètre démarre dès que vous commencez.
                {best !== undefined && ` Votre meilleur score : ${best} / ${EXAM_SIZE}.`}
              </p>
            </div>
            <button type="button" className={styles.button} onClick={() => setRun(1)}>
              Commencer l'examen
            </button>
          </section>
        ) : (
          <FixedQuiz key={run} ids={examQuestionIds(n)} kind="exam" exam={n} onRestart={() => setRun((r) => r + 1)} />
        )}

        <section className={styles.section} aria-labelledby="content-title">
          <h2 id="content-title">Ce que couvre cet examen</h2>
          <ul className={styles.lead}>
            {THEMES.filter((t) => counts[t.id]).map((t) => (
              <li key={t.id}>
                <Link to={`/theme/${t.id}`}>{t.label}</Link> : {counts[t.id]} question{counts[t.id]! > 1 ? 's' : ''}
              </li>
            ))}
          </ul>
          <p className={styles.lead}>
            Comme à l'examen officiel, les questions portent sur le guide « Découvrir le Canada » : droits et
            responsabilités, histoire, gouvernement, symboles et géographie.
          </p>
        </section>

        <nav className={styles.pager} aria-label="Autres examens">
          {n > 1 ? <Link to={`/examen/${n - 1}`}>← Examen {n - 1}</Link> : <Link to="/examens">← Tous les examens</Link>}
          {n < EXAM_COUNT ? <Link to={`/examen/${n + 1}`}>Examen {n + 1} →</Link> : <Link to="/examens">Tous les examens →</Link>}
        </nav>
      </div>
    </main>
  );
}
