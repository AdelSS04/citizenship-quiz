import { SectionNav } from '../components/common/SectionNav';
import { PageHero } from '../components/layout/PageHero';
import { EraBand } from '../components/timeline/EraBand';
import { EraList } from '../components/timeline/EraList';
import { GrowthChart } from '../components/timeline/GrowthChart';
import { PeopleTable } from '../components/timeline/PeopleTable';
import { ProvinceCards } from '../components/timeline/ProvinceCards';
import styles from '../components/timeline/timeline.module.css';

export function TimelinePage() {
  return (
    <main>
      <PageHero
        title="Le Canada dans le temps"
        intro="Ce qui s'est passé, dans l'ordre : les grandes époques, qui a fait quoi et quand, puis chaque province et territoire. La bande ci-dessous est à l'échelle : chaque couleur occupe la place de sa durée réelle."
      >
        <EraBand />
      </PageHero>

      <div className="wrap">
        <SectionNav
          label="Sections"
          links={[
            { id: 'epoques', label: 'Les époques' },
            { id: 'croissance', label: 'Le pays grandit' },
            { id: 'personnages', label: 'Personnages' },
            { id: 'provinces', label: 'Provinces et territoires' },
            { id: 'fiche', label: 'Fiche de révision →', to: '/revision' },
          ]}
        />

        <section id="epoques" className={styles.section}>
          <h2>Les époques</h2>
          <p className={styles.intro}>
            Avant 1497, le territoire était habité depuis des milliers d'années par les peuples autochtones ; les Vikings ont
            visité Terre-Neuve vers l'an 1000 (L'Anse aux Meadows) sans s'y établir. Cliquez sur un nº pour vous exercer sur
            cette question.
          </p>
          <EraList />
        </section>

        <section id="croissance" className={styles.section}>
          <h2>Le pays grandit : 4 provinces en 1867, 13 provinces et territoires aujourd'hui</h2>
          <p className={styles.intro}>Chaque carré est une province, chaque rond un territoire. Le contour marque ceux qui viennent d'entrer.</p>
          <GrowthChart />
        </section>

        <section id="personnages" className={styles.section}>
          <h2>Personnages : qui a fait quoi, et quand</h2>
          <p className={styles.intro}>Classés par date. Tapez un nom, une date ou un mot pour filtrer.</p>
          <PeopleTable />
        </section>

        <section id="provinces" className={styles.section}>
          <h2>Provinces et territoires, dans l'ordre d'entrée</h2>
          <p className={styles.intro}>Pour chacun : la date d'entrée dans le Canada, la capitale, la région et l'essentiel à retenir.</p>
          <ProvinceCards />
        </section>
      </div>
    </main>
  );
}
