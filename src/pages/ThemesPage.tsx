import { Link } from 'react-router';
import { getLesson } from '../data/lessons';
import { countByTheme, QUESTIONS } from '../data/questions';
import { THEMES } from '../data/themes';
import { useProgress } from '../hooks/ProgressContext';
import { totals } from '../lib/progress';
import { PageHero } from '../components/layout/PageHero';
import styles from '../components/pages/pages.module.css';

export function ThemesPage() {
  const { progress } = useProgress();
  return (
    <main>
      <PageHero
        title="Cours par thème"
        intro="L'examen couvre six grands thèmes. Lisez le cours de chacun, puis entraînez-vous sur ses questions : les explications s'affichent après chaque réponse."
      />
      <div className="wrap">
        <section className={styles.section}>
          <ol className={styles.grid}>
            {THEMES.map((t, k) => {
              const ids = QUESTIONS.filter((q) => q.theme === t.id).map((q) => q.id);
              const { mastered } = totals(progress, ids);
              return (
                <li key={t.id}>
                  <Link to={`/theme/${t.id}`} className={styles.tile}>
                    <span className={styles.num}>THÈME {k + 1}</span>
                    <h2 style={{ fontSize: 19 }}>{t.label}</h2>
                    <p>{getLesson(t.id).intro}</p>
                    <span className={`${styles.badge} ${mastered === ids.length ? styles.ok : ''}`}>
                      {mastered} / {countByTheme(t.id)} maîtrisées
                    </span>
                    <span className={styles.tileFoot}>Lire le cours et s'entraîner →</span>
                  </Link>
                </li>
              );
            })}
          </ol>
        </section>

        <section className={styles.callout}>
          <div>
            <h2>Prêt à vous tester ?</h2>
            <p>Les examens blancs mélangent tous les thèmes, comme l'examen officiel.</p>
          </div>
          <Link to="/examens" className={styles.button}>
            Voir les examens blancs
          </Link>
        </section>
      </div>
    </main>
  );
}
