import { lazy, Suspense, useEffect } from 'react';
import { Navigate, Route, Routes, useLocation } from 'react-router';
import { AppLayout } from './components/layout/AppLayout';
import { ProgressProvider } from './hooks/ProgressContext';
import { NotFoundPage } from './pages/NotFoundPage';
import { QuizPage } from './pages/QuizPage';
import { NOT_FOUND_TITLE, routeMeta, SITE_URL } from './seo/site';

// The guide pages carry most of the text; they load when first opened.
const RevisionPage = lazy(() => import('./pages/RevisionPage').then((m) => ({ default: m.RevisionPage })));
const TimelinePage = lazy(() => import('./pages/TimelinePage').then((m) => ({ default: m.TimelinePage })));
const QuestionsPage = lazy(() => import('./pages/QuestionsPage').then((m) => ({ default: m.QuestionsPage })));

/** Keeps the tab title, description and canonical address in step with the page (the pre-rendered HTML starts them). */
function useDocumentMeta(pathname: string) {
  useEffect(() => {
    const meta = routeMeta(pathname);
    document.title = meta?.title ?? NOT_FOUND_TITLE;
    if (!meta) return;
    document.querySelector('meta[name="description"]')?.setAttribute('content', meta.description);
    document.querySelector('link[rel="canonical"]')?.setAttribute('href', SITE_URL + meta.path);
  }, [pathname]);
}

export function App() {
  const { pathname } = useLocation();
  useDocumentMeta(pathname);

  return (
    <ProgressProvider>
      <Routes>
        <Route element={<AppLayout />}>
          <Route index element={<QuizPage />} />
          <Route path="revision" element={<Suspense fallback={null}><RevisionPage /></Suspense>} />
          <Route path="chronologie" element={<Suspense fallback={null}><TimelinePage /></Suspense>} />
          <Route path="questions" element={<Suspense fallback={null}><QuestionsPage /></Suspense>} />
          {/* Addresses of the old single-file pages (Netlify also redirects them). */}
          <Route path="revision.html" element={<Navigate to="/revision" replace />} />
          <Route path="chronologie.html" element={<Navigate to="/chronologie" replace />} />
          <Route path="*" element={<NotFoundPage />} />
        </Route>
      </Routes>
    </ProgressProvider>
  );
}
