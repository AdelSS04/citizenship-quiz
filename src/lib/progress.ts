/**
 * Study progress saved in the browser (localStorage). Nothing leaves the device.
 *
 * v2 stores everything by question id. v1 (the single-file app) stored it by array index under `cit500-v1`;
 * `loadProgress` migrates it once and leaves the v1 keys in place.
 */

export type Outcome = 'right' | 'wrong';
export type QuestionStatus = 'new' | Outcome;
export type QuizMode = 'all' | 'new' | 'wrong' | 'star' | 'exam';

export interface QuestionProgress {
  correct: number;
  wrong: number;
  /** Result of the latest attempt; `null` when never answered. */
  last: Outcome | null;
  starred: boolean;
  updatedAt: number;
}

export interface SessionRecord {
  /** Start time in ms, also the record's key. */
  startedAt: number;
  endedAt: number;
  mode: QuizMode;
  /** Theme label the session was filtered on, if any. */
  theme?: string;
  /** Number of the fixed mock exam (/examen/N), if it was one. */
  exam?: number;
  correct: number;
  answered: number;
}

export interface Progress {
  version: 2;
  questions: Record<number, QuestionProgress>;
  sessions: SessionRecord[];
}

export const STORAGE_KEY = 'citizenship-quiz:progress:v2';
export const LEGACY_KEY = 'cit500-v1';
const MAX_SESSIONS = 300;

export const emptyProgress = (): Progress => ({ version: 2, questions: {}, sessions: [] });

export function statusOf(progress: Progress, id: number): QuestionStatus {
  return progress.questions[id]?.last ?? 'new';
}

export function isStarred(progress: Progress, id: number): boolean {
  return !!progress.questions[id]?.starred;
}

const blank = (): QuestionProgress => ({ correct: 0, wrong: 0, last: null, starred: false, updatedAt: 0 });

export function recordAnswer(progress: Progress, id: number, isCorrect: boolean, now = Date.now()): Progress {
  const prev = progress.questions[id] ?? blank();
  const next: QuestionProgress = {
    ...prev,
    correct: prev.correct + (isCorrect ? 1 : 0),
    wrong: prev.wrong + (isCorrect ? 0 : 1),
    last: isCorrect ? 'right' : 'wrong',
    updatedAt: now,
  };
  return { ...progress, questions: { ...progress.questions, [id]: next } };
}

export function toggleStar(progress: Progress, id: number, now = Date.now()): Progress {
  const prev = progress.questions[id] ?? blank();
  return { ...progress, questions: { ...progress.questions, [id]: { ...prev, starred: !prev.starred, updatedAt: now } } };
}

/** Insert or replace a session record (matched on `startedAt`). */
export function upsertSession(progress: Progress, record: SessionRecord): Progress {
  const others = progress.sessions.filter((s) => s.startedAt !== record.startedAt);
  const sessions = [...others, record].sort((a, b) => a.startedAt - b.startedAt).slice(-MAX_SESSIONS);
  return { ...progress, sessions };
}

export interface Totals {
  answered: number;
  mastered: number;
  toReview: number;
  starred: number;
  /** Share of all attempts that were right, 0..1, or null without attempts. */
  accuracy: number | null;
}

export function totals(progress: Progress, ids: Iterable<number>): Totals {
  let answered = 0, mastered = 0, toReview = 0, starred = 0, right = 0, attempts = 0;
  for (const id of ids) {
    const p = progress.questions[id];
    if (!p) continue;
    if (p.starred) starred++;
    if (p.last === null) continue;
    answered++;
    if (p.last === 'right') mastered++;
    else toReview++;
    right += p.correct;
    attempts += p.correct + p.wrong;
  }
  return { answered, mastered, toReview, starred, accuracy: attempts ? right / attempts : null };
}

/** Best score of each numbered mock exam (/examen/N) taken on this device. */
export function bestExamScores(sessions: readonly SessionRecord[]): Map<number, number> {
  const best = new Map<number, number>();
  for (const s of sessions) {
    if (s.mode !== 'exam' || !s.exam) continue;
    best.set(s.exam, Math.max(best.get(s.exam) ?? 0, s.correct));
  }
  return best;
}

/* ---------- storage ---------- */

interface LegacyStat { c?: number; w?: number; l?: 0 | 1 | null; s?: 0 | 1; t?: number }
interface LegacySession { d: number; e?: number; m?: string; th?: string; g?: number; n?: number }

const MODES: QuizMode[] = ['all', 'new', 'wrong', 'star', 'exam'];

/** Convert the v1 format (keyed by 0-based index) to v2 (keyed by question id = index + 1). */
export function migrateLegacy(stats: Record<string, LegacyStat>, history: LegacySession[]): Progress {
  const progress = emptyProgress();
  for (const [index, s] of Object.entries(stats)) {
    const id = Number(index) + 1;
    if (!Number.isInteger(id) || id < 1) continue;
    progress.questions[id] = {
      correct: s.c ?? 0,
      wrong: s.w ?? 0,
      last: s.l === 1 ? 'right' : s.l === 0 ? 'wrong' : null,
      starred: s.s === 1,
      updatedAt: s.t ?? 0,
    };
  }
  progress.sessions = history
    .filter((h) => typeof h.d === 'number')
    .map((h) => ({
      startedAt: h.d,
      endedAt: h.e ?? h.d,
      mode: MODES.includes(h.m as QuizMode) ? (h.m as QuizMode) : 'all',
      ...(h.th ? { theme: h.th } : {}),
      correct: h.g ?? 0,
      answered: h.n ?? 0,
    }))
    .slice(-MAX_SESSIONS);
  return progress;
}

function isProgress(value: unknown): value is Progress {
  const v = value as Progress | null;
  return !!v && v.version === 2 && typeof v.questions === 'object' && Array.isArray(v.sessions);
}

export function loadProgress(storage: Storage | undefined = globalThis.localStorage): Progress {
  if (!storage) return emptyProgress();
  try {
    const raw = storage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed: unknown = JSON.parse(raw);
      if (isProgress(parsed)) return parsed;
    }
    const legacy = storage.getItem(LEGACY_KEY);
    if (legacy) {
      const history = JSON.parse(storage.getItem(`${LEGACY_KEY}-h`) ?? '[]') as LegacySession[];
      const migrated = migrateLegacy(JSON.parse(legacy) as Record<string, LegacyStat>, Array.isArray(history) ? history : []);
      saveProgress(migrated, storage);
      return migrated;
    }
  } catch {
    /* unreadable storage: start fresh */
  }
  return emptyProgress();
}

export function saveProgress(progress: Progress, storage: Storage | undefined = globalThis.localStorage): void {
  try {
    storage?.setItem(STORAGE_KEY, JSON.stringify(progress));
  } catch {
    /* private mode or quota: progress stays in memory for this visit */
  }
}
