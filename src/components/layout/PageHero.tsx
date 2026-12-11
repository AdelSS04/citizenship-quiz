import type { ReactNode } from 'react';
import { Crumbs } from './Crumbs';
import styles from './layout.module.css';

interface PageHeroProps {
  title: string;
  intro?: ReactNode;
  /** Extra content under the intro (stats, timeline band…). */
  children?: ReactNode;
}

/** Red banner at the top of each page. */
export function PageHero({ title, intro, children }: PageHeroProps) {
  return (
    <header className={styles.hero}>
      <div className="wrap">
        <Crumbs />
        <h1>{title}</h1>
        {intro && <p>{intro}</p>}
        {children}
      </div>
    </header>
  );
}
