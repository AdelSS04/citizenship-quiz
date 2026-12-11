/**
 * Server side of "Signaler un problème", kept free of Netlify APIs so it is type-checked and tested with the app.
 * netlify/functions/report.mts only passes it the request, the environment and the visitor IP (used for the
 * Turnstile check, never stored).
 */
import { getQuestion } from '../data/questions';
import { REPO_URL } from '../seo/site';
import { commentBody, issueBody, issueKey, issueTitle, parseReport, REPORT_LABEL } from './report';

export interface ReportEnv {
  /** Cloudflare Turnstile secret key of the citizenship widget. */
  TURNSTILE_SECRET_KEY?: string;
  /** Fine-grained GitHub token limited to Issues (read and write) on this repository. */
  GITHUB_ISSUES_TOKEN?: string;
}

const REPO = new URL(REPO_URL).pathname.slice(1); // owner/name
const MAX_BODY = 8 * 1024;

const json = (status: number, body: Record<string, unknown>) =>
  new Response(JSON.stringify(body), { status, headers: { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' } });

export async function handleReport(req: Request, env: ReportEnv, ip: string | undefined, fetchImpl: typeof fetch = fetch): Promise<Response> {
  if (req.method !== 'POST') return json(405, { error: 'Méthode non autorisée.' });

  // Same-origin only: the form posts from the site itself.
  const origin = req.headers.get('origin');
  if (!origin || new URL(origin).host !== new URL(req.url).host) return json(403, { error: 'Origine refusée.' });

  const raw = await req.text();
  if (raw.length > MAX_BODY) return json(413, { error: 'Requête trop volumineuse.' });
  let body: unknown;
  try {
    body = JSON.parse(raw);
  } catch {
    return json(400, { error: 'Requête invalide.' });
  }
  const parsed = parseReport(body);
  if (!parsed.ok) return json(400, { error: parsed.error });
  const report = parsed.value;

  // A filled honeypot is a bot: answer as if it worked, create nothing.
  if (report.website) return json(200, { ok: true });

  const question = getQuestion(report.questionId);
  if (!question) return json(400, { error: 'Cette question n’existe pas.' });

  if (!env.TURNSTILE_SECRET_KEY || !env.GITHUB_ISSUES_TOKEN) {
    return json(503, { error: 'Le signalement est indisponible pour le moment.' });
  }

  const form = new URLSearchParams({ secret: env.TURNSTILE_SECRET_KEY, response: report.token });
  if (ip) form.set('remoteip', ip);
  const check = await fetchImpl('https://challenges.cloudflare.com/turnstile/v0/siteverify', { method: 'POST', body: form });
  const verdict = (await check.json().catch(() => ({}))) as { success?: boolean };
  if (!verdict.success) return json(403, { error: 'La vérification anti-robot a échoué. Réessayez.' });

  const gh = (path: string, init?: RequestInit) =>
    fetchImpl(`https://api.github.com${path}`, {
      ...init,
      headers: {
        Accept: 'application/vnd.github+json',
        Authorization: `Bearer ${env.GITHUB_ISSUES_TOKEN}`,
        'X-GitHub-Api-Version': '2022-11-28',
        'User-Agent': 'citizenship-quiz-report',
        ...(init?.body ? { 'Content-Type': 'application/json' } : {}),
      },
    });

  // One open issue per question: a second report becomes a comment on it.
  const q = `repo:${REPO} is:issue is:open label:${REPORT_LABEL} in:title "${issueKey(question.id)}"`;
  const search = await gh(`/search/issues?per_page=5&q=${encodeURIComponent(q)}`);
  const found = search.ok
    ? ((await search.json()) as { items?: { number: number; title: string; html_url: string }[] }).items?.find((i) =>
        i.title.startsWith(issueKey(question.id)),
      )
    : undefined;

  if (found) {
    const res = await gh(`/repos/${REPO}/issues/${found.number}/comments`, {
      method: 'POST',
      body: JSON.stringify({ body: commentBody(report.reason, report.comment) }),
    });
    if (!res.ok) return json(502, { error: 'GitHub n’a pas accepté le signalement. Réessayez plus tard.' });
    return json(200, { ok: true, url: found.html_url });
  }

  const res = await gh(`/repos/${REPO}/issues`, {
    method: 'POST',
    body: JSON.stringify({
      title: issueTitle(question, report.reason),
      body: issueBody(question, report.reason, report.comment),
      labels: [REPORT_LABEL],
    }),
  });
  if (!res.ok) return json(502, { error: 'GitHub n’a pas accepté le signalement. Réessayez plus tard.' });
  const issue = (await res.json()) as { html_url: string };
  return json(200, { ok: true, url: issue.html_url });
}
