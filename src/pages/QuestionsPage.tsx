import { Link } from 'react-router';
import { QUESTIONS } from '../data/questions';
import { THEMES } from '../data/themes';
import { GUIDE_URL } from '../components/layout/SiteFooter';
import { PageHero } from '../components/layout/PageHero';
import { SectionNav } from '../components/common/SectionNav';
import styles from '../components/questions/questions.module.css';

const LETTERS = ['A', 'B', 'C', 'D'];

/** Every question with its answer and explanation, as plain text: the page search engines and AI assistants can read. */
export function QuestionsPage() {
  return (
    <main>
      <PageHero
        title="Questions et réponses de l'examen de citoyenneté"
        intro={`Les ${QUESTIONS.length} questions du quiz avec la bonne réponse et son explication, classées en ${THEMES.length} thèmes. Pour vous exercer en cachant les réponses, cliquez sur le nº d'une question.`}
      />
      <div className="wrap">
        <SectionNav label="Thèmes" links={THEMES.map((t) => ({ id: t.id, label: t.short }))} />
        {THEMES.map((t) => {
          const list = QUESTIONS.filter((q) => q.theme === t.id);
          return (
            <section key={t.id} id={t.id} className={styles.section} aria-labelledby={`${t.id}-title`}>
              <h2 id={`${t.id}-title`}>
                {t.label} <span className={styles.count}>{list.length} questions</span>
              </h2>
              <ol className={styles.list}>
                {list.map((q) => (
                  <li key={q.id} id={`q-${q.id}`} className={styles.item}>
                    <h3>
                      <Link to={`/?q=${q.id}`} className={styles.num} aria-label={`S'exercer sur la question ${q.id}`}>
                        {q.id}
                      </Link>{' '}
                      {q.question}
                    </h3>
                    <p className={styles.answer}>
                      <strong>Réponse : {q.options[q.answer]}</strong>
                    </p>
                    <p className={styles.explanation}>{q.explanation}</p>
                    <p className={styles.options}>
                      Choix proposés : {q.options.map((o, i) => `${LETTERS[i]}. ${o}`).join(' · ')}
                    </p>
                  </li>
                ))}
              </ol>
            </section>
          );
        })}
        <p className={styles.source}>
          Source : guide officiel <a href={GUIDE_URL}>Découvrir le Canada</a> (Immigration, Réfugiés et Citoyenneté Canada).
        </p>
      </div>
    </main>
  );
}
