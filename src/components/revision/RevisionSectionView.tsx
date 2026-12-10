import type { Fact, RevisionBlock, RevisionSection } from '../../data/types';
import { matches, stripMarks } from '../../lib/text';
import { QuestionRefs } from '../common/QuestionRefs';
import { RichText } from '../common/RichText';
import { Widget, widgetRows } from './widgets';
import styles from './revision.module.css';

const factMatches = (f: Fact, query: string) => matches(`${stripMarks(f.text)} ${f.refs ?? ''}`, query);

/** Number of facts, table rows and widget rows of a block that match the search. */
export function blockHits(block: RevisionBlock, query: string): number {
  switch (block.kind) {
    case 'facts':
      return block.items.filter((f) => factMatches(f, query)).length;
    case 'table':
      return block.rows.filter((row) => row.some((cell) => factMatches(cell, query))).length;
    case 'widget':
      return widgetRows(block.widget, query);
    default:
      return 0;
  }
}

export function sectionHits(section: RevisionSection, query: string): number {
  return [...section.columns.flat(), ...(section.after ?? [])].reduce((n, b) => n + blockHits(b, query), 0);
}

function FactText({ fact }: { fact: Fact }) {
  return (
    <>
      <RichText text={fact.text} /> <QuestionRefs refs={fact.refs} />
    </>
  );
}

function Block({ block, query }: { block: RevisionBlock; query: string }) {
  const searching = query.trim() !== '';
  switch (block.kind) {
    case 'heading':
      return searching ? null : <h3>{block.text}</h3>;
    case 'note':
      return searching ? null : (
        <p className={styles.note}>
          <RichText text={block.text} />
        </p>
      );
    case 'facts': {
      const items = block.items.filter((f) => factMatches(f, query));
      if (!items.length) return null;
      return (
        <ul className={styles.facts}>
          {items.map((f) => (
            <li key={f.text}>
              <FactText fact={f} />
            </li>
          ))}
        </ul>
      );
    }
    case 'table': {
      const rows = block.rows.filter((row) => row.some((cell) => factMatches(cell, query)));
      if (!rows.length) return null;
      return (
        <table className={`${styles.table} ${styles.stack}`}>
          {block.headers && (
            <thead>
              <tr>
                {block.headers.map((h) => (
                  <th key={h}>{h}</th>
                ))}
              </tr>
            </thead>
          )}
          <tbody>
            {rows.map((row, i) => (
              <tr key={i}>
                {row.map((cell, j) => (
                  <td key={j}>
                    <FactText fact={cell} />
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      );
    }
    case 'widget':
      return <Widget widget={block.widget} query={query} />;
  }
}

/** One themed section of the study sheet; blocks are filtered by the search. */
export function RevisionSectionView({ section, query }: { section: RevisionSection; query: string }) {
  return (
    <section id={section.id} className={`${styles.section} ${section.variant === 'trap' ? styles.trap : ''}`}>
      <h2>
        {section.title} <QuestionRefs refs={section.refs} />
      </h2>
      <div className={styles.cols}>
        {section.columns.map((column, i) => (
          <div key={i}>
            {column.map((block, j) => (
              <Block key={j} block={block} query={query} />
            ))}
          </div>
        ))}
      </div>
      {section.after?.map((block, j) => (
        <Block key={j} block={block} query={query} />
      ))}
    </section>
  );
}
