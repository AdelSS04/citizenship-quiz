import { Link, useParams } from 'react-router';
import { getProvinceBySlug, provinceQuestionIds, provinceSlug } from '../data/provinceIndex';
import { PROVINCES } from '../data/provinces';
import { getQuestion } from '../data/questions';
import { PageHero } from '../components/layout/PageHero';
import { NotFoundPage } from './NotFoundPage';
import styles from '../components/pages/pages.module.css';

export function ProvincePage() {
  const province = getProvinceBySlug(useParams().slug ?? '');
  if (!province) return <NotFoundPage />;

  const questions = provinceQuestionIds(province).map((id) => getQuestion(id)!);
  const k = PROVINCES.indexOf(province);
  const prev = PROVINCES[k - 1];
  const next = PROVINCES[k + 1];
  const neighbours = PROVINCES.filter((p) => p.region === province.region && p !== province);

  return (
    <main>
      <PageHero title={province.name} intro={province.summary} />
      <div className="wrap">
        <div className={styles.figures}>
          <div>
            <b>{province.capital}</b>
            <span>capitale</span>
          </div>
          <div>
            <b>{province.joined}</b>
            <span>entrée dans le Canada</span>
          </div>
          <div>
            <b>{province.kind === 'province' ? 'Province' : 'Territoire'}</b>
            <span>
              région : {province.region}
              {province.regionNote ? ` (${province.regionNote})` : ''}
            </span>
          </div>
        </div>

        <section className={`${styles.section} ${styles.lesson}`}>
          <h2>À retenir pour l'examen</h2>
          <p>{province.keyFacts}.</p>
          {neighbours.length > 0 && (
            <p>
              Même région : {neighbours.map((p, i) => (
                <span key={p.name}>
                  {i > 0 && ', '}
                  <Link to={`/province/${provinceSlug(p)}`}>{p.name}</Link>
                </span>
              ))}
              .
            </p>
          )}
        </section>

        {questions.length > 0 && (
          <section className={styles.section} aria-labelledby="pq-title">
            <h2 id="pq-title">
              Questions sur {province.name} ({questions.length})
            </h2>
            <ol className={styles.questionList}>
              {questions.map((q) => (
                <li key={q.id}>
                  <Link to={`/?q=${q.id}`}>
                    <span>{q.id}.</span>
                    {q.question}
                  </Link>
                </li>
              ))}
            </ol>
          </section>
        )}

        <nav className={styles.pager} aria-label="Autres provinces et territoires">
          {prev ? <Link to={`/province/${provinceSlug(prev)}`}>← {prev.name}</Link> : <Link to="/provinces">← Toutes les provinces</Link>}
          {next ? <Link to={`/province/${provinceSlug(next)}`}>{next.name} →</Link> : <Link to="/provinces">Toutes les provinces →</Link>}
        </nav>
      </div>
    </main>
  );
}
