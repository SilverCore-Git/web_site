import { lazy, Suspense, useEffect, useLayoutEffect, type ComponentType } from 'react';
import { Routes, Route } from 'react-router-dom';
import { Navbar, Footer } from '@/src/components/Layout';
import { Home } from '@/src/pages/Home';
import { Services } from '@/src/pages/Services';
import { Blog } from '@/src/pages/Blog';
import { FAQ } from '@/src/pages/FAQ';
import { About } from '@/src/pages/About';
import { Contact } from '@/src/pages/Contact';
import { Legal } from '@/src/pages/Legal';
import { Privacy } from '@/src/pages/Privacy';
import { NotFound } from '@/src/pages/NotFound';
import { startKit } from '@/src/kit';
import { startTransitions, enter } from '@/src/transitions';

// An article brings the Markdown renderer with it (most of the script's weight): only the article pages
// load it. main.tsx and entry-server.tsx load it before the first render on those pages, so the page
// renders at once, the same as the prerendered HTML, instead of showing nothing while it arrives.
let LoadedPost: ComponentType | null = null;
export const loadBlogPost = () => import('@/src/pages/BlogPost').then((m) => { LoadedPost = m.BlogPost; });
export const isPostPath = (path: string) => /^\/blog\/[^/]+\/?$/.test(path);
const LazyPost = lazy(() => loadBlogPost().then(() => ({ default: LoadedPost! })));
function BlogPostRoute() {
  return LoadedPost ? <LoadedPost /> : <LazyPost />;
}

/** the site, without its router: main.tsx gives it the browser's, entry-server.tsx a static one */
export default function App() {
  useEffect(() => { startKit(); }, []);
  // before the first paint, so the blocks start hidden and rise in instead of flashing; then the page
  // the head script held hidden (is-booting, see public/boot.js) is shown
  useLayoutEffect(() => {
    startTransitions();
    enter();
    document.documentElement.classList.remove('is-booting');
  }, []);

  return (
    <>
      <Navbar />
      <main id="top">
        <Suspense fallback={null}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/services" element={<Services />} />
            <Route path="/blog" element={<Blog />} />
            <Route path="/blog/:id" element={<BlogPostRoute />} />
            <Route path="/faq" element={<FAQ />} />
            <Route path="/a-propos" element={<About />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/legal" element={<Legal />} />
            <Route path="/privacy" element={<Privacy />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </Suspense>
      </main>
      <Footer />
    </>
  );
}
