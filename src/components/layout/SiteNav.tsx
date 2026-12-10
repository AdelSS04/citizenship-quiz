import { Link, NavLink } from 'react-router';
import { MapleLeaf } from './MapleLeaf';
import styles from './layout.module.css';

const LINKS = [
  { to: '/', label: 'Quiz', short: 'Quiz', end: true },
  { to: '/revision', label: 'Fiche de révision', short: 'Fiche', end: false },
  { to: '/chronologie', label: 'Le Canada dans le temps', short: 'Chronologie', end: false },
];

export function SiteNav() {
  return (
    <nav className={styles.nav} aria-label="Navigation principale">
      <div className={`wrap ${styles.navInner}`}>
        <Link to="/" className={styles.brand}>
          <MapleLeaf />
          <span>Citoyenneté canadienne</span>
        </Link>
        <ul className={styles.links}>
          {LINKS.map((l) => (
            <li key={l.to}>
              <NavLink to={l.to} end={l.end} className={({ isActive }) => `${styles.link} ${isActive ? styles.active : ''}`}>
                <span className={styles.full}>{l.label}</span>
                <span className={styles.short}>{l.short}</span>
              </NavLink>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
}
