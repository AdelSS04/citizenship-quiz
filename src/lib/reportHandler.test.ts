import { describe, expect, it, vi } from 'vitest';
import { getQuestion } from '../data/questions';
import { COMMENT_MAX, issueBody, parseReport } from './report';
import { handleReport } from './reportHandler';

const ENV = { TURNSTILE_SECRET_KEY: 'secret', GITHUB_ISSUES_TOKEN: 'token' };
const SITE = 'https://citizenship.adellajil.com';

function request(body: unknown, origin: string | null = SITE) {
  const headers: Record<string, string> = { 'Content-Type': 'application/json' };
  if (origin) headers.Origin = origin;
  return new Request(`${SITE}/api/report`, { method: 'POST', headers, body: JSON.stringify(body) });
}

const valid = { questionId: 1, reason: 'reponse', comment: 'La réponse est 1982, pas 1867.', token: 'tok' };

/** A fake fetch answering Turnstile and the GitHub API, recording every call. */
function fakeFetch({ turnstile = true, existing = [] as { number: number; title: string; html_url: string }[] } = {}) {
  const calls: { url: string; init?: RequestInit }[] = [];
  const impl = vi.fn(async (input: string | URL | Request, init?: RequestInit) => {
    const url = String(input);
    calls.push({ url, init });
    if (url.includes('turnstile')) return Response.json({ success: turnstile });
    if (url.includes('/search/issues')) return Response.json({ items: existing });
    if (url.endsWith('/comments')) return Response.json({}, { status: 201 });
    if (url.endsWith('/issues')) return Response.json({ html_url: 'https://github.com/x/y/issues/9' }, { status: 201 });
    return new Response('not found', { status: 404 });
  });
  return { impl: impl as unknown as typeof fetch, calls };
}

describe('parseReport', () => {
  it('accepts a complete report and trims the comment', () => {
    const r = parseReport({ ...valid, comment: '  ok  ' });
    expect(r.ok && r.value.comment).toBe('ok');
  });

  it.each([
    [{ ...valid, questionId: 'x' }, 'Numéro'],
    [{ ...valid, reason: 'spam' }, 'Motif'],
    [{ ...valid, comment: 'a'.repeat(COMMENT_MAX + 1) }, 'dépasse'],
    [{ ...valid, reason: 'autre', comment: '' }, 'Décrivez'],
    [{ ...valid, token: '' }, 'anti-robot'],
  ])('refuses %j', (body, message) => {
    const r = parseReport(body);
    expect(r.ok).toBe(false);
    expect(!r.ok && r.error).toContain(message);
  });
});

describe('issueBody', () => {
  it('quotes the comment and defuses mentions', () => {
    const body = issueBody(getQuestion(1)!, 'reponse', 'cc @someone\nligne 2');
    expect(body).toContain('> cc @​someone\n> ligne 2');
    expect(body).toContain('/?q=1');
  });
});

describe('handleReport', () => {
  it('creates an issue when none is open for the question', async () => {
    const { impl, calls } = fakeFetch();
    const res = await handleReport(request(valid), ENV, '1.2.3.4', impl);
    expect(res.status).toBe(200);
    expect(await res.json()).toEqual({ ok: true, url: 'https://github.com/x/y/issues/9' });
    const create = calls.find((c) => c.url.endsWith('/repos/AdelSS04/citizenship-quiz/issues'))!;
    const sent = JSON.parse(String(create.init!.body));
    expect(sent.title).toMatch(/^\[Question 1\] /);
    expect(sent.labels).toEqual(['signalement']);
    expect(String(calls[0].init!.body)).toContain('remoteip=1.2.3.4');
  });

  it('comments on the open issue of the same question', async () => {
    const { impl, calls } = fakeFetch({ existing: [{ number: 4, title: '[Question 1] Autre problème', html_url: 'https://github.com/x/y/issues/4' }] });
    const res = await handleReport(request(valid), ENV, undefined, impl);
    expect(await res.json()).toEqual({ ok: true, url: 'https://github.com/x/y/issues/4' });
    expect(calls.some((c) => c.url.endsWith('/issues/4/comments'))).toBe(true);
    expect(calls.some((c) => c.url.endsWith('/issues'))).toBe(false);
  });

  it('does not take [Question 12] for [Question 1]', async () => {
    const { impl, calls } = fakeFetch({ existing: [{ number: 5, title: '[Question 12] Autre problème', html_url: 'u' }] });
    await handleReport(request(valid), ENV, undefined, impl);
    expect(calls.some((c) => c.url.endsWith('/issues'))).toBe(true);
  });

  it('refuses a failed Turnstile check without calling GitHub', async () => {
    const { impl, calls } = fakeFetch({ turnstile: false });
    const res = await handleReport(request(valid), ENV, undefined, impl);
    expect(res.status).toBe(403);
    expect(calls.some((c) => c.url.includes('api.github.com'))).toBe(false);
  });

  it('drops honeypot submissions silently', async () => {
    const { impl, calls } = fakeFetch();
    const res = await handleReport(request({ ...valid, website: 'http://spam' }), ENV, undefined, impl);
    expect(res.status).toBe(200);
    expect(calls).toHaveLength(0);
  });

  it.each([
    ['another origin', request(valid, 'https://evil.example'), 403],
    ['no origin', request(valid, null), 403],
    ['an unknown question', request({ ...valid, questionId: 99999 }), 400],
  ])('refuses %s', async (_, req, status) => {
    const { impl } = fakeFetch();
    expect((await handleReport(req, ENV, undefined, impl)).status).toBe(status);
  });

  it('answers 503 while the keys are not configured', async () => {
    const { impl } = fakeFetch();
    expect((await handleReport(request(valid), {}, undefined, impl)).status).toBe(503);
  });

  it('only accepts POST', async () => {
    const res = await handleReport(new Request(`${SITE}/api/report`), ENV, undefined, fakeFetch().impl);
    expect(res.status).toBe(405);
  });
});
