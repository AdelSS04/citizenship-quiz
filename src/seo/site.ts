/**
 * Page metadata in one place: the browser tab, the pre-rendered HTML (scripts/prerender.mjs), the sitemap and
 * llms.txt all read it.
 */
import { QUESTIONS } from '../data/questions';

const N = QUESTIONS.length;

export const SITE_URL = 'https://citizenship.adellajil.com';
export const SITE_NAME = 'Quiz de citoyenneté canadienne';
export const REPO_URL = 'https://github.com/AdelSS04/citizenship-quiz';
export const AUTHOR = { name: 'Adel Lajil', url: 'https://adellajil.com', sameAs: ['https://github.com/AdelSS04'] };
export const OG_IMAGE = `${SITE_URL}/og.png`;

export interface RouteMeta {
  path: string;
  /** Tab and search-result title. */
  title: string;
  /** Meta description, 150–160 characters. */
  description: string;
  /** Breadcrumb label. */
  label: string;
  /** Priority hint for the sitemap. */
  priority: number;
}

export const ROUTES: readonly RouteMeta[] = [
  {
    path: '/',
    title: `Quiz de citoyenneté canadienne 2026 : ${N} questions gratuites`,
    description:
      "Préparez l'examen de citoyenneté canadienne : 619 questions corrigées et expliquées, examen blanc de 20 questions en 30 minutes, fiche de révision et chronologie.",
    label: 'Quiz',
    priority: 1,
  },
  {
    path: '/revision',
    title: 'Fiche de révision : examen de citoyenneté canadienne',
    description:
      "Tout ce qu'il faut retenir pour l'examen de citoyenneté canadienne sur une page : dates clés, personnages, provinces et capitales, fêtes, gouvernement et pièges.",
    label: 'Fiche de révision',
    priority: 0.9,
  },
  {
    path: '/chronologie',
    title: "Histoire du Canada en dates : chronologie pour l'examen",
    description:
      "L'histoire du Canada dans l'ordre pour l'examen de citoyenneté : grandes époques, personnages et dates clés, puis l'entrée de chaque province et territoire.",
    label: 'Le Canada dans le temps',
    priority: 0.8,
  },
  {
    path: '/questions',
    title: `Les ${N} questions de citoyenneté canadienne et leurs réponses`,
    description:
      "Toutes les questions du quiz de citoyenneté canadienne avec la bonne réponse et son explication, classées en six thèmes : droits, histoire, gouvernement, symboles…",
    label: 'Questions et réponses',
    priority: 0.9,
  },
];

export const NOT_FOUND_TITLE = 'Page introuvable · citoyenneté canadienne';

export function routeMeta(pathname: string): RouteMeta | undefined {
  return ROUTES.find((r) => r.path === pathname);
}
