/**
 * Page metadata in one place: the browser tab, the pre-rendered HTML (scripts/prerender.mjs), the sitemap and
 * llms.txt all read it.
 */
import { EXAM_COUNT } from '../data/exams';
import { GLOSSARY } from '../data/glossary';
import { getLesson } from '../data/lessons';
import { provinceSlug } from '../data/provinceIndex';
import { PROVINCES } from '../data/provinces';
import { countByTheme, QUESTIONS } from '../data/questions';
import { THEMES } from '../data/themes';
import { EXAM_MINUTES, EXAM_PASS, EXAM_SIZE } from '../lib/pool';

const N = QUESTIONS.length;

export const SITE_URL = 'https://citizenship.adellajil.com';
export const SITE_NAME = 'Quiz de citoyenneté canadienne';
export const REPO_URL = 'https://github.com/AdelSS04/citizenship-quiz';
export const AUTHOR = { name: 'Adel Lajil', url: 'https://adellajil.com', sameAs: ['https://github.com/AdelSS04'] };
export const OG_IMAGE = `${SITE_URL}/og.png`;

/** Lazy page components; the pre-render links each one's CSS and JS in its HTML. */
export type PageChunk =
  | 'RevisionPage'
  | 'TimelinePage'
  | 'QuestionsPage'
  | 'ThemesPage'
  | 'ThemePage'
  | 'ExamsPage'
  | 'ExamPage'
  | 'ToolsPage'
  | 'CalculatorPage'
  | 'TrackerPage'
  | 'GlossaryPage'
  | 'ProvincesPage'
  | 'ProvincePage';

export interface RouteMeta {
  path: string;
  /** Tab and search-result title. */
  title: string;
  /** Meta description, about 150–160 characters. */
  description: string;
  /** Breadcrumb label. */
  label: string;
  /** Priority hint for the sitemap. */
  priority: number;
  /** Path of the parent page in the breadcrumb, when it is not the home page. */
  parent?: string;
  chunk?: PageChunk;
  /** Left out of llms.txt: pages that repeat one pattern (the numbered exams) or that are the full answer key. */
  hideFromLlms?: boolean;
}

const themeRoutes: RouteMeta[] = THEMES.map((t) => ({
  path: `/theme/${t.id}`,
  title: `${t.label} : cours et quiz de citoyenneté`,
  description: `${getLesson(t.id).intro} Cours court et ${countByTheme(t.id)} questions corrigées.`,
  label: t.label,
  priority: 0.8,
  parent: '/themes',
  chunk: 'ThemePage',
}));

const examRoutes: RouteMeta[] = Array.from({ length: EXAM_COUNT }, (_, k) => ({
  path: `/examen/${k + 1}`,
  title: `Examen blanc nº ${k + 1} : test de citoyenneté canadienne`,
  description: `Examen blanc nº ${k + 1} sur ${EXAM_COUNT} : ${EXAM_SIZE} questions en ${EXAM_MINUTES} minutes, comme l'examen officiel. Réussite à ${EXAM_PASS}/${EXAM_SIZE}, correction détaillée à la fin.`,
  label: `Examen ${k + 1}`,
  priority: 0.5,
  parent: '/examens',
  chunk: 'ExamPage',
  hideFromLlms: true,
}));

const provinceRoutes: RouteMeta[] = PROVINCES.map((p) => ({
  path: `/province/${provinceSlug(p)}`,
  title: `${p.name} : capitale et faits pour l'examen`,
  description: `${p.name} : capitale ${p.capital}, ${p.kind === 'province' ? 'province entrée' : 'territoire entré'} dans le Canada en ${p.joined}, région ${p.region}. À retenir pour l'examen de citoyenneté.`,
  label: p.name,
  priority: 0.6,
  parent: '/provinces',
  chunk: 'ProvincePage',
}));

