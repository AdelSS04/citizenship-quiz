import { createContext, useCallback, useContext, useEffect, useLayoutEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import {
  emptyProgress,
  loadProgress,
  recordAnswer,
  saveProgress,
  STORAGE_KEY,
  toggleStar,
  upsertSession,
  type Progress,
  type SessionRecord,
} from '../lib/progress';

interface ProgressApi {
  progress: Progress;
  answer: (id: number, isCorrect: boolean) => void;
  /** Score a whole exam at once. */
  answerMany: (results: { id: number; isCorrect: boolean }[]) => void;
  toggleStar: (id: number) => void;
  saveSession: (record: SessionRecord) => void;
  reset: () => void;
}

const ProgressContext = createContext<ProgressApi | null>(null);

export function ProgressProvider({ children }: { children: ReactNode }) {
  // Pages are pre-rendered with empty progress; the saved progress is read after hydration, before the first paint,
  // so the server HTML and the first client render match.
  const [progress, setProgress] = useState<Progress>(emptyProgress);
  const initial = useRef(progress);
  useLayoutEffect(() => setProgress(loadProgress()), []);

  useEffect(() => {
    if (progress !== initial.current) saveProgress(progress);
  }, [progress]);

  // Keep several open tabs in step.
  useEffect(() => {
    const onStorage = (e: StorageEvent) => {
      if (e.key === STORAGE_KEY) setProgress(loadProgress());
    };
    window.addEventListener('storage', onStorage);
    return () => window.removeEventListener('storage', onStorage);
  }, []);

  const answer = useCallback((id: number, isCorrect: boolean) => setProgress((p) => recordAnswer(p, id, isCorrect)), []);
  const answerMany = useCallback(
    (results: { id: number; isCorrect: boolean }[]) =>
      setProgress((p) => results.reduce((acc, r) => recordAnswer(acc, r.id, r.isCorrect), p)),
    [],
  );
  const star = useCallback((id: number) => setProgress((p) => toggleStar(p, id)), []);
  const saveSession = useCallback((record: SessionRecord) => setProgress((p) => upsertSession(p, record)), []);
  const reset = useCallback(() => setProgress(emptyProgress()), []);

  const api = useMemo(
    () => ({ progress, answer, answerMany, toggleStar: star, saveSession, reset }),
    [progress, answer, answerMany, star, saveSession, reset],
  );
  return <ProgressContext.Provider value={api}>{children}</ProgressContext.Provider>;
}

export function useProgress(): ProgressApi {
  const ctx = useContext(ProgressContext);
  if (!ctx) throw new Error('useProgress must be used inside <ProgressProvider>');
  return ctx;
}
