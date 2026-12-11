import { Link } from 'react-router';
import { provinceSlug } from '../data/provinceIndex';
import { PROVINCES } from '../data/provinces';
import type { Region } from '../data/types';
import { PageHero } from '../components/layout/PageHero';
import styles from '../components/pages/pages.module.css';

const REGIONS: Region[] = ['Atlantique', 'Canada central', 'Prairies', 'Côte Ouest', 'Nord'];

export function ProvincesPage() {
  return (
    <main>
      <PageHero
        title="Provinces et territoires"
        intro="Le Canada compte 10 provinces et 3 territoires, répartis en cinq régions. Pour chacun : la capitale, l'année d'entrée dans le Canada, les faits à retenir et les questions de l'examen."
      />
      <div className="wrap">
        {REGIONS.map((region) => (
          <section key={region} className={styles.section} aria-labelledby={`region-${region}`}>
            <h2 id={`region-${region}`}>{region === 'Nord' ? 'Le Nord' : region}</h2>
            <ul className={styles.grid}>
              {PROVINCES.filter((p) => p.region === region).map((p) => (
                <li key={p.name}>
                  <Link to={`/province/${provinceSlug(p)}`} className={styles.tile}>
                    <span className={styles.num}>{p.kind === 'province' ? 'PROVINCE' : 'TERRITOIRE'} · {p.joined}</span>
                    <h3>{p.name}</h3>
                    <p>Capitale : {p.capital}</p>
                    <p>{p.keyFacts}</p>
                    <span className={styles.tileFoot}>Voir la fiche →</span>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        ))}
        <p className={styles.links}>
          <Link to="/chronologie#provinces">L'entrée de chaque province dans le temps →</Link>
          <Link to="/theme/regions">Cours : économie et régions →</Link>
        </p>
      </div>
    </main>
  );
}
