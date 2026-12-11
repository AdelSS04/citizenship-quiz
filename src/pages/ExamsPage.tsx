import { Link } from 'react-router';
import { EXAM_COUNT } from '../data/exams';
import { useProgress } from '../hooks/ProgressContext';
import { EXAM_MINUTES, EXAM_PASS, EXAM_SIZE } from '../lib/pool';
import { bestExamScores } from '../lib/progress';
import { PageHero } from '../components/layout/PageHero';
import styles from '../components/pages/pages.module.css';

export function ExamsPage() {
  const { progress } = useProgress();
  const best = bestExamScores(progress.sessions);
  const passed = [...best.values()].filter((v) => v >= EXAM_PASS).length;

  return (
    <main>
      <PageHero
        title="Examens blancs de citoyenneté"
        intro={`${EXAM_COUNT} examens de ${EXAM_SIZE} questions en ${EXAM_MINUTES} minutes, comme l'examen officiel. Il faut ${EXAM_PASS} bonnes réponses pour réussir ; la correction complète s'affiche à la fin.`}
      />
      <div className="wrap">
        <div className={styles.figures}>
          <div>
            <b>{EXAM_SIZE}</b>
            <span>questions par examen</span>
          </div>
          <div>
            <b>{EXAM_MINUTES} min</b>
            <span>pour répondre</span>
          </div>
          <div>
            <b>
              {EXAM_PASS} / {EXAM_SIZE}
            </b>
            <span>pour réussir (75 %)</span>
          </div>
          <div>
            <b>
              {passed} / {EXAM_COUNT}
            </b>
            <span>examens réussis sur cet appareil</span>
          </div>
        </div>

        <section className={styles.section} aria-labelledby="exams-title">
          <h2 id="exams-title">Choisir un examen</h2>
          <p className={styles.lead}>
            Chaque examen a ses propres questions, tirées des six thèmes. Faites-les dans l'ordre que vous voulez : votre
            meilleur score reste affiché ici.
          </p>
          <ol className={`${styles.grid} ${styles.small}`}>
            {Array.from({ length: EXAM_COUNT }, (_, k) => {
              const n = k + 1;
              const score = best.get(n);
              return (
                <li key={n}>
                  <Link to={`/examen/${n}`} className={styles.tile}>
                    <span className={styles.num}>EXAMEN {String(n).padStart(2, '0')}</span>
                    {score === undefined ? (
                      <span className={styles.badge}>À faire</span>
                    ) : (
                      <span className={`${styles.badge} ${score >= EXAM_PASS ? styles.ok : ''}`}>
                        Meilleur : {score} / {EXAM_SIZE}
                      </span>
                    )}
                    <span className={styles.tileFoot}>Commencer →</span>
                  </Link>
                </li>
              );
            })}
          </ol>
        </section>

        <section className={styles.callout}>
          <div>
            <h2>Pas encore prêt ?</h2>
            <p>Révisez d'abord thème par thème, avec un cours court et les explications.</p>
          </div>
          <Link to="/themes" className={styles.button}>
            Cours par thème
          </Link>
        </section>
      </div>
    </main>
  );
}
