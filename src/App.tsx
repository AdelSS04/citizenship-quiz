import { lazy, Suspense, useEffect, type ReactNode } from 'react';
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
const ThemesPage = lazy(() => import('./pages/ThemesPage').then((m) => ({ default: m.ThemesPage })));
const ThemePage = lazy(() => import('./pages/ThemePage').then((m) => ({ default: m.ThemePage })));
const ExamsPage = lazy(() => import('./pages/ExamsPage').then((m) => ({ default: m.ExamsPage })));
const ExamPage = lazy(() => import('./pages/ExamPage').then((m) => ({ default: m.ExamPage })));
const ToolsPage = lazy(() => import('./pages/ToolsPage').then((m) => ({ default: m.ToolsPage })));
const CalculatorPage = lazy(() => import('./pages/CalculatorPage').then((m) => ({ default: m.CalculatorPage })));
const TrackerPage = lazy(() => import('./pages/TrackerPage').then((m) => ({ default: m.TrackerPage })));
const GlossaryPage = lazy(() => import('./pages/GlossaryPage').then((m) => ({ default: m.GlossaryPage })));
const ProvincesPage = lazy(() => import('./pages/ProvincesPage').then((m) => ({ default: m.ProvincesPage })));
const ProvincePage = lazy(() => import('./pages/ProvincePage').then((m) => ({ default: m.ProvincePage })));

const page = (element: ReactNode) => <Suspense fallback={null}>{element}</Suspense>;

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
          <Route path="revision" element={page(<RevisionPage />)} />
          <Route path="chronologie" element={page(<TimelinePage />)} />
          <Route path="questions" element={page(<QuestionsPage />)} />
          <Route path="themes" element={page(<ThemesPage />)} />
          <Route path="theme/:id" element={page(<ThemePage />)} />
          <Route path="examens" element={page(<ExamsPage />)} />
          <Route path="examen/:n" element={page(<ExamPage />)} />
          <Route path="outils" element={page(<ToolsPage />)} />
          <Route path="calculateur-residence" element={page(<CalculatorPage />)} />
          <Route path="suivi-demande" element={page(<TrackerPage />)} />
          <Route path="glossaire" element={page(<GlossaryPage />)} />
          <Route path="provinces" element={page(<ProvincesPage />)} />
          <Route path="province/:slug" element={page(<ProvincePage />)} />
          {/* Addresses of the old single-file pages (Netlify also redirects them). */}
          <Route path="revision.html" element={<Navigate to="/revision" replace />} />
          <Route path="chronologie.html" element={<Navigate to="/chronologie" replace />} />
          <Route path="*" element={<NotFoundPage />} />
        </Route>
      </Routes>
    </ProgressProvider>
  );
}
