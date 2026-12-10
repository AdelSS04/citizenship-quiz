import { useDeferredValue, useState } from 'react';
import { QUESTIONS } from '../data/questions';
import { REVISION_SECTIONS } from '../data/revision';
import { EXAM_PASS, EXAM_SIZE } from '../lib/pool';
import { HideAnswersContext } from '../components/common/RichText';
import { PillButton } from '../components/common/PillButton';
import { SearchField } from '../components/common/SearchField';
import { SectionNav } from '../components/common/SectionNav';
import { PageHero } from '../components/layout/PageHero';
import { MilestoneBand } from '../components/revision/MilestoneBand';
import { RevisionSectionView, sectionHits } from '../components/revision/RevisionSectionView';
import styles from '../components/revision/revision.module.css';

export function RevisionPage() {
  const [query, setQuery] = useState('');
  const [hidden, setHidden] = useState(false);
  // Toggling the mode remounts the sections so revealed answers are masked again.
  const [round, setRound] = useState(0);
  const deferred = useDeferredValue(query);
  const searching = deferred.trim() !== '';
  const visible = REVISION_SECTIONS.filter((s) => !searching || sectionHits(s, deferred) > 0);

  return (
    <main>
      <PageHero
        title="Fiche de révision"
        intro={`Tout ce qu'il faut retenir des ${QUESTIONS.length} questions, sans les doublons, classé par thème. Cliquez sur un nº pour vous exercer sur cette question. À l'examen : ${EXAM_SIZE} questions, il faut ${EXAM_PASS} bonnes réponses (75 %).`}
      >
        <MilestoneBand />
      </PageHero>

      <div className="wrap">
        <div className={styles.tools}>
          <SearchField
            value={query}
            onChange={setQuery}
            placeholder="Chercher un mot, une date, un nom (ex. : Vimy, 1867, Nunavut)…"
            label="Chercher dans la fiche"
          />
          <PillButton
            pressed={hidden}
            onClick={() => {
              setHidden((h) => !h);
              setRound((r) => r + 1);
            }}
          >
            {hidden ? 'Montrer les réponses' : 'Cacher les réponses'}
          </PillButton>
        </div>
        {hidden && <p className={styles.hint}>Les mots à retenir sont cachés : cliquez dessus pour vérifier votre réponse.</p>}

        <SectionNav
          label="Sections"
          links={[
            ...REVISION_SECTIONS.map((s) => ({ id: s.id, label: s.title })),
            { id: 'chronologie', label: 'Chronologie →', to: '/chronologie' },
          ]}
        />

        <HideAnswersContext.Provider value={hidden}>
          <div key={round}>
            {visible.map((s) => (
              <RevisionSectionView key={s.id} section={s} query={deferred} />
            ))}
          </div>
        </HideAnswersContext.Provider>
        {visible.length === 0 && <p className={styles.empty}>Rien ne correspond à « {query} ».</p>}
      </div>
    </main>
  );
}
