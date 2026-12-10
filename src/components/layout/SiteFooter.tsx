import styles from './layout.module.css';

export const REPO_URL = 'https://github.com/AdelSS04/citizenship-quiz';
export const GUIDE_URL =
  'https://www.canada.ca/fr/immigration-refugies-citoyennete/organisation/publications-guides/decouvrir-canada.html';

export function SiteFooter() {
  return (
    <footer className={`wrap ${styles.footer}`}>
      <p>
        <strong>Projet open source.</strong> Une erreur dans une question ? Signalez-la ou contribuez sur{' '}
        <a href={REPO_URL}>GitHub</a>.
      </p>
      <p>
        Questions tirées de la vidéo « 500 Questions Citoyenneté Canadienne 2026 », complétées et vérifiées avec le guide
        officiel <a href={GUIDE_URL}>Découvrir le Canada</a>. Votre progression reste dans ce navigateur : rien n'est
        envoyé ailleurs.
      </p>
    </footer>
  );
}
