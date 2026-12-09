import { StrictMode } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import App, { loadBlogPost, isPostPath } from './App.tsx';
import '@fontsource-variable/funnel-display';
import '@fontsource-variable/funnel-sans';
import '@fontsource/dm-mono/400.css';
import '@fontsource/dm-mono/500.css';
import './index.css';

const root = document.getElementById('root')!;
const app = (
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>
);

// the build prerenders every page into its HTML (scripts/prerender.ts): React takes that markup over.
// The dev server sends an empty root: React draws the page.
const start = () => (root.firstElementChild ? hydrateRoot(root, app) : createRoot(root).render(app));
(isPostPath(location.pathname) ? loadBlogPost() : Promise.resolve()).then(start, start);
