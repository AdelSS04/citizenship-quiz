import { faqWithCount, OFFICIAL_TEST_URL } from '../../data/examFaq';
import { QUESTIONS } from '../../data/questions';
import styles from './quiz.module.css';

/** Plain answers about the test; the same text is marked up as FAQPage in the page head. */
export function ExamFaq() {
  return (
    <section className={styles.faq} aria-labelledby="faq-title">
      <h2 id="faq-title">Questions fréquentes sur l'examen</h2>
      {faqWithCount(QUESTIONS.length).map((f) => (
        <div key={f.question}>
          <h3>{f.question}</h3>
          <p>{f.answer}</p>
        </div>
      ))}
      <p className={styles.faqSource}>
        Règles officielles : <a href={OFFICIAL_TEST_URL}>l'examen de citoyenneté sur Canada.ca</a>.
      </p>
    </section>
  );
}
