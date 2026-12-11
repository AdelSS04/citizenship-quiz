import { Link } from 'react-router';
import styles from './quiz.module.css';

export function StudyLinks({ total }: { total: number }) {
  return (
    <section className={styles.study} aria-labelledby="study-title">
      <div>
        <h2 id="study-title">Réviser autrement</h2>
        <p>
          Un cours court par thème, des examens blancs chronométrés, tous les faits à retenir des {total} questions sur
          une page, et l'histoire dans l'ordre : les époques, les personnages et chaque province.
        </p>
      </div>
      <div className={styles.studyLinks}>
        <Link to="/themes">Cours par thème →</Link>
        <Link to="/examens">Examens blancs →</Link>
        <Link to="/revision">Fiche de révision →</Link>
        <Link to="/chronologie">Le Canada dans le temps →</Link>
        <Link to="/questions">Questions et réponses →</Link>
        <Link to="/calculateur-residence">Calculatrice des 1 095 jours →</Link>
      </div>
    </section>
  );
}
