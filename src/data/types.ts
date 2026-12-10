/** A theme groups questions for filtering and progress. */
export type ThemeId = 'droits' | 'autochtones' | 'histoire' | 'gouvernement' | 'symboles' | 'regions';

export interface Theme {
  id: ThemeId;
  label: string;
  /** Short label for tight spaces (chips, mobile). */
  short: string;
}

/** One multiple-choice question as stored in src/data/questions/<theme>.json. */
export interface QuestionData {
  /** Stable number shown to users ("nº 42"); progress is saved against it. */
  id: number;
  question: string;
  /** Always four options. */
  options: [string, string, string, string];
  /** Index of the correct option in `options`. */
  answer: number;
  explanation: string;
}

export interface Question extends QuestionData {
  theme: ThemeId;
}

/**
 * Question references, as written in the guides: "12", "12, 15", "12–15".
 * Rendered as links that open the question in the quiz.
 */
export type Refs = string;

/** A line of the study sheet. `text` uses **double asterisks** for the words to remember. */
export interface Fact {
  text: string;
  refs?: Refs;
}

export type RevisionWidget = 'people' | 'dates' | 'holidays' | 'provinces';

export type RevisionBlock =
  | { kind: 'heading'; text: string }
  | { kind: 'note'; text: string }
  | { kind: 'facts'; items: Fact[] }
  | { kind: 'table'; headers?: string[]; rows: Fact[][] }
  | { kind: 'widget'; widget: RevisionWidget };

export interface RevisionSection {
  id: string;
  title: string;
  refs?: Refs;
  variant?: 'trap';
  /** Two columns on wide screens, stacked on mobile. */
  columns: RevisionBlock[][];
  /** Full-width blocks after the columns. */
  after?: RevisionBlock[];
}

export interface DatedEvent {
  /** As displayed: "1867", "1812–1814", "années 1550". */
  when: string;
  /** Year used to sort. */
  year: number;
  text: string;
  refs?: Refs;
}

export interface Person {
  when: string;
  year: number;
  name: string;
  did: string;
  refs?: Refs;
  /** Also listed in the study sheet's people table (history section). */
  sheet?: boolean;
}

export interface Holiday {
  date: string;
  name: string;
}

export type Region = 'Atlantique' | 'Canada central' | 'Prairies' | 'Côte Ouest' | 'Nord';

export interface Province {
  name: string;
  capital: string;
  kind: 'province' | 'territoire';
  /** Year it joined Canada. */
  joined: number;
  region: Region;
  /** Detail shown after the region, e.g. "Maritimes". */
  regionNote?: string;
  /** Era colour token used on the timeline cards. */
  color: EraColor;
  /** One line for the study sheet table. */
  keyFacts: string;
  /** Paragraph for the timeline page. */
  summary: string;
}

export type EraColor = 'e1' | 'e2' | 'e3' | 'e4' | 'e5' | 'e6';

export interface Era {
  id: string;
  name: string;
  from: number;
  /** `null` means "today". */
  to: number | null;
  color: EraColor;
  text: string;
  events: DatedEvent[];
}
