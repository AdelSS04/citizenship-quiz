import { MILESTONES } from '../../data/eras';
import styles from './revision.module.css';

const FIRST = MILESTONES[0].year;
const LAST = MILESTONES[MILESTONES.length - 1].year;

/** Key dates on a line at true scale, labels alternating above and below. */
export function MilestoneBand() {
  return (
    <div className={styles.bandScroll}>
      <div className={styles.band} role="img" aria-label={`Frise des grandes dates de ${FIRST} à ${LAST}`}>
        <div className={styles.axis} />
        {MILESTONES.map((m, i) => (
          <div
            key={m.year}
            className={`${styles.mark} ${i % 2 ? styles.dn : styles.up}`}
            style={{ left: `${7 + ((m.year - FIRST) / (LAST - FIRST)) * 86}%` }}
          >
            <b>{m.year}</b>
            {m.label}
          </div>
        ))}
      </div>
    </div>
  );
}
