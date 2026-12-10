import { lazy, Suspense, useEffect } from 'react';
import { Navigate, Route, Routes, useLocation } from 'react-router';
import { AppLayout } from './components/layout/AppLayout';
import { ProgressProvider } from './hooks/ProgressContext';
import { NotFoundPage } from './pages/NotFoundPage';
import { QuizPage } from './pages/QuizPage';

// The guide pages carry most of the text; they load when first opened.
const RevisionPage = lazy(() => import('./pages/RevisionPage').then((m) => ({ default: m.RevisionPage })));
const TimelinePage = lazy(() => import('./pages/TimelinePage').then((m) => ({ default: m.TimelinePage })));

const TITLES: Record<string, string> = {
  '/': 'Quiz de citoyenneté canadienne',
  '/revision': 'Fiche de révision · citoyenneté canadienne',
  '/chronologie': 'Le Canada dans le temps · citoyenneté canadienne',
};

export function App() {
  const { pathname } = useLocation();
  useEffect(() => {
    document.title = TITLES[pathname] ?? 'Page introuvable · citoyenneté canadienne';
  }, [pathname]);

  return (
    <ProgressProvider>
      <Routes>
        <Route element={<AppLayout />}>
          <Route index element={<QuizPage />} />
          <Route path="revision" element={<Suspense fallback={null}><RevisionPage /></Suspense>} />
          <Route path="chronologie" element={<Suspense fallback={null}><TimelinePage /></Suspense>} />
          {/* Addresses of the old single-file pages (Netlify also redirects them). */}
          <Route path="revision.html" element={<Navigate to="/revision" replace />} />
          <Route path="chronologie.html" element={<Navigate to="/chronologie" replace />} />
          <Route path="*" element={<NotFoundPage />} />
        </Route>
      </Routes>
    </ProgressProvider>
  );
}
