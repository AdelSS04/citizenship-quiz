/**
 * Estimate of the 1,095-day physical presence rule for Canadian citizenship (canada.ca, "Physical presence"): in
 * the 5 years before the application, each day in Canada as a permanent resident counts as one day, and each day in
 * Canada as a temporary resident or protected person counts as half a day, up to 365 days of credit.
 *
 * Simplified on purpose, and said so on the page: absences are one total taken after PR, and the days before PR are
 * assumed to come right before the PR date (the usual student or worker path), so only those inside the window count.
 */
export const REQUIRED_DAYS = 1095;
export const WINDOW_DAYS = 5 * 365;
export const MAX_PRE_PR_CREDIT = 365;

const DAY = 86_400_000;

/** Whole days from `a` to `b` (both 'YYYY-MM-DD'), in UTC so time zones and DST do not matter. */
export function daysBetween(a: string, b: string): number {
  return Math.round((Date.parse(`${b}T00:00:00Z`) - Date.parse(`${a}T00:00:00Z`)) / DAY);
}

export function addDays(date: string, days: number): string {
  return new Date(Date.parse(`${date}T00:00:00Z`) + days * DAY).toISOString().slice(0, 10);
}

export function isIsoDate(value: string): boolean {
  return /^\d{4}-\d{2}-\d{2}$/.test(value) && !Number.isNaN(Date.parse(`${value}T00:00:00Z`));
}

export interface ResidenceInput {
  /** Date permanent residence was granted. */
  prDate: string;
  /** Planned application date: the 5-year window ends here. */
  applicationDate: string;
  /** Days spent outside Canada since PR, inside the window. */
  absenceDays: number;
  /** Days spent in Canada as a temporary resident or protected person just before PR. */
  prePrDays: number;
}

export interface ResidenceTotals {
  /** Window start: 5 years before the application date. */
  windowStart: string;
  /** Days as a permanent resident inside the window, absences removed. */
  prDays: number;
  /** Half-day credit for the time before PR, capped at 365. */
  prePrCredit: number;
  total: number;
}

export interface ResidenceResult extends ResidenceTotals {
  missing: number;
  eligible: boolean;
  /** First date the total reaches 1,095 if no more trips are taken; null if not within 5 years. */
  eligibleOn: string | null;
}

export function residenceTotals({ prDate, applicationDate, absenceDays, prePrDays }: ResidenceInput): ResidenceTotals {
  const windowStart = addDays(applicationDate, -WINDOW_DAYS);
  const prStart = prDate > windowStart ? prDate : windowStart;
  const prDays = Math.max(0, daysBetween(prStart, applicationDate) - Math.max(0, absenceDays));
  const beforePrInWindow = Math.max(0, Math.min(Math.max(0, prePrDays), daysBetween(windowStart, prDate)));
  const prePrCredit = Math.min(MAX_PRE_PR_CREDIT, Math.floor(beforePrInWindow / 2));
  return { windowStart, prDays, prePrCredit, total: prDays + prePrCredit };
}

export function computeResidence(input: ResidenceInput): ResidenceResult {
  const totals = residenceTotals(input);
  const missing = Math.max(0, REQUIRED_DAYS - totals.total);
  let eligibleOn: string | null = null;
  if (input.prDate <= input.applicationDate) {
    // The window moves with the date: PR days grow, the pre-PR credit can only shrink. Search day by day.
    for (let d = 0; d <= WINDOW_DAYS; d++) {
      const date = addDays(input.applicationDate, d);
      if (residenceTotals({ ...input, applicationDate: date }).total >= REQUIRED_DAYS) {
        eligibleOn = date;
        break;
      }
    }
  }
  return { ...totals, missing, eligible: missing === 0, eligibleOn };
}
