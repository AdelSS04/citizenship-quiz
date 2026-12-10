import { Link, useLocation } from 'react-router';
import { breadcrumbOf, routeMeta } from '../../seo/site';
import styles from './layout.module.css';

/** "Quiz › Thèmes › Histoire" above a nested page's title (the JSON-LD BreadcrumbList says the same). */
export function Crumbs() {
  const route = routeMeta(useLocation().pathname);
  if (!route?.parent) return null;
  const chain = breadcrumbOf(route);
  return (
    <nav aria-label="Fil d'Ariane" className={styles.crumbs}>
      {chain.slice(0, -1).map((r) => (
        <span key={r.path}>
          <Link to={r.path}>{r.label}</Link> ›{' '}
        </span>
      ))}
      <span aria-current="page">{route.label}</span>
    </nav>
  );
}
