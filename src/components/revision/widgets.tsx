import type { ReactNode } from 'react';
import { KEY_DATES } from '../../data/dates';
import { HOLIDAYS } from '../../data/holidays';
import { PEOPLE } from '../../data/people';
import { PROVINCES } from '../../data/provinces';
import type { RevisionWidget } from '../../data/types';
import { matches } from '../../lib/text';
import { QuestionRefs } from '../common/QuestionRefs';
import { RichText } from '../common/RichText';
import styles from './revision.module.css';

/** How many rows of a widget match the search. */
export function widgetRows(widget: RevisionWidget, query: string): number {
  return rowsOf(widget).filter((r) => matches(r.search, query)).length;
}

interface Row {
  key: string;
  search: string;
  cells: ReactNode[];
}

function rowsOf(widget: RevisionWidget): Row[] {
  switch (widget) {
    case 'people':
      return PEOPLE.filter((p) => p.sheet).map((p) => ({
        key: `${p.year}-${p.name}`,
        search: `${p.when} ${p.name} ${p.did} ${p.refs ?? ''}`,
        cells: [
          <span className={styles.when}>{p.when}</span>,
          <b>{p.name}</b>,
          <>
            {p.did} <QuestionRefs refs={p.refs} />
          </>,
        ],
      }));
    case 'dates':
      return KEY_DATES.map((d) => ({
        key: `${d.when}-${d.text}`,
        search: `${d.when} ${d.text} ${d.refs ?? ''}`,
        cells: [
          <span className={styles.when}>{d.when}</span>,
          <>
            <RichText text={d.text} /> <QuestionRefs refs={d.refs} />
          </>,
        ],
      }));
    case 'holidays':
      return HOLIDAYS.map((h) => ({
        key: h.name,
        search: `${h.date} ${h.name}`,
        cells: [<span className={styles.when}>{h.date}</span>, h.name],
      }));
    case 'provinces':
      return PROVINCES.map((p) => ({
        key: p.name,
        search: `${p.name} ${p.capital} ${p.region} ${p.regionNote ?? ''} ${p.keyFacts}`,
        cells: [
          <b>{p.name}</b>,
          <RichText text={`**${p.capital}**`} />,
          `${p.region}${p.regionNote ? ` (${p.regionNote})` : ''}`,
          p.keyFacts,
        ],
      }));
  }
}

const HEADERS: Record<RevisionWidget, string[]> = {
  people: ['Quand', 'Qui', "Ce qu'il faut retenir"],
  dates: ['Date', 'Événement'],
  holidays: ['Date', 'Fête'],
  provinces: ['Province ou territoire', 'Capitale', 'Région', 'À retenir'],
};

const CAPTIONS: Record<RevisionWidget, string> = {
  people: 'Personnages',
  dates: 'Dates clés, dans l’ordre',
  holidays: 'Jours fériés et fêtes',
  provinces: 'Provinces, territoires et capitales',
};

export function Widget({ widget, query }: { widget: RevisionWidget; query: string }) {
  const rows = rowsOf(widget).filter((r) => matches(r.search, query));
  if (rows.length === 0) return null;
  return (
    <>
      <h3>{CAPTIONS[widget]}</h3>
      <table className={`${styles.table} ${styles.stack}`}>
        <thead>
          <tr>
            {HEADERS[widget].map((h) => (
              <th key={h}>{h}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((r) => (
            <tr key={r.key}>
              {r.cells.map((c, i) => (
                <td key={i}>{c}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </>
  );
}
