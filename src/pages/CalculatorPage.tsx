import { useId, useState } from 'react';
import { Link } from 'react-router';
import { ELIGIBILITY_URL, OFFICIAL_CALCULATOR_URL } from '../data/applicationSteps';
import { computeResidence, isIsoDate, MAX_PRE_PR_CREDIT, REQUIRED_DAYS } from '../lib/residence';
import { PageHero } from '../components/layout/PageHero';
import styles from '../components/pages/pages.module.css';

const MONTHS = ['janvier', 'février', 'mars', 'avril', 'mai', 'juin', 'juillet', 'août', 'septembre', 'octobre', 'novembre', 'décembre'];
const formatDate = (iso: string) => {
  const [y, m, d] = iso.split('-').map(Number);
  return `${d === 1 ? '1er' : d} ${MONTHS[m - 1]} ${y}`;
};
const formatDays = (n: number) => n.toLocaleString('fr-CA');
const toCount = (value: string) => Math.max(0, Math.floor(Number(value) || 0));

export function CalculatorPage() {
  const ids = useId();
  const [prDate, setPrDate] = useState('');
  const [applicationDate, setApplicationDate] = useState('');
  const [absences, setAbsences] = useState('');
  const [prePr, setPrePr] = useState('');

  const today = new Date().toISOString().slice(0, 10);
  const appDate = isIsoDate(applicationDate) ? applicationDate : today;
  const result = isIsoDate(prDate)
    ? computeResidence({ prDate, applicationDate: appDate, absenceDays: toCount(absences), prePrDays: toCount(prePr) })
    : null;

  return (
    <main>
      <PageHero
        title="Calculatrice des 1 095 jours"
        intro="Pour demander la citoyenneté, il faut avoir été présent au Canada au moins 1 095 jours pendant les cinq ans qui précèdent la demande. Estimez vos jours en quelques secondes : le calcul se fait dans votre navigateur, rien n'est envoyé."
      />
      <div className="wrap">
        <div className={styles.figures}>
          <div>
            <b>{formatDays(REQUIRED_DAYS)}</b>
            <span>jours de présence exigés</span>
          </div>
          <div>
            <b>5 ans</b>
            <span>avant la date de la demande</span>
          </div>
          <div>
            <b>½ jour</b>
            <span>par jour avant la RP, {MAX_PRE_PR_CREDIT} au plus</span>
          </div>
        </div>

        <div className={styles.columns}>
          <form className={styles.panel} onSubmit={(e) => e.preventDefault()} aria-labelledby={`${ids}-form`}>
            <h2 id={`${ids}-form`}>Vos dates</h2>
            <div className={styles.field}>
              <label htmlFor={`${ids}-pr`}>Date de résidence permanente</label>
              <input id={`${ids}-pr`} type="date" value={prDate} onChange={(e) => setPrDate(e.target.value)} />
              <small>Celle de votre confirmation de résidence permanente.</small>
            </div>
            <div className={styles.field}>
              <label htmlFor={`${ids}-app`}>Date prévue de la demande (facultatif)</label>
              <input id={`${ids}-app`} type="date" value={applicationDate} onChange={(e) => setApplicationDate(e.target.value)} />
              <small>Vide : le calcul se fait à la date d'aujourd'hui.</small>
            </div>
            <div className={styles.field}>
              <label htmlFor={`${ids}-abs`}>Jours hors du Canada depuis la RP</label>
              <input id={`${ids}-abs`} type="number" min={0} inputMode="numeric" value={absences} onChange={(e) => setAbsences(e.target.value)} />
              <small>Total de vos voyages dans les cinq dernières années. Les jours de départ et de retour comptent comme des jours au Canada.</small>
            </div>
            <div className={styles.field}>
              <label htmlFor={`${ids}-pre`}>Jours au Canada avant la RP (facultatif)</label>
              <input id={`${ids}-pre`} type="number" min={0} inputMode="numeric" value={prePr} onChange={(e) => setPrePr(e.target.value)} />
              <small>Comme étudiant, travailleur, visiteur ou personne protégée, juste avant votre RP.</small>
            </div>
          </form>

          <section className={styles.panel} aria-live="polite" aria-labelledby={`${ids}-result`}>
            <h2 id={`${ids}-result`}>Votre estimation</h2>
            {!result ? (
              <p className={styles.note}>Entrez votre date de résidence permanente pour voir le résultat.</p>
            ) : (
              <>
                <p className={`${styles.verdict} ${result.eligible ? styles.ok : styles.ko}`}>
                  {result.eligible
                    ? `Admissible au ${formatDate(appDate)}`
                    : `Il manque ${formatDays(result.missing)} jours`}
                </p>
                <div className={styles.meter} role="img" aria-label={`${result.total} jours sur ${REQUIRED_DAYS}`}>
                  <i style={{ width: `${Math.min(100, (result.total / REQUIRED_DAYS) * 100)}%` }} />
                </div>
                <p className={styles.note}>
                  Période examinée : du {formatDate(result.windowStart)} au {formatDate(appDate)}.
                </p>
                <dl className={styles.breakdown}>
                  <dt>Jours comme résident permanent</dt>
                  <dd>{formatDays(result.prDays)}</dd>
                  <dt>Crédit pour le temps avant la RP</dt>
                  <dd>{formatDays(result.prePrCredit)}</dd>
                  <dt>Total</dt>
                  <dd>
                    {formatDays(result.total)} / {formatDays(REQUIRED_DAYS)}
                  </dd>
                </dl>
                {!result.eligible && (
                  <p>
                    {result.eligibleOn
                      ? `Sans autre voyage, vous atteindrez ${formatDays(REQUIRED_DAYS)} jours le ${formatDate(result.eligibleOn)}.`
                      : 'Vérifiez vos dates : la résidence permanente doit précéder la date de la demande.'}
                  </p>
                )}
              </>
            )}
            <p className={styles.note}>
              Estimation indicative. Avant d'envoyer votre demande, faites le calcul officiel avec la{' '}
              <a href={OFFICIAL_CALCULATOR_URL}>calculatrice de présence physique d'IRCC</a>.
            </p>
          </section>
        </div>

        <section className={`${styles.section} ${styles.lesson}`} aria-labelledby={`${ids}-rules`}>
          <h2 id={`${ids}-rules`}>Comment se calcule la présence effective ?</h2>
          <p>
            <b>Une fenêtre de cinq ans.</b> Seuls comptent les jours des cinq années (1 825 jours) qui précèdent la date
            de la demande.
          </p>
          <p>
            <b>Un jour entier comme résident permanent.</b> Chaque jour passé au Canada après la résidence permanente
            compte pour un jour.
          </p>
          <p>
            <b>Un demi-jour avant la résidence permanente.</b> Chaque jour passé au Canada comme résident temporaire ou
            personne protégée compte pour une demi-journée, jusqu'à {MAX_PRE_PR_CREDIT} jours de crédit.
          </p>
          <p>
            <b>Les absences se soustraient.</b> Les jours passés hors du Canada ne comptent pas, même un court voyage aux
            États-Unis. Le jour du départ et celui du retour comptent comme des jours au Canada.
          </p>
          <p>
            Il faut aussi avoir produit ses déclarations de revenus pour trois des cinq années et, entre 18 et 54 ans,
            réussir l'examen et prouver son niveau de français ou d'anglais. Détails sur la{' '}
            <a href={ELIGIBILITY_URL}>page d'admissibilité d'IRCC</a>.
          </p>
          <p className={styles.links}>
            <Link to="/suivi-demande">Suivre les étapes de la demande →</Link>
            <Link to="/glossaire">Glossaire →</Link>
          </p>
        </section>
      </div>
    </main>
  );
}
