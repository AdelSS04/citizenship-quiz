import { QUESTIONS } from '../data/questions';
import { faqWithCount } from '../data/examFaq';
import { THEMES } from '../data/themes';
import { AUTHOR, OG_IMAGE, REPO_URL, ROUTES, SITE_NAME, SITE_URL, type RouteMeta } from './site';

type Json = Record<string, unknown>;

const WEBSITE_ID = `${SITE_URL}/#website`;
const AUTHOR_ID = `${SITE_URL}/#author`;
const GUIDE = {
  '@type': 'Book',
  name: 'Découvrir le Canada : Les droits et responsabilités liés à la citoyenneté',
  url: 'https://www.canada.ca/fr/immigration-refugies-citoyennete/organisation/publications-guides/decouvrir-canada.html',
  publisher: { '@type': 'GovernmentOrganization', name: 'Immigration, Réfugiés et Citoyenneté Canada' },
};

const url = (path: string) => SITE_URL + (path === '/' ? '/' : path);

function website(): Json {
  return {
    '@type': 'WebSite',
    '@id': WEBSITE_ID,
    url: `${SITE_URL}/`,
    name: SITE_NAME,
    inLanguage: 'fr-CA',
    description: ROUTES[0].description,
    author: { '@id': AUTHOR_ID },
  };
}

function author(): Json {
  return { '@type': 'Person', '@id': AUTHOR_ID, name: AUTHOR.name, url: AUTHOR.url, sameAs: [...AUTHOR.sameAs, REPO_URL] };
}

function breadcrumb(route: RouteMeta): Json {
  return {
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: ROUTES[0].label, item: url('/') },
      { '@type': 'ListItem', position: 2, name: route.label, item: url(route.path) },
    ],
  };
}

function page(route: RouteMeta, type: string, extra: Json = {}): Json {
  return {
    '@type': type,
    '@id': `${url(route.path)}#page`,
    url: url(route.path),
    name: route.title,
    description: route.description,
    inLanguage: 'fr-CA',
    isPartOf: { '@id': WEBSITE_ID },
    primaryImageOfPage: OG_IMAGE,
    dateModified: new Date().toISOString().slice(0, 10),
    // Voice assistants read the title and the first paragraph of the banner.
    speakable: { '@type': 'SpeakableSpecification', cssSelector: ['h1', 'header p'] },
    ...extra,
  };
}

const learning = {
  educationalLevel: 'Débutant',
  learningResourceType: 'Quiz',
  teaches: "Connaissances requises pour l'examen de citoyenneté canadienne",
  isAccessibleForFree: true,
  isBasedOn: GUIDE,
  about: THEMES.map((t) => ({ '@type': 'Thing', name: t.label })),
  audience: { '@type': 'EducationalAudience', educationalRole: 'student', audienceType: 'Demandeurs de citoyenneté canadienne' },
};

function faqPage(): Json {
  return {
    '@type': 'FAQPage',
    '@id': `${SITE_URL}/#faq`,
    mainEntity: faqWithCount(QUESTIONS.length).map((f) => ({
      '@type': 'Question',
      name: f.question,
      acceptedAnswer: { '@type': 'Answer', text: f.answer },
    })),
  };
}

/** The question bank as a Quiz: every question with its accepted answer. */
function quiz(): Json {
  return {
    '@type': 'Quiz',
    '@id': `${SITE_URL}/questions#quiz`,
    name: `Les ${QUESTIONS.length} questions de citoyenneté canadienne`,
    inLanguage: 'fr-CA',
    ...learning,
    // Question and accepted answer only: the explanations and the other choices are in the page text, and repeating
    // them here would double the page weight.
    hasPart: QUESTIONS.map((q) => ({
      '@type': 'Question',
      url: `${SITE_URL}/questions#q-${q.id}`,
      eduQuestionType: 'Multiple choice',
      text: q.question,
      acceptedAnswer: { '@type': 'Answer', text: q.options[q.answer] },
    })),
  };
}

/** JSON-LD graph for a route (pre-rendered into its <head>). */
export function jsonLdFor(path: string): Json {
  const route = ROUTES.find((r) => r.path === path);
  const graph: Json[] = [website(), author()];
  if (route) {
    if (path === '/') graph.push(page(route, 'WebPage', { mainEntity: { '@type': 'LearningResource', name: SITE_NAME, ...learning } }), faqPage());
    else if (path === '/questions') graph.push(page(route, 'WebPage', { mainEntity: { '@id': `${SITE_URL}/questions#quiz` } }), quiz(), breadcrumb(route));
    else graph.push(page(route, 'WebPage', { about: learning.about, isBasedOn: GUIDE }), breadcrumb(route));
  }
  return { '@context': 'https://schema.org', '@graph': graph };
}
