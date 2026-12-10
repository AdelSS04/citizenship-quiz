import type { Theme, ThemeId } from './types';

/** Display order of the themes. */
export const THEMES: readonly Theme[] = [
  { id: 'droits', label: 'Droits et responsabilités', short: 'Droits' },
  { id: 'autochtones', label: 'Peuples autochtones et langues', short: 'Autochtones' },
  { id: 'histoire', label: 'Histoire', short: 'Histoire' },
  { id: 'gouvernement', label: 'Gouvernement et élections', short: 'Gouvernement' },
  { id: 'symboles', label: 'Symboles et fêtes', short: 'Symboles' },
  { id: 'regions', label: 'Économie et régions', short: 'Régions' },
];

const BY_ID = new Map(THEMES.map((t) => [t.id, t]));

export function getTheme(id: ThemeId): Theme {
  const theme = BY_ID.get(id);
  if (!theme) throw new Error(`Unknown theme: ${id}`);
  return theme;
}

export function isThemeId(value: string): value is ThemeId {
  return BY_ID.has(value as ThemeId);
}
