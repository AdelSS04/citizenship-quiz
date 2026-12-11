import { StrictMode } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router';
import '@fontsource/schibsted-grotesk/400.css';
import '@fontsource/schibsted-grotesk/600.css';
import '@fontsource/schibsted-grotesk/800.css';
import './styles/global.css';
import { App } from './App';

const root = document.getElementById('root')!;
const app = (
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>
);

// Each page ships pre-rendered (scripts/prerender.mjs). A query such as ?q=42 changes the first screen, so that case
// renders from scratch instead of hydrating.
if (root.hasChildNodes() && location.search === '') hydrateRoot(root, app);
else createRoot(root).render(app);
