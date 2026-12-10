import { ERAS } from '../../data/eras';
import type { Era } from '../../data/types';
import styles from './timeline.module.css';

const NOW = new Date().getFullYear();
const START = ERAS[0].from;
const endOf = (era: Era) => era.to ?? NOW;
const pct = (year: number) => ((year - START) / (NOW - START)) * 100;
const TICKS = [...ERAS.map((e) => e.from), NOW];

export const yearsLabel = (era: Era) => `${era.from}–${era.to ?? "aujourd'hui"}`;

/** The six eras at true scale, with year ticks and a legend linking to each era. */
export function EraBand() {
  return (
    <>
      <div className={styles.band} role="img" aria-label={`Les six époques de l'histoire du Canada, de ${START} à aujourd'hui, à l'échelle`}>
        {ERAS.map((e) => (
          <a
            key={e.id}
            href={`#${e.id}`}
            title={`${e.name}, ${yearsLabel(e)}`}
            style={{ width: `${pct(endOf(e)) - pct(e.from)}%`, background: `var(--${e.color})` }}
            tabIndex={-1}
          />
        ))}
      </div>
      <div className={styles.ticks} aria-hidden="true">
        {TICKS.map((y) => (
          <span key={y} style={{ left: `${pct(y)}%` }}>
            {y === NOW ? 'auj.' : y}
          </span>
        ))}
      </div>
      <div className={styles.legend}>
        {ERAS.map((e) => (
          <a key={e.id} href={`#${e.id}`}>
            <i style={{ background: `var(--${e.color})` }} />
            <span>
              <b>{e.name}</b>
              {yearsLabel(e)}
            </span>
          </a>
        ))}
      </div>
    </>
  );
}
