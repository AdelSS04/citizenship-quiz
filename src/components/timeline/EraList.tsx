import type { CSSProperties } from 'react';
import { ERAS } from '../../data/eras';
import { QuestionRefs } from '../common/QuestionRefs';
import { yearsLabel } from './EraBand';
import styles from './timeline.module.css';

export function EraList() {
  return (
    <div className={styles.eras}>
      {ERAS.map((era) => (
        <article key={era.id} id={era.id} className={styles.era} style={{ '--c': `var(--${era.color})` } as CSSProperties}>
          <div>
            <h3>{era.name}</h3>
            <div className={styles.years}>{yearsLabel(era)}</div>
            <p>{era.text}</p>
          </div>
          <ol className={styles.events}>
            {era.events.map((ev) => (
              <li key={`${ev.when}-${ev.text}`}>
                <b>{ev.when}</b>
                <span>
                  {ev.text} <QuestionRefs refs={ev.refs} />
                </span>
              </li>
            ))}
          </ol>
        </article>
      ))}
    </div>
  );
}
