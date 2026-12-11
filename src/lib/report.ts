/**
 * "Signaler un problème" on a question: the shared rules for the form (src/components/quiz/ReportQuestion.tsx) and
 * the Netlify Function that turns a report into a GitHub issue (netlify/functions/report.mts).
 * A report never carries a name, an email or an IP address: only the question number, a reason and a comment.
 */
import type { Question } from '../data/types';
import { REPO_URL, SITE_URL } from '../seo/site';

export const REPORT_REASONS = {
  reponse: 'La bonne réponse indiquée est fausse',
  explication: "L'explication est fausse ou incomplète",
  formulation: 'Faute ou question mal formulée',
  obsolete: 'Information dépassée',
  autre: 'Autre problème',
} as const;

export type ReportReason = keyof typeof REPORT_REASONS;

export const COMMENT_MAX = 1000;
/** GitHub label put on every report issue. */
export const REPORT_LABEL = 'signalement';
export const REPORT_ENDPOINT = '/api/report';

export interface ReportInput {
  questionId: number;
  reason: ReportReason;
  comment: string;
  /** Cloudflare Turnstile response token. */
  token: string;
  /** Honeypot: hidden from people, filled in by bots. */
  website?: string;
}

export type Parsed = { ok: true; value: ReportInput } | { ok: false; error: string };

const isReason = (v: unknown): v is ReportReason => typeof v === 'string' && Object.hasOwn(REPORT_REASONS, v);

/** Checks the JSON body sent by the form; anything unexpected is refused. */
export function parseReport(body: unknown): Parsed {
  if (!body || typeof body !== 'object') return { ok: false, error: 'Requête invalide.' };
  const b = body as Record<string, unknown>;
  if (typeof b.questionId !== 'number' || !Number.isInteger(b.questionId) || b.questionId < 1) {
    return { ok: false, error: 'Numéro de question invalide.' };
  }
  if (!isReason(b.reason)) return { ok: false, error: 'Motif invalide.' };
  const comment = typeof b.comment === 'string' ? b.comment.trim() : '';
  if (comment.length > COMMENT_MAX) return { ok: false, error: `Le commentaire dépasse ${COMMENT_MAX} caractères.` };
  if (b.reason === 'autre' && comment.length < 5) return { ok: false, error: 'Décrivez le problème en quelques mots.' };
  if (typeof b.token !== 'string' || !b.token || b.token.length > 4096) return { ok: false, error: 'Vérification anti-robot manquante.' };
  return {
    ok: true,
    value: {
      questionId: b.questionId,
      reason: b.reason,
      comment,
      token: b.token,
      website: typeof b.website === 'string' ? b.website : '',
    },
  };
}

/** Title prefix used to find an open report on the same question. */
export const issueKey = (id: number) => `[Question ${id}]`;

export const issueTitle = (q: Question, reason: ReportReason) => `${issueKey(q.id)} ${REPORT_REASONS[reason]}`;

/** User text, quoted, with @mentions defused so a report cannot ping anyone. */
function quote(comment: string): string {
  if (!comment) return '_Pas de commentaire._';
  return comment
    .replace(/@/g, '@​')
    .split(/\r?\n/)
    .map((line) => `> ${line}`)
    .join('\n');
}

const questionUrl = (id: number) => `${SITE_URL}/?q=${id}`;

export function issueBody(q: Question, reason: ReportReason, comment: string): string {
  return [
    `**Motif :** ${REPORT_REASONS[reason]}`,
    '',
    '**Commentaire :**',
    '',
    quote(comment),
    '',
    '---',
    '',
    `**Question nº ${q.id}** (${q.theme}) · [ouvrir dans le quiz](${questionUrl(q.id)})`,
    '',
    q.question,
    '',
    ...q.options.map((o, i) => `- ${i === q.answer ? '**' + o + '** ✓' : o}`),
    '',
    `**Explication :** ${q.explanation}`,
    '',
    `<sub>Envoyé depuis le site avec le bouton « Signaler un problème ». Fichier : \`src/data/questions/${q.theme}.json\`.</sub>`,
  ].join('\n');
}

export function commentBody(reason: ReportReason, comment: string): string {
  return [`Nouveau signalement : **${REPORT_REASONS[reason]}**`, '', quote(comment)].join('\n');
}

/** Without the anti-robot key (local development, previews), the button opens a prefilled GitHub issue instead. */
export function githubNewIssueUrl(q: Question): string {
  const params = new URLSearchParams({
    title: `${issueKey(q.id)} `,
    labels: REPORT_LABEL,
    body: issueBody(q, 'autre', ''),
  });
  return `${REPO_URL}/issues/new?${params}`;
}
