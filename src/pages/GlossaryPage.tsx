import { useState } from 'react';
import { Link } from 'react-router';
import { GLOSSARY, GLOSSARY_CATEGORIES, type GlossaryCategory } from '../data/glossary';
import { matches } from '../lib/text';
import { PillButton } from '../components/common/PillButton';
import { SearchField } from '../components/common/SearchField';
import { PageHero } from '../components/layout/PageHero';
import styles from '../components/pages/pages.module.css';

export function GlossaryPage() {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<GlossaryCategory | null>(null);
  const shown = GLOSSARY.filter(
    (t) => (!category || t.category === category) && matches(`${t.term} ${t.en} ${t.definition}`, query),
  );

  return (
    <main>
      <PageHero
        title="Glossaire de la citoyenneté"
        intro={`${GLOSSARY.length} mots de la demande et de l'examen expliqués simplement, avec le terme anglais que vous verrez dans les lettres d'IRCC.`}
      />
      <div className="wrap">
        <div className={styles.section}>
          <SearchField value={query} onChange={setQuery} placeholder="Chercher un terme (ex. : présence)" label="Chercher dans le glossaire" />
          <div className={styles.filters}>
            <PillButton pressed={category === null} onClick={() => setCategory(null)}>
              Tous ({GLOSSARY.length})
            </PillButton>
            {GLOSSARY_CATEGORIES.map((c) => (
              <PillButton key={c.id} pressed={category === c.id} onClick={() => setCategory(c.id)}>
                {c.label}
              </PillButton>
            ))}
          </div>

          {GLOSSARY_CATEGORIES.map((c) => {
            const terms = shown.filter((t) => t.category === c.id);
            if (!terms.length) return null;
            return (
              <section key={c.id} className={styles.section} aria-labelledby={`cat-${c.id}`}>
                <h2 id={`cat-${c.id}`}>{c.label}</h2>
                <dl className={styles.terms}>
                  {terms.map((t) => (
                    <div key={t.term} className={styles.term} id={`terme-${t.term.toLowerCase().replace(/[^a-zà-ÿ0-9]+/g, '-')}`}>
                      <dt>
                        {t.term}
                        <span lang="en">{t.en}</span>
                      </dt>
                      <dd>
                        {t.definition}
                        {t.link && (
                          <>
                            {' '}
                            <Link to={t.link}>En savoir plus →</Link>
                          </>
                        )}
                      </dd>
                    </div>
                  ))}
                </dl>
              </section>
            );
          })}
          {!shown.length && <p className={styles.note}>Aucun terme ne correspond à « {query} ».</p>}
        </div>
      </div>
    </main>
  );
}
