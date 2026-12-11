import { Link } from 'react-router';
import { GLOSSARY } from '../data/glossary';
import { QUESTIONS } from '../data/questions';
import { PageHero } from '../components/layout/PageHero';
import styles from '../components/pages/pages.module.css';

const TOOLS = [
  {
    to: '/calculateur-residence',
    tag: 'Règle des 1 095 jours',
    title: 'Calculatrice de résidence',
    text: "Vérifiez si vous avez assez de jours de présence effective au Canada et à quelle date vous pourrez faire votre demande.",
  },
  {
    to: '/suivi-demande',
    tag: 'Étape par étape',
    title: 'Suivi de la demande',
    text: "Cochez les étapes de votre demande, de l'envoi au serment, et notez vos dates.",
  },
  {
    to: '/glossaire',
    tag: `${GLOSSARY.length} termes`,
    title: 'Glossaire',
    text: "Les mots de la demande et de l'examen expliqués simplement, avec l'équivalent anglais des lettres d'IRCC.",
  },
  {
    to: '/provinces',
    tag: '10 provinces, 3 territoires',
    title: 'Provinces et territoires',
    text: "Capitale, entrée dans la Confédération, faits clés et questions de l'examen pour chacun.",
  },
  {
    to: '/questions',
    tag: `${QUESTIONS.length} questions`,
    title: 'Questions et réponses',
    text: 'Toute la banque de questions avec la bonne réponse et son explication, sur une page.',
  },
];

export function ToolsPage() {
  return (
    <main>
      <PageHero
        title="Outils pour la citoyenneté"
        intro="Au-delà de l'examen : vérifiez votre admissibilité, suivez votre demande et comprenez le vocabulaire. Sans compte : ce que vous saisissez reste dans votre navigateur."
      />
      <div className="wrap">
        <section className={styles.section}>
          <ul className={styles.grid}>
            {TOOLS.map((t) => (
              <li key={t.to}>
                <Link to={t.to} className={styles.tile}>
                  <span className={styles.badge}>{t.tag}</span>
                  <h2 style={{ fontSize: 19 }}>{t.title}</h2>
                  <p>{t.text}</p>
                  <span className={styles.tileFoot}>Ouvrir →</span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </main>
  );
}
