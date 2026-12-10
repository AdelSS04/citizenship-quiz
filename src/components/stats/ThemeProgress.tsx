import type { CSSProperties } from 'react';
import { QUESTIONS } from '../../data/questions';
import { THEMES } from '../../data/themes';
import { totals, type Progress } from '../../lib/progress';
import styles from './stats.module.css';

export function ThemeProgress({ progress }: { progress: Progress }) {
  return (
    <section className={styles.section} aria-labelledby="themes-title">
      <h2 id="themes-title">Progression par thème</h2>
      <div className={styles.themes}>
        {THEMES.map((theme) => {
          const ids = QUESTIONS.filter((q) => q.theme === theme.id).map((q) => q.id);
          const t = totals(progress, ids);
          const pct = (n: number) => `${(n / ids.length) * 100}%`;
          return (
            <div key={theme.id} className={styles.row}>
              <span>{theme.label}</span>
              <div
                className={styles.track}
                role="img"
                aria-label={`${t.mastered} maîtrisées, ${t.toReview} ratées sur ${ids.length}`}
              >
                <i className={styles.mastered} style={{ width: pct(t.mastered) }} />
                <i className={styles.missed} style={{ width: pct(t.toReview) }} />
              </div>
              <span className={styles.num}>
                {t.mastered} / {ids.length}
              </span>
            </div>
          );
        })}
      </div>
      <div className={styles.legend}>
        <span style={{ '--c': 'var(--ok)' } as CSSProperties}>Maîtrisée (réussie à la dernière tentative)</span>
        <span style={{ '--c': 'var(--red)' } as CSSProperties}>Ratée à la dernière tentative</span>
        <span style={{ '--c': 'var(--line)' } as CSSProperties}>Jamais vue</span>
      </div>
    </section>
  );
}
