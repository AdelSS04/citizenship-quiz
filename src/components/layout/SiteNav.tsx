import { Link, NavLink, useLocation } from 'react-router';
import { MapleLeaf } from './MapleLeaf';
import styles from './layout.module.css';

const LINKS = [
  { to: '/', label: 'Quiz', short: 'Quiz', end: true },
  { to: '/themes', label: 'Thèmes', short: 'Thèmes', end: false, also: '/theme/' },
  { to: '/examens', label: 'Examens blancs', short: 'Examens', end: false, also: '/examen/' },
  { to: '/revision', label: 'Fiche de révision', short: 'Fiche', end: false },
  { to: '/chronologie', label: 'Chronologie', short: 'Dates', end: false },
  { to: '/outils', label: 'Outils', short: 'Outils', end: false, also: '/province' },
];

/** Tools and province pages count as "Outils"; a theme or exam page as its hub. */
const TOOL_PATHS = ['/calculateur-residence', '/suivi-demande', '/glossaire'];

export function SiteNav() {
  const { pathname } = useLocation();
  const isOn = (l: (typeof LINKS)[number], isActive: boolean) =>
    isActive || (!!l.also && pathname.startsWith(l.also)) || (l.to === '/outils' && TOOL_PATHS.includes(pathname));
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
              <NavLink to={l.to} end={l.end} className={({ isActive }) => `${styles.link} ${isOn(l, isActive) ? styles.active : ''}`}>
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
