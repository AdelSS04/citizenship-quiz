import { useEffect, useId, useRef, useState, type FormEvent } from 'react';
import type { Question } from '../../data/types';
import { COMMENT_MAX, githubNewIssueUrl, REPORT_ENDPOINT, REPORT_REASONS, type ReportReason } from '../../lib/report';
import styles from './quiz.module.css';

/** Public Turnstile site key, given to production builds only (CI variable written by Terraform). */
const SITE_KEY = import.meta.env.VITE_TURNSTILE_SITE_KEY;
const TURNSTILE_SRC = 'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit';

interface Turnstile {
  render(el: HTMLElement, options: Record<string, unknown>): string;
  reset(id: string): void;
  remove(id: string): void;
}
declare global {
  interface Window {
    turnstile?: Turnstile;
  }
}

let turnstileScript: Promise<Turnstile> | undefined;
/** Loads Cloudflare Turnstile once, the first time someone opens the form. */
function loadTurnstile(): Promise<Turnstile> {
  turnstileScript ??= new Promise((resolve, reject) => {
    const s = document.createElement('script');
    s.src = TURNSTILE_SRC;
    s.async = true;
    s.onload = () => (window.turnstile ? resolve(window.turnstile) : reject(new Error('turnstile')));
    s.onerror = () => {
      turnstileScript = undefined;
      reject(new Error('turnstile'));
    };
    document.head.append(s);
  });
  return turnstileScript;
}

type Status = { kind: 'idle' } | { kind: 'sending' } | { kind: 'sent'; url?: string } | { kind: 'error'; message: string };

/** "Signaler un problème" under a revealed answer: a short form that opens a GitHub issue for the question. */
export function ReportQuestion({ question }: { question: Question }) {
  const [open, setOpen] = useState(false);

  if (!SITE_KEY) {
    return (
      <p className={styles.report}>
        <a className={styles.reportToggle} href={githubNewIssueUrl(question)} target="_blank" rel="noopener noreferrer">
          Signaler un problème sur cette question
        </a>
      </p>
    );
  }

  return (
    <div className={styles.report} data-no-shortcuts>
      {!open ? (
        <button type="button" className={styles.reportToggle} onClick={() => setOpen(true)} aria-expanded={false}>
          Signaler un problème sur cette question
        </button>
      ) : (
        <ReportForm question={question} siteKey={SITE_KEY} onClose={() => setOpen(false)} />
      )}
    </div>
  );
}

function ReportForm({ question, siteKey, onClose }: { question: Question; siteKey: string; onClose: () => void }) {
  const [reason, setReason] = useState<ReportReason | ''>('');
  const [comment, setComment] = useState('');
  const [website, setWebsite] = useState('');
  const [token, setToken] = useState('');
  const [status, setStatus] = useState<Status>({ kind: 'idle' });
  const widgetEl = useRef<HTMLDivElement>(null);
  const widgetId = useRef<string>(undefined);
  const id = useId();

  useEffect(() => {
    let cancelled = false;
    loadTurnstile()
      .then((t) => {
        if (cancelled || !widgetEl.current) return;
        widgetId.current = t.render(widgetEl.current, {
          sitekey: siteKey,
          language: 'fr',
          action: 'report',
          callback: (value: string) => setToken(value),
          'expired-callback': () => setToken(''),
          'error-callback': () => setToken(''),
        });
      })
      .catch(() => !cancelled && setStatus({ kind: 'error', message: 'La vérification anti-robot n’a pas pu se charger.' }));
    return () => {
      cancelled = true;
      if (widgetId.current) window.turnstile?.remove(widgetId.current);
    };
  }, [siteKey]);

  async function submit(e: FormEvent) {
    e.preventDefault();
    if (!reason || !token) return;
    setStatus({ kind: 'sending' });
    try {
      const res = await fetch(REPORT_ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ questionId: question.id, reason, comment, token, website }),
      });
      const data = (await res.json().catch(() => ({}))) as { url?: string; error?: string };
      if (!res.ok) throw new Error(data.error ?? 'Le signalement n’a pas pu être envoyé.');
      setStatus({ kind: 'sent', url: data.url });
    } catch (err) {
      setStatus({ kind: 'error', message: err instanceof Error ? err.message : 'Le signalement n’a pas pu être envoyé.' });
      // A Turnstile token is single-use: get a new one for the next try.
      setToken('');
      if (widgetId.current) window.turnstile?.reset(widgetId.current);
    }
  }

  if (status.kind === 'sent') {
    return (
      <p className={styles.reportDone} role="status">
        Merci, votre signalement est bien arrivé : la question sera vérifiée.{' '}
        {status.url && (
          <a href={status.url} target="_blank" rel="noopener noreferrer">
            Suivre sur GitHub
          </a>
        )}
      </p>
    );
  }

  const tooShort = reason === 'autre' && comment.trim().length < 5;
  return (
    <form className={styles.reportForm} onSubmit={submit} aria-labelledby={`${id}-title`}>
      <p id={`${id}-title`} className={styles.reportTitle}>
        Signaler un problème sur la question nº {question.id}
      </p>
      <fieldset className={styles.reportReasons}>
        <legend>Quel est le problème ?</legend>
        {(Object.entries(REPORT_REASONS) as [ReportReason, string][]).map(([value, label]) => (
          <label key={value}>
            <input type="radio" name={`${id}-reason`} value={value} checked={reason === value} onChange={() => setReason(value)} />
            {label}
          </label>
        ))}
      </fieldset>
      <label className={styles.reportComment}>
        Précisions {reason === 'autre' ? '' : '(facultatif)'}
        <textarea
          value={comment}
          maxLength={COMMENT_MAX}
          rows={3}
          placeholder="Par exemple : selon le guide, la bonne réponse est…"
          onChange={(e) => setComment(e.target.value)}
        />
      </label>
      {/* Honeypot: hidden from people and screen readers, filled in by bots. */}
      <input className={styles.reportTrap} tabIndex={-1} autoComplete="off" aria-hidden="true" name="website" value={website} onChange={(e) => setWebsite(e.target.value)} />
      <div ref={widgetEl} className={styles.reportWidget} />
      <p className={styles.hint}>
        Votre signalement devient une fiche publique sur GitHub. Il ne contient ni nom, ni adresse courriel, ni adresse IP.
      </p>
      {status.kind === 'error' && (
        <p className={styles.reportError} role="alert">
          {status.message}
        </p>
      )}
      <div className={styles.reportActions}>
        <button type="button" className={`${styles.btn} ${styles.ghost}`} onClick={onClose}>
          Annuler
        </button>
        <button type="submit" className={styles.btn} disabled={!reason || !token || tooShort || status.kind === 'sending'}>
          {status.kind === 'sending' ? 'Envoi…' : 'Envoyer'}
        </button>
      </div>
    </form>
  );
}
