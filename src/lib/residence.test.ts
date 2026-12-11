import { describe, expect, it } from 'vitest';
import { addDays, computeResidence, daysBetween, isIsoDate } from './residence';

describe('dates', () => {
  it('counts whole days across a leap year', () => {
    expect(daysBetween('2024-02-28', '2024-03-01')).toBe(2);
    expect(addDays('2024-02-28', 2)).toBe('2024-03-01');
  });

  it('validates ISO dates', () => {
    expect(isIsoDate('2025-01-31')).toBe(true);
    expect(isIsoDate('2025-1-31')).toBe(false);
    expect(isIsoDate('')).toBe(false);
  });
});

describe('computeResidence', () => {
  it('counts three full years as a permanent resident as eligible', () => {
    const r = computeResidence({ prDate: '2022-01-01', applicationDate: '2025-01-01', absenceDays: 0, prePrDays: 0 });
    expect(r.prDays).toBe(1096);
    expect(r.eligible).toBe(true);
    expect(r.eligibleOn).toBe('2025-01-01');
  });

  it('removes absences and gives the date they are made up', () => {
    const r = computeResidence({ prDate: '2022-01-01', applicationDate: '2025-01-01', absenceDays: 31, prePrDays: 0 });
    expect(r.total).toBe(1065);
    expect(r.missing).toBe(30);
    expect(r.eligibleOn).toBe('2025-01-31');
  });

  it('credits half of the days before PR, up to 365', () => {
    const half = computeResidence({ prDate: '2023-01-01', applicationDate: '2025-01-01', absenceDays: 0, prePrDays: 400 });
    expect(half.prePrCredit).toBe(200);
    const capped = computeResidence({ prDate: '2023-01-01', applicationDate: '2025-01-01', absenceDays: 0, prePrDays: 1000 });
    expect(capped.prePrCredit).toBe(365);
  });

  it('only counts pre-PR days inside the 5-year window', () => {
    // PR 4 years before applying: one year of the window is before PR, so at most 364 days → 182 credited.
    const r = computeResidence({ prDate: '2021-01-01', applicationDate: '2025-01-01', absenceDays: 1000, prePrDays: 2000 });
    expect(r.windowStart).toBe('2020-01-03');
    expect(r.prePrCredit).toBe(182);
  });

  it('ignores PR days older than 5 years', () => {
    const r = computeResidence({ prDate: '2010-01-01', applicationDate: '2025-01-01', absenceDays: 0, prePrDays: 0 });
    expect(r.prDays).toBe(365 * 5);
  });

  it('has no eligibility date when PR comes after the application date', () => {
    const r = computeResidence({ prDate: '2026-01-01', applicationDate: '2025-01-01', absenceDays: 0, prePrDays: 0 });
    expect(r.total).toBe(0);
    expect(r.eligibleOn).toBeNull();
  });
});
