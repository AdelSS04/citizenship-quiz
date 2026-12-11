/** Server entry for scripts/prerender.mjs: renders a route to HTML and exposes the data the crawl files need. */
import { StrictMode } from 'react';
import { prerender } from 'react-dom/static';
import { StaticRouter } from 'react-router';
import { App } from './App';

export { QUESTIONS } from './data/questions';
export { THEMES } from './data/themes';
export { faqWithCount, OFFICIAL_TEST_URL } from './data/examFaq';
export { EXAM_MINUTES, EXAM_PASS, EXAM_SIZE } from './lib/pool';
export { EXAM_COUNT } from './data/exams';
export { LESSONS } from './data/lessons';
export { jsonLdFor } from './seo/jsonLd';
export { AUTHOR, NOT_FOUND_TITLE, OG_IMAGE, REPO_URL, ROUTES, SITE_NAME, SITE_URL } from './seo/site';
export { GUIDE_URL } from './components/layout/SiteFooter';

/** Full HTML of the app at `url`, lazy pages included. */
export async function render(url: string): Promise<string> {
  const { prelude } = await prerender(
    <StrictMode>
      <StaticRouter location={url}>
        <App />
      </StaticRouter>
    </StrictMode>,
  );
  const reader = prelude.getReader();
  const decoder = new TextDecoder();
  let html = '';
  for (;;) {
    const { done, value } = await reader.read();
    if (done) break;
    html += decoder.decode(value, { stream: true });
  }
  return html + decoder.decode();
}
