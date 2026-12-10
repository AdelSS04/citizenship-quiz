import type { QuizMode } from '../../lib/progress';
import styles from './quiz.module.css';

const MESSAGES: Record<QuizMode, string> = {
  all: 'Aucune question ne correspond à ces filtres.',
  new: 'Vous avez déjà vu toutes les questions de cette sélection.',
  wrong: "Vous n'avez aucune erreur à revoir pour l'instant. Bravo !",
  star: "Ajoutez des favoris avec l'étoile ☆ sur une question.",
  exam: 'Aucune question.',
};

export function EmptyState({ mode }: { mode: QuizMode }) {
  return (
    <div className={styles.empty}>
      <h2>Aucune question ici</h2>
      <p>{MESSAGES[mode]}</p>
    </div>
  );
}
