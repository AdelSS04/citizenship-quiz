import { useDeferredValue, useState } from 'react';
import { PEOPLE } from '../../data/people';
import { matches } from '../../lib/text';
import { QuestionRefs } from '../common/QuestionRefs';
import { SearchField } from '../common/SearchField';
import styles from './timeline.module.css';

export function PeopleTable() {
  const [query, setQuery] = useState('');
  const deferred = useDeferredValue(query);
  const rows = PEOPLE.filter((p) => matches(`${p.when} ${p.name} ${p.did}`, deferred));
  return (
    <>
      <div className={styles.search}>
        <SearchField value={query} onChange={setQuery} placeholder="Filtrer : Champlain, 1867, insuline…" label="Filtrer les personnages" />
      </div>
      {rows.length === 0 ? (
        <p className={styles.empty}>Aucun personnage pour cette recherche.</p>
      ) : (
        <table className={styles.table}>
          <thead>
            <tr>
              <th>Quand</th>
              <th>Qui</th>
              <th>Ce qu'il a fait</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((p) => (
              <tr key={`${p.year}-${p.name}`}>
                <td className={styles.when}>{p.when}</td>
                <td>
                  <b>{p.name}</b>
                </td>
                <td>
                  {p.did} <QuestionRefs refs={p.refs} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </>
  );
}
