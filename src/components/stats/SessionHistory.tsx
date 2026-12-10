import { EXAM_PASS, EXAM_SIZE } from '../../lib/pool';
import type { SessionRecord } from '../../lib/progress';
import { MODE_LABELS } from '../quiz/ModeTabs';
import styles from './stats.module.css';

const dateFormat = new Intl.DateTimeFormat('fr-CA', { dateStyle: 'medium', timeStyle: 'short' });

export function SessionHistory({ sessions }: { sessions: SessionRecord[] }) {
  const done = sessions.filter((s) => s.answered > 0);
  const exams = done.filter((s) => s.mode === 'exam');
  const days = new Set(done.map((s) => new Date(s.startedAt).toDateString())).size;
  const answers = done.reduce((n, s) => n + s.answered, 0);
  const best = exams.length ? Math.max(...exams.map((s) => s.correct)) : null;
  const passed = exams.filter((s) => s.correct >= EXAM_PASS).length;
  const recent = exams.slice(-24);

  const kpis: [string | number, string][] = [
    [done.length, 'séries'],
    [days, "jours d'étude"],
    [answers, 'réponses données'],
    [best === null ? '–' : `${best} / ${EXAM_SIZE}`, 'meilleur examen'],
    [exams.length ? `${passed} / ${exams.length}` : '–', 'examens réussis'],
  ];

  return (
    <section className={styles.section} aria-labelledby="history-title">
      <h2 id="history-title">Historique</h2>
      <div className={styles.kpis}>
        {kpis.map(([value, label]) => (
          <div key={label} className={styles.kpi}>
            <b>{value}</b>
            <span>{label}</span>
          </div>
        ))}
      </div>

      {recent.length > 0 && (
        <>
          <div className={styles.chart} role="img" aria-label="Scores des derniers examens blancs">
            <div className={styles.passLine} style={{ bottom: `${(EXAM_PASS / EXAM_SIZE) * 100}%` }}>
              <span>
                {EXAM_PASS}/{EXAM_SIZE} pour réussir
              </span>
            </div>
            {recent.map((s) => (
              <i
                key={s.startedAt}
                className={s.correct >= EXAM_PASS ? styles.pass : ''}
                style={{ height: `${Math.max(4, (s.correct / EXAM_SIZE) * 100)}%` }}
                title={`${s.correct}/${EXAM_SIZE}`}
              />
            ))}
          </div>
          <p className={styles.hint}>Vos {recent.length} derniers examens blancs</p>
        </>
      )}

      <div className={styles.tableWrap}>
        <table className={styles.table}>
          <thead>
            <tr>
              <th>Date</th>
              <th>Mode</th>
              <th className={styles.r}>Score</th>
              <th className={styles.r}>Réussite</th>
            </tr>
          </thead>
          <tbody>
            {done.length === 0 ? (
              <tr>
                <td colSpan={4} className={styles.hint}>
                  Aucune série encore. Répondez à une question pour commencer.
                </td>
              </tr>
            ) : (
              done
                .slice()
                .reverse()
                .map((s) => (
                  <tr key={s.startedAt}>
                    <td>{dateFormat.format(new Date(s.startedAt))}</td>
                    <td>
                      {MODE_LABELS[s.mode]}
                      {s.theme ? ` · ${s.theme}` : ''}
                    </td>
                    <td className={styles.r}>
                      {s.correct} / {s.answered}
                    </td>
                    <td className={styles.r}>{Math.round((s.correct / s.answered) * 100)} %</td>
                  </tr>
                ))
            )}
          </tbody>
        </table>
      </div>
    </section>
  );
}
