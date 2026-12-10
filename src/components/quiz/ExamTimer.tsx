import { useEffect, useState } from 'react';
import styles from './quiz.module.css';

export function formatClock(ms: number): string {
  const s = Math.max(0, Math.round(ms / 1000));
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
}

/** Counts down to `deadline` and calls `onExpire` once when it is reached. */
export function ExamTimer({ deadline, onExpire }: { deadline: number; onExpire: () => void }) {
  const [now, setNow] = useState(() => Date.now());

  useEffect(() => {
    const t = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(t);
  }, []);

  const left = deadline - now;
  const expired = left <= 0;
  useEffect(() => {
    if (expired) onExpire();
  }, [expired, onExpire]);

  return (
    <span className={styles.timer} role="timer" aria-label="Temps restant">
      {formatClock(left)}
    </span>
  );
}
