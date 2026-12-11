/**
 * Runs after `vite build`: writes every route as static HTML (content, title, description, canonical, Open Graph,
 * JSON-LD), a 404 page, and the files crawlers and AI assistants read: sitemap.xml, llms.txt, llms-full.txt and the
 * ARD manifest. Data and metadata come from the app itself (src/entry-server.tsx), so nothing is written twice.
 */
import { mkdir, readdir, readFile, rm, writeFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const dist = join(root, 'dist');
const ssrDir = join(root, 'dist-ssr');
const server = await import(pathToFileURL(join(ssrDir, 'entry-server.js')).href);
const { QUESTIONS, THEMES, ROUTES, SITE_URL, SITE_NAME, OG_IMAGE, AUTHOR, REPO_URL, GUIDE_URL, NOT_FOUND_TITLE } = server;

const today = new Date().toISOString().slice(0, 10);
const template = await readFile(join(dist, 'index.html'), 'utf8');
const esc = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const urlOf = (path) => SITE_URL + path;

// The regular weight is used above the fold: fetch it with the HTML instead of after the CSS.
const fonts = (await readdir(join(dist, 'assets'))).filter((f) => /schibsted-grotesk-latin-400-normal.*\.woff2$/.test(f));
const preload = fonts.map((f) => `<link rel="preload" href="/assets/${f}" as="font" type="font/woff2" crossorigin />`).join('\n    ');

// A lazy page's CSS normally arrives with its JS chunk; link it in that page's HTML so the content is styled at once.
const manifest = JSON.parse(await readFile(join(dist, '.vite', 'manifest.json'), 'utf8'));
const CHUNKS = new Map(ROUTES.map((r) => [r.path, r.chunk]));
function pageAssets(path) {
  const name = CHUNKS.get(path);
  if (!name) return '';
  const entry = manifest[`src/pages/${name}.tsx`];
  if (!entry) throw new Error(`src/pages/${name}.tsx is missing from the Vite manifest`);
  const css = new Set();
  const js = new Set([entry.file]);
  const visit = (chunk) => {
    chunk.css?.forEach((f) => css.add(f));
    chunk.imports?.forEach((key) => {
      if (manifest[key].isEntry) return;
      js.add(manifest[key].file);
      visit(manifest[key]);
    });
  };
  visit(entry);
  return [
    ...[...css].map((f) => `<link rel="stylesheet" crossorigin href="/${f}" />`),
    ...[...js].map((f) => `<link rel="modulepreload" crossorigin href="/${f}" />`),
  ].join('\n    ');
}

// Cloudflare Web Analytics (cookieless). The token is public: set VITE_CF_BEACON_TOKEN in the build environment
// (Netlify site settings) to turn it on. Unset: no script, and the footer does not mention analytics.
const beaconToken = process.env.VITE_CF_BEACON_TOKEN;
if (beaconToken && !/^[0-9a-f]{32}$/i.test(beaconToken)) throw new Error('VITE_CF_BEACON_TOKEN must be a 32-character hex token');
const beacon = beaconToken
  ? `<script defer src="https://static.cloudflareinsights.com/beacon.min.js" data-cf-beacon='{"token": "${beaconToken}"}'></script>`
  : '';

function page({ path, title, description, body, jsonLd, indexable = true }) {
  const head = [
    `<title>${esc(title)}</title>`,
    `<meta name="description" content="${esc(description)}" />`,
    indexable
      ? `<meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1" />`
      : `<meta name="robots" content="noindex" />`,
    indexable && `<link rel="canonical" href="${urlOf(path)}" />`,
    `<link rel="alternate" type="text/plain" href="/llms.txt" title="llms.txt" />`,
    `<meta name="author" content="${esc(AUTHOR.name)}" />`,
    `<meta property="og:type" content="website" />`,
    `<meta property="og:locale" content="fr_CA" />`,
    `<meta property="og:site_name" content="${esc(SITE_NAME)}" />`,
    `<meta property="og:title" content="${esc(title)}" />`,
    `<meta property="og:description" content="${esc(description)}" />`,
    indexable && `<meta property="og:url" content="${urlOf(path)}" />`,
    `<meta property="og:image" content="${OG_IMAGE}" />`,
    `<meta property="og:image:width" content="1200" />`,
    `<meta property="og:image:height" content="630" />`,
    `<meta property="og:image:alt" content="${esc(SITE_NAME)}" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${esc(title)}" />`,
    `<meta name="twitter:description" content="${esc(description)}" />`,
    `<meta name="twitter:image" content="${OG_IMAGE}" />`,
    preload,
    pageAssets(path),
    beacon,
    jsonLd && `<script type="application/ld+json">${JSON.stringify(jsonLd).replace(/</g, '\\u003c')}</script>`,
  ]
    .filter(Boolean)
    .join('\n    ');

  if (!template.includes('<div id="root"></div>')) throw new Error('root element not found in dist/index.html');
  return template
    .replace(/<title>[\s\S]*?<\/title>\s*/, '')
    .replace(/<meta\s+name="description"[\s\S]*?\/>\s*/, '')
    .replace('</head>', () => `  ${head}\n  </head>`)
    .replace('<div id="root"></div>', () => `<div id="root">${body}</div>`);
}

async function write(file, content) {
  await mkdir(dirname(join(dist, file)), { recursive: true });
  await writeFile(join(dist, file), content);
}

// Pages
for (const route of ROUTES) {
  const body = await server.render(route.path);
  const html = page({ ...route, body, jsonLd: server.jsonLdFor(route.path) });
  // /revision is served from revision.html and /theme/droits from theme/droits.html (Netlify and `vite preview` both
  // resolve the extension), without a trailing-slash redirect, so the address matches the canonical URL. Hubs and
  // their pages use different words (/themes, /theme/…) so that no page is also a folder.
  await write(route.path === '/' ? 'index.html' : `${route.path.slice(1)}.html`, html);
}
await write(
  '404.html',
  page({
    path: '/404',
    title: NOT_FOUND_TITLE,
    description: "Cette adresse n'existe pas ou a changé.",
    body: await server.render('/404'),
    indexable: false,
  }),
);

// sitemap.xml
const sitemapUrls = ROUTES.map(
  (r) => `  <url><loc>${urlOf(r.path)}</loc><lastmod>${today}</lastmod><priority>${r.priority.toFixed(1)}</priority></url>`,
);
await write(
  'sitemap.xml',
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${sitemapUrls.join('\n')}\n</urlset>\n`,
);

// llms.txt (https://llmstxt.org): what the site is, and where the plain-text content lives.
const faq = server.faqWithCount(QUESTIONS.length);
const llms = [
  `# ${SITE_NAME}`,
  '',
  `> Quiz gratuit en français pour préparer l'examen de citoyenneté canadienne : ${QUESTIONS.length} questions à choix multiples avec la bonne réponse et son explication, ${server.EXAM_COUNT} examens blancs de ${server.EXAM_SIZE} questions en ${server.EXAM_MINUTES} minutes (réussite : ${server.EXAM_PASS} bonnes réponses), un cours par thème, une fiche de révision, une chronologie de l'histoire du Canada, une fiche par province et territoire, une calculatrice des 1 095 jours de présence effective, les étapes de la demande et un glossaire. Contenu vérifié avec le guide officiel « Découvrir le Canada ». Mis à jour le ${today}.`,
  '',
  `Projet open source de ${AUTHOR.name}. Sans compte ni publicité ; la progression reste dans le navigateur.`,
  '',
  '## Pages',
  '',
  ...ROUTES.filter((r) => !r.hideFromLlms).map((r) => `- [${r.label}](${urlOf(r.path)}): ${r.description}`),
  '',
  '## Contenu en texte brut',
  '',
  `- [Toutes les questions et réponses](${SITE_URL}/llms-full.txt): les ${QUESTIONS.length} questions, la bonne réponse et l'explication, par thème.`,
  '',
  "## L'examen de citoyenneté",
  '',
  ...faq.map((f) => `- **${f.question}** ${f.answer}`),
  '',
  '## Sources',
  '',
  `- [Découvrir le Canada](${GUIDE_URL}): guide d'étude officiel d'Immigration, Réfugiés et Citoyenneté Canada.`,
  `- [Code source](${REPO_URL}): signaler une erreur ou contribuer.`,
  '',
];
await write('llms.txt', llms.join('\n'));

// llms-full.txt: the whole question bank as Markdown.
const full = [
  `# ${SITE_NAME} : les ${QUESTIONS.length} questions et leurs réponses`,
  '',
  `> Questions de préparation à l'examen de citoyenneté canadienne, avec la bonne réponse et son explication. Version web : [${SITE_URL}/questions](${SITE_URL}/questions). Mis à jour le ${today}.`,
  '',
];
for (const t of THEMES) {
  full.push(`## ${t.label}`, '');
  for (const q of QUESTIONS.filter((x) => x.theme === t.id)) {
    full.push(`### ${q.id}. ${q.question}`, '', `Réponse : ${q.options[q.answer]}`, '', q.explanation, '', `Choix : ${q.options.join(' ; ')}`, '');
  }
}
await write('llms-full.txt', full.join('\n'));

// Agentic Resource Discovery manifest (https://agenticresourcediscovery.org/spec/), at the current path and the older one.
const host = new URL(SITE_URL).host;
const ard = {
  entries: [
    {
      identifier: `urn:air:${host}:content:citizenship-questions`,
      displayName: `${SITE_NAME} : questions et réponses`,
      description: `Les ${QUESTIONS.length} questions de préparation à l'examen de citoyenneté canadienne, en français, avec réponse et explication.`,
      type: 'text/markdown',
      url: `${SITE_URL}/llms-full.txt`,
      tags: ['citoyenneté canadienne', 'examen', 'quiz', 'Découvrir le Canada', 'français'],
      updatedAt: today,
      representativeQueries: [
        "Quelles questions pose l'examen de citoyenneté canadienne ?",
        "Combien faut-il de bonnes réponses pour réussir l'examen de citoyenneté ?",
        "Qui est le chef d'État du Canada ?",
      ],
    },
    {
      identifier: `urn:air:${host}:content:overview`,
      displayName: `${SITE_NAME} : présentation`,
      description: 'Résumé du site et liens vers ses pages, au format llms.txt.',
      type: 'text/markdown',
      url: `${SITE_URL}/llms.txt`,
      updatedAt: today,
      representativeQueries: [
        "Où s'entraîner gratuitement à l'examen de citoyenneté canadienne en français ?",
        'Quiz de citoyenneté canadienne gratuit',
      ],
    },
  ],
};
await write('.well-known/ard.json', `${JSON.stringify(ard, null, 2)}\n`);
await write('.well-known/ai-catalog.json', `${JSON.stringify(ard, null, 2)}\n`);

await rm(ssrDir, { recursive: true, force: true });
await rm(join(dist, '.vite'), { recursive: true, force: true });
console.log(`prerendered ${ROUTES.length} pages + 404, sitemap.xml, llms.txt, llms-full.txt, ARD manifest`);
