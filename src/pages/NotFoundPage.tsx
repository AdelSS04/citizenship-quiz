import { Link } from 'react-router';
import { PageHero } from '../components/layout/PageHero';

export function NotFoundPage() {
  return (
    <main>
      <PageHero title="Page introuvable" intro="Cette adresse n'existe pas ou a changé." />
      <div className="wrap" style={{ paddingTop: 24 }}>
        <Link to="/">← Retour au quiz</Link>
      </div>
    </main>
  );
}
