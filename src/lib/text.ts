/** Lower-case and strip accents, so "Quebec" finds "Québec". */
export function normalize(text: string): string {
  return text.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');
}

export function matches(haystack: string, query: string): boolean {
  const q = normalize(query.trim());
  return !q || normalize(haystack).includes(q);
}

export interface TextPart {
  text: string;
  strong: boolean;
}

/** Split "a **b** c" into plain and strong parts. */
export function parseStrong(text: string): TextPart[] {
  return text
    .split(/\*\*(.+?)\*\*/g)
    .map((part, i) => ({ text: part, strong: i % 2 === 1 }))
    .filter((p) => p.text !== '');
}

/** Plain text without the ** markers, for search. */
export function stripMarks(text: string): string {
  return text.replace(/\*\*/g, '');
}

export interface RefPart {
  label: string;
  /** First question of the token: "12–15" links to 12. */
  id: number;
}

/** Parse "12, 15–17" into linkable tokens. */
export function parseRefs(refs: string): RefPart[] {
  return refs
    .split(',')
    .map((s) => s.trim())
    .filter(Boolean)
    .map((label) => ({ label, id: Number.parseInt(label, 10) }))
    .filter((r) => Number.isFinite(r.id));
}

/** Every question id a refs string covers, ranges expanded. */
export function expandRefs(refs: string): number[] {
  return refs.split(',').flatMap((token) => {
    const [a, b] = token.split(/[–-]/).map((s) => Number.parseInt(s, 10));
    if (!Number.isFinite(a)) return [];
    if (!Number.isFinite(b)) return [a];
    return Array.from({ length: b - a + 1 }, (_, k) => a + k);
  });
}

/** URL slug: "Île-du-Prince-Édouard" → "ile-du-prince-edouard". */
export function slugify(text: string): string {
  return normalize(text)
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
}
