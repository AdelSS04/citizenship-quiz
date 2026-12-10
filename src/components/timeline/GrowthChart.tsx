import { PROVINCES } from '../../data/provinces';
import type { Province } from '../../data/types';
import styles from './timeline.module.css';

interface Step {
  year: number;
  joined: Province[];
  /** Everyone in Canada after this step, oldest first. */
  members: Province[];
}

/** "a, b et c" */
const listFr = (names: string[]) => (names.length < 2 ? names.join('') : `${names.slice(0, -1).join(', ')} et ${names[names.length - 1]}`);

/** Each year Canada grew, derived from the provinces' join dates. */
export function growthSteps(provinces: readonly Province[] = PROVINCES): Step[] {
  const years = [...new Set(provinces.map((p) => p.joined))].sort((a, b) => a - b);
  return years.map((year) => ({
    year,
    joined: provinces.filter((p) => p.joined === year),
    members: provinces.filter((p) => p.joined <= year).sort((a, b) => a.joined - b.joined),
  }));
}

export function GrowthChart() {
  const steps = growthSteps();
  return (
    <>
      <ol className={styles.growth}>
        {steps.map((s) => (
          <li key={s.year}>
            <b className={styles.when}>{s.year}</b>
            <span className={styles.squares} role="img" aria-label={`${s.members.length} provinces et territoires`}>
              {s.members.map((p) => (
                <i
                  key={p.name}
                  className={`${styles.sq} ${p.kind === 'territoire' ? styles.territory : ''} ${p.joined === s.year ? styles.fresh : ''}`}
                  title={p.name}
                />
              ))}
            </span>
            <span className={styles.growthLabel}>
              <b>+ {listFr(s.joined.map((p) => p.name))}</b> · {s.members.filter((p) => p.kind === 'province').length} provinces,{' '}
              {s.members.filter((p) => p.kind === 'territoire').length} territoires
            </span>
          </li>
        ))}
      </ol>
      <div className={styles.legendInline}>
        <span>
          <i className={styles.sq} /> province
        </span>
        <span>
          <i className={`${styles.sq} ${styles.territory}`} /> territoire
        </span>
        <span>
          <i className={`${styles.sq} ${styles.fresh}`} /> vient d'entrer
        </span>
      </div>
    </>
  );
}
