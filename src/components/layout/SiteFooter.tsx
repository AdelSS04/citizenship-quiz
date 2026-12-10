import { Link } from 'react-router';
import { AUTHOR, REPO_URL } from '../../seo/site';
import styles from './layout.module.css';

export { REPO_URL };
export const GUIDE_URL =
  'https://www.canada.ca/fr/immigration-refugies-citoyennete/organisation/publications-guides/decouvrir-canada.html';

const MONTHS = ['janvier', 'février', 'mars', 'avril', 'mai', 'juin', 'juillet', 'août', 'septembre', 'octobre', 'novembre', 'décembre'];
const [year, month, day] = __BUILD_DATE__.split('-').map(Number);
// Formatted by hand: the server and the browser must print the same text.
const UPDATED = `${day === 1 ? '1er' : day} ${MONTHS[month - 1]} ${year}`;

export function SiteFooter() {
  return (
    <footer className={`wrap ${styles.footer}`}>
      <p>
        <strong>Projet open source</strong> créé par <a href={AUTHOR.sameAs[0]}>{AUTHOR.name}</a>. Une erreur dans une
        question ? Signalez-la ou contribuez sur <a href={REPO_URL}>GitHub</a>.
      </p>
      <p>
        Questions tirées de la vidéo « 500 Questions Citoyenneté Canadienne 2026 », complétées et vérifiées avec le guide
        officiel <a href={GUIDE_URL}>Découvrir le Canada</a>. Votre progression reste dans ce navigateur : rien n'est
        envoyé ailleurs.
      </p>
      <p>
        <Link to="/">Quiz</Link> · <Link to="/revision">Fiche de révision</Link> · <Link to="/chronologie">Chronologie</Link> ·{' '}
        <Link to="/questions">Questions et réponses</Link> · Mis à jour le <time dateTime={__BUILD_DATE__}>{UPDATED}</time>
      </p>
    </footer>
  );
}
