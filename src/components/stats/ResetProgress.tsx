import { useState } from 'react';
import styles from './stats.module.css';

/** Two-step reset so a stray click does not erase everything. */
export function ResetProgress({ onReset }: { onReset: () => void }) {
  const [confirming, setConfirming] = useState(false);
  if (!confirming) {
    return (
      <div className={styles.reset}>
        <button type="button" className={styles.btn} onClick={() => setConfirming(true)}>
          Réinitialiser la progression
        </button>
      </div>
    );
  }
  return (
    <div className={styles.reset} role="group" aria-label="Confirmer la réinitialisation">
      <span>Effacer toutes vos réponses, favoris et séries ?</span>
      <button
        type="button"
        className={`${styles.btn} ${styles.danger}`}
        onClick={() => {
          onReset();
          setConfirming(false);
        }}
      >
        Oui, tout effacer
      </button>
      <button type="button" className={styles.btn} onClick={() => setConfirming(false)}>
        Annuler
      </button>
    </div>
  );
}