export const ROUTES: readonly RouteMeta[] = [
  {
    path: '/',
    title: `Quiz de citoyenneté canadienne 2026 : ${N} questions gratuites`,
    description: `Préparez l'examen de citoyenneté canadienne : ${N} questions corrigées et expliquées, ${EXAM_COUNT} examens blancs, cours par thème, fiche de révision et calculatrice.`,
    label: 'Quiz',
    priority: 1,
  },
  {
    path: '/themes',
    title: 'Cours par thème : examen de citoyenneté canadienne',
    description: `Les ${THEMES.length} thèmes de l'examen de citoyenneté canadienne, chacun avec un cours court et ses questions : droits, autochtones, histoire, gouvernement, symboles, régions.`,
    label: 'Thèmes',
    priority: 0.9,
    chunk: 'ThemesPage',
  },
  ...themeRoutes,
  {
    path: '/examens',
    title: `${EXAM_COUNT} examens blancs gratuits : test de citoyenneté canadienne`,
    description: `${EXAM_COUNT} examens blancs de ${EXAM_SIZE} questions en ${EXAM_MINUTES} minutes, comme le test de citoyenneté canadienne. Réussite à ${EXAM_PASS}/${EXAM_SIZE}, correction et explications.`,
    label: 'Examens blancs',
    priority: 0.9,
    chunk: 'ExamsPage',
  },
  ...examRoutes,
  {
    path: '/revision',
    title: 'Fiche de révision : examen de citoyenneté canadienne',
    description:
      "Tout ce qu'il faut retenir pour l'examen de citoyenneté canadienne sur une page : dates clés, personnages, provinces et capitales, fêtes, gouvernement et pièges.",
    label: 'Fiche de révision',
    priority: 0.9,
    chunk: 'RevisionPage',
  },
  {
    path: '/chronologie',
    title: "Histoire du Canada en dates : chronologie pour l'examen",
    description:
      "L'histoire du Canada dans l'ordre pour l'examen de citoyenneté : grandes époques, personnages et dates clés, puis l'entrée de chaque province et territoire.",
    label: 'Le Canada dans le temps',
    priority: 0.8,
    chunk: 'TimelinePage',
  },
  {
    path: '/questions',
    title: `Les ${N} questions de citoyenneté canadienne et leurs réponses`,
    description:
      'Toutes les questions du quiz de citoyenneté canadienne avec la bonne réponse et son explication, classées en six thèmes : droits, histoire, gouvernement, symboles…',
    label: 'Questions et réponses',
    priority: 0.9,
    chunk: 'QuestionsPage',
    hideFromLlms: true,
  },
  {
    path: '/provinces',
    title: "Provinces et territoires du Canada : capitales pour l'examen",
    description:
      "Les 10 provinces et 3 territoires du Canada pour l'examen de citoyenneté : capitale, année d'entrée, région, faits clés et questions sur chacun.",
    label: 'Provinces et territoires',
    priority: 0.8,
    chunk: 'ProvincesPage',
  },
  ...provinceRoutes,
  {
    path: '/outils',
    title: 'Outils gratuits pour la demande de citoyenneté canadienne',
    description:
      'Calculatrice des 1 095 jours, étapes de la demande, glossaire et fiches des provinces : des outils gratuits, sans compte, qui restent dans votre navigateur.',
    label: 'Outils',
    priority: 0.7,
    chunk: 'ToolsPage',
  },
  {
    path: '/calculateur-residence',
    title: 'Calculatrice des 1 095 jours : présence effective au Canada',
    description:
      "Calculez vos jours de présence effective pour la citoyenneté canadienne : règle des 1 095 jours en 5 ans, crédit avant la RP et date d'admissibilité.",
    label: 'Calculatrice de résidence',
    priority: 0.8,
    parent: '/outils',
    chunk: 'CalculatorPage',
  },
  {
    path: '/suivi-demande',
    title: 'Étapes de la demande de citoyenneté canadienne : suivi',
    description:
      "Les étapes d'une demande de citoyenneté canadienne, de l'envoi au serment : cochez celles que vous avez franchies et notez vos dates, sans compte.",
    label: 'Suivi de la demande',
    priority: 0.7,
    parent: '/outils',
    chunk: 'TrackerPage',
  },
  {
    path: '/glossaire',
    title: 'Glossaire de la citoyenneté canadienne (français-anglais)',
    description: `${GLOSSARY.length} mots de la demande et de l'examen de citoyenneté expliqués simplement, avec leur équivalent anglais : présence effective, accusé de réception, serment…`,
    label: 'Glossaire',
    priority: 0.7,
    parent: '/outils',
    chunk: 'GlossaryPage',
  },
];

export const NOT_FOUND_TITLE = 'Page introuvable · citoyenneté canadienne';

const BY_PATH = new Map(ROUTES.map((r) => [r.path, r]));

export function routeMeta(pathname: string): RouteMeta | undefined {
  return BY_PATH.get(pathname);
}

/** Breadcrumb from the home page down to `route`. */
export function breadcrumbOf(route: RouteMeta): RouteMeta[] {
  const chain: RouteMeta[] = [route];
  let parent = route.parent ? BY_PATH.get(route.parent) : undefined;
  while (parent) {
    chain.unshift(parent);
    parent = parent.parent ? BY_PATH.get(parent.parent) : undefined;
  }
  if (route.path !== '/') chain.unshift(ROUTES[0]);
  return chain;
}
