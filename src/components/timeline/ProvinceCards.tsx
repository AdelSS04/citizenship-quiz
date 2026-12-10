import type { CSSProperties } from 'react';
import { PROVINCES } from '../../data/provinces';
import styles from './timeline.module.css';

/** Provinces and territories in the order they joined, coloured by era. */
export function ProvinceCards() {
  const ordered = PROVINCES.slice().sort((a, b) => a.joined - b.joined);
  return (
    <div className={styles.provinces}>
      {ordered.map((p) => (
        <article key={p.name} className={styles.province} style={{ '--c': `var(--${p.color})` } as CSSProperties}>
          <h3>{p.name}</h3>
          <div className={styles.meta}>
            <span>
              Entrée : <b>{p.joined}</b>
            </span>
            <span>
              Capitale : <b>{p.capital}</b>
            </span>
            <span>
              {p.region}
              {p.regionNote ? ` (${p.regionNote})` : ''}
            </span>
          </div>
          <p>{p.summary}</p>
        </article>
      ))}
    </div>
  );
}
