import { useState } from 'react';
import { Link, useParams } from 'react-router';
import { getLesson } from '../data/lessons';
import { QUESTIONS } from '../data/questions';
import { getTheme, isThemeId, THEMES } from '../data/themes';
import { useProgress } from '../hooks/ProgressContext';
import { EXAM_SIZE } from '../lib/pool';
import { totals } from '../lib/progress';
import { shuffle } from '../lib/random';
import { RichText } from '../components/common/RichText';
import { PageHero } from '../components/layout/PageHero';
import { FixedQuiz } from '../components/quiz/FixedQuiz';
import { NotFoundPage } from './NotFoundPage';
import styles from '../components/pages/pages.module.css';

export function ThemePage() {
  const { id = '' } = useParams();
  if (!isThemeId(id)) return <NotFoundPage />;
  return <ThemeView key={id} id={id} />;
}

function ThemeView({ id }: { id: Parameters<typeof getTheme>[0] }) {
  const theme = getTheme(id);
  const lesson = getLesson(id);
  const questions = QUESTIONS.filter((q) => q.theme === id);
  const ids = questions.map((q) => q.id);
  const { progress } = useProgress();
  const t = totals(progress, ids);
  // Each click on "Commencer" draws a new series; null until then (the quiz never runs on the server).
  const [series, setSeries] = useState<{ run: number; ids: number[] } | null>(null);
  const start = () => setSeries((s) => ({ run: (s?.run ?? 0) + 1, ids: shuffle(ids).slice(0, EXAM_SIZE) }));

  const k = THEMES.findIndex((x) => x.id === id);
  const prev = THEMES[k - 1];
  const next = THEMES[k + 1];

  return (
    <main>
      <PageHero title={theme.label} intro={lesson.intro} />
      <div className="wrap">
        <article className={`${styles.section} ${styles.lesson}`}>
          {lesson.parts.map((p) => (
            <section key={p.heading}>
              <h2>{p.heading}</h2>
              <p>
                <RichText text={p.text} />
              </p>
            </section>
          ))}
          <p className={styles.links}>
            {lesson.sheet.map((s) => (
              <Link key={s.id} to={`/revision#${s.id}`}>
                Fiche détaillée : {s.label} →
              </Link>
            ))}
          </p>
        </article>

        <section className={styles.callout} aria-labelledby="practice-title">
          <div>
            <h2 id="practice-title">S'entraîner sur ce thème</h2>
            <p>
              {EXAM_SIZE} questions au hasard parmi {ids.length}, avec l'explication après chaque réponse. Vous en maîtrisez{' '}
              {t.mastered}.
            </p>
          </div>
          <button type="button" className={styles.button} onClick={start}>
            {series ? 'Nouvelle série' : 'Commencer'}
          </button>
        </section>
        {series && <FixedQuiz key={series.run} ids={series.ids} kind="practice" theme={theme.label} onRestart={start} />}

        <section className={styles.section} aria-labelledby="list-title">
          <h2 id="list-title">
            Les {ids.length} questions du thème « {theme.label} »
          </h2>
          <p className={styles.lead}>
            Chaque question s'ouvre dans le quiz. Les réponses et les explications sont sur la page{' '}
            <Link to="/questions">Questions et réponses</Link>.
          </p>
          <ol className={styles.questionList}>
            {questions.map((q) => (
              <li key={q.id}>
                <Link to={`/?q=${q.id}`}>
                  <span>{q.id}.</span>
                  {q.question}
                </Link>
              </li>
            ))}
          </ol>
        </section>

        <nav className={styles.pager} aria-label="Autres thèmes">
          {prev ? <Link to={`/theme/${prev.id}`}>← {prev.label}</Link> : <Link to="/themes">← Tous les thèmes</Link>}
          {next ? <Link to={`/theme/${next.id}`}>{next.label} →</Link> : <Link to="/examens">Examens blancs →</Link>}
        </nav>
      </div>
    </main>
  );
}
