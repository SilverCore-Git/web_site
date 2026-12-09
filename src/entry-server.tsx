// The build's second pass (vite build --ssr): renders one page to HTML for scripts/prerender.ts, with
// what that page declared through usePageMeta (title, description, canonical address, structured data).
import { StrictMode } from 'react';
import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router-dom';
import App, { loadBlogPost, isPostPath } from './App.tsx';
import { renderedMeta, resetRenderedMeta } from './seo.ts';
import Markdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { BlogService } from './services/blogService.ts';
import { authorOf } from './data/authors.ts';

export { SITE_URL } from './seo.ts';

/** the articles, newest first, as the sitemap and the RSS feed need them (the feed carries the whole text) */
export const posts = BlogService.getSortedPosts().map((p) => ({
  id: p.id, title: p.title, excerpt: p.excerpt, category: p.category, date: p.date,
  lastChange: BlogService.lastChange(p), author: authorOf(p.author).name,
  html: renderToString(<Markdown remarkPlugins={[remarkGfm]}>{p.content}</Markdown>),
}));

export async function render(url: string) {
  if (isPostPath(url)) await loadBlogPost();
  resetRenderedMeta();
  // nothing suspends (an article's code is loaded above), so the plain string render is enough, and it
  // adds no inline script (the Content-Security-Policy allows none)
  const html = renderToString(
    <StrictMode>
      <StaticRouter location={url}>
        <App />
      </StaticRouter>
    </StrictMode>,
  );
  return { html, meta: renderedMeta };
}
