// POST /api/report: a visitor reports a problem on a question; this turns it into a GitHub issue (or a comment on the
// open issue for that question). The logic lives in src/lib/reportHandler.ts, where it is type-checked and tested.
// TURNSTILE_SECRET_KEY and GITHUB_ISSUES_TOKEN are Netlify environment variables written by Terraform
// (argocd-bootstrap, iac/netlify).
import { handleReport } from '../../src/lib/reportHandler';

declare const process: { env: Record<string, string | undefined> };

export default async (req: Request, context: { ip?: string }) =>
  handleReport(
    req,
    { TURNSTILE_SECRET_KEY: process.env.TURNSTILE_SECRET_KEY, GITHUB_ISSUES_TOKEN: process.env.GITHUB_ISSUES_TOKEN },
    context.ip,
  );

export const config = { path: '/api/report', method: 'POST' };
