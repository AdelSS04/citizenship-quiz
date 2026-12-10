import { Link } from 'react-router';
import styles from './common.module.css';

export interface SectionLink {
  id: string;
  label: string;
  /** Link to another page instead of an anchor on this one. */
  to?: string;
}

/** Sticky row of links to the sections of a long page. */
export function SectionNav({ links, label }: { links: SectionLink[]; label: string }) {
  return (
    <nav className={styles.toc} aria-label={label}>
      {links.map((l) =>
        l.to ? (
          <Link key={l.id} to={l.to}>
            {l.label}
          </Link>
        ) : (
          <a key={l.id} href={`#${l.id}`}>
            {l.label}
          </a>
        ),
      )}
    </nav>
  );
}
