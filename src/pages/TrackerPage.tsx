import { useEffect, useId, useState } from 'react';
import { Link } from 'react-router';
import { APPLICATION_STEPS, PROCESSING_TIMES_URL, STATUS_URL } from '../data/applicationSteps';
import { daysBetween } from '../lib/residence';
import { PageHero } from '../components/layout/PageHero';
import styles from '../components/pages/pages.module.css';

const STORAGE_KEY = 'citizenship-quiz:tracker:v1';
type Tracker = Record<string, { done: boolean; date: string }>;

function load(): Tracker {
  try {
    const parsed: unknown = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? '{}');
    return parsed && typeof parsed === 'object' ? (parsed as Tracker) : {};
  } catch {
    return {};
  }
}

export function TrackerPage() {
  const ids = useId();
  const [tracker, setTracker] = useState<Tracker>({});
  const [loaded, setLoaded] = useState(false);

  // Read after hydration: the pre-rendered HTML shows every step unchecked.
  useEffect(() => {
    setTracker(load());
    setLoaded(true);
  }, []);
  useEffect(() => {
    if (!loaded) return;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(tracker));
    } catch {
      /* private mode: kept for this visit only */
    }
  }, [tracker, loaded]);

  const update = (id: string, patch: Partial<Tracker[string]>) =>
    setTracker((t) => ({ ...t, [id]: { ...{ done: false, date: '' }, ...t[id], ...patch } }));

  const doneCount = APPLICATION_STEPS.filter((s) => tracker[s.id]?.done).length;
  const next = APPLICATION_STEPS.find((s) => !tracker[s.id]?.done);
  const aor = tracker.aor?.date;
  const today = new Date().toISOString().slice(0, 10);

  return (
    <main>
      <PageHero
        title="Suivi de la demande de citoyenneté"
        intro="Les étapes d'une demande de citoyenneté pour adulte, de l'admissibilité au serment. Cochez celles que vous avez franchies et notez vos dates : elles restent dans ce navigateur."
      />
      <div className="wrap">
        <div className={styles.figures}>
          <div>
            <b>
              {doneCount} / {APPLICATION_STEPS.length}
            </b>
            <span>étapes franchies</span>
          </div>
          <div>
            <b>{next ? next.title : 'Terminé'}</b>
            <span>{next ? 'prochaine étape' : 'félicitations !'}</span>
          </div>
          {aor && aor <= today && (
            <div>
              <b>{daysBetween(aor, today)} j</b>
              <span>depuis l'accusé de réception</span>
            </div>
          )}
        </div>

        <ol className={styles.steps}>
          {APPLICATION_STEPS.map((step, k) => {
            const state = tracker[step.id];
            return (
              <li key={step.id} className={`${styles.step} ${state?.done ? styles.done : ''}`}>
                <input
                  id={`${ids}-${step.id}`}
                  type="checkbox"
                  checked={!!state?.done}
                  onChange={(e) => update(step.id, { done: e.target.checked })}
                />
                <div className={styles.stepBody}>
                  <label htmlFor={`${ids}-${step.id}`} className={styles.stepTitle}>
                    {k + 1}. {step.title}
                  </label>
                  <p>{step.text}</p>
                  <div className={styles.stepDate}>
                    <label>
                      Date :{' '}
                      <input type="date" value={state?.date ?? ''} onChange={(e) => update(step.id, { date: e.target.value })} />
                    </label>
                    {step.link && <Link to={step.link.to}>{step.link.label} →</Link>}
                  </div>
                </div>
              </li>
            );
          })}
        </ol>

        <section className={`${styles.section} ${styles.lesson}`}>
          <h2>Pendant l'attente</h2>
          <p>
            Ce suivi est un aide-mémoire : il n'est pas relié à IRCC. Pour l'état officiel de votre dossier, utilisez l'
            <a href={STATUS_URL}>outil de suivi de l'état des demandes</a>, et comparez votre attente aux{' '}
            <a href={PROCESSING_TIMES_URL}>délais de traitement publiés par IRCC</a>.
          </p>
          <p>
            Gardez votre adresse et votre courriel à jour auprès d'IRCC, et commencez à réviser sans attendre l'invitation :
            le préavis peut être court.
          </p>
          <p className={styles.links}>
            <Link to="/themes">Réviser par thème →</Link>
            <Link to="/examens">Faire un examen blanc →</Link>
          </p>
        </section>
      </div>
    </main>
  );
}
