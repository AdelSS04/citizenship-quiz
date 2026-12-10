import { Link } from 'react-router';
import { parseRefs } from '../../lib/text';
import styles from './common.module.css';

/** "nº 12, 15–17", each number opening that question in the quiz. */
export function QuestionRefs({ refs }: { refs?: string }) {
  if (!refs) return null;
  const parts = parseRefs(refs);
  return (
    <span className={styles.refs}>
      nº{' '}
      {parts.map((p, i) => (
        <span key={p.label}>
          {i > 0 && ', '}
          <Link to={`/?q=${p.id}`} title={`Ouvrir la question ${p.id} dans le quiz`}>
            {p.label}
          </Link>
        </span>
      ))}
    </span>
  );
}
