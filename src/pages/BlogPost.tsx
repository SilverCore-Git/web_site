import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import Markdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { BlogService } from '@/src/services/blogService';
import { formatDate, Arrow } from '@/src/components/ui';
import { usePageMeta, SITE_URL } from '@/src/seo';
import { authorOf } from '@/src/data/authors';

/* AN ARTICLE: the head as on every page of the site (back link, title, standfirst, one line of facts) with
   the cover beside it (as the blog page's lead article: text 7 columns, picture 5), then two columns: the contents on the left, held in view while reading, with the
   section being read marked; the text on the right at a reading measure. A signed close, then the home
   page's blog section with the three latest other articles. Phone: one column, no contents. */

/** French typography: curly apostrophes, « » for straight double quotes, and a non-breaking space
   before : ; ! ? » and after « so none of them ever starts or ends a line alone */
function fr(text: string) {
  return text
    .replace(/(\p{L})'(?=\p{L})/gu, '$1’')
    .replace(/"([^"\n]+)"/g, '« $1 »')
    .replace(/ ([:;!?»])/g, '\u00a0$1').replace(/« /g, '«\u00a0');
}

function slug(text: string) {
  return text.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
}

/** the article's sections: its ### headings (the level the blog writes its sections in) */
function sectionsOf(content: string) {
  return content.split('\n').filter((l) => /^#{2,3} /.test(l)).map((l) => {
    const title = l.replace(/^#{2,3} /, '').replace(/\*\*/g, '').trim();
    return { title, id: slug(title) };
  });
}

function textOf(children: React.ReactNode): string {
  if (typeof children === 'string' || typeof children === 'number') return String(children);
  if (Array.isArray(children)) return children.map(textOf).join('');
  if (children && typeof children === 'object' && 'props' in children) return textOf((children as React.ReactElement<{ children?: React.ReactNode }>).props.children);
  return '';
}

/** the section being read: the last heading that has passed the top third of the screen */
function useCurrent(ids: string[]) {
  const [current, setCurrent] = useState(ids[0] ?? '');
  useEffect(() => {
    if (!ids.length) return;
    const onScroll = () => {
      const line = window.innerHeight / 3;
      let at = ids[0];
      for (const id of ids) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= line) at = id;
      }
      setCurrent(at);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [ids.join('|')]);
  return current;
}

export function BlogPost() {
  const { id } = useParams();
  const post = BlogService.getPostById(id || '');
  const author = post ? authorOf(post.author) : null;
  usePageMeta(post && author ? {
    title: `${post.title} · Silvercore`,
    description: post.excerpt,
    path: `/blog/${post.id}`,
    type: 'article',
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': 'BlogPosting',
      headline: post.title,
      description: post.excerpt,
      datePublished: post.date,
      dateModified: BlogService.lastChange(post),
      inLanguage: 'fr-FR',
      mainEntityOfPage: `${SITE_URL}/blog/${post.id}`,
      author: author.person
        ? { '@type': 'Person', name: author.name, ...(author.role && { jobTitle: author.role }), ...(author.url && { url: author.url }),
            worksFor: { '@type': 'Organization', name: 'Silvercore', url: SITE_URL } }
        : { '@type': 'Organization', name: author.name, url: SITE_URL },
      publisher: { '@type': 'Organization', name: 'Silvercore', logo: { '@type': 'ImageObject', url: `${SITE_URL}/assets/logo/scoreV2/silvercore_logo.png` } },
      image: `${SITE_URL}/assets/img/og-banner.png`,
    },
  } : {
    title: 'Article introuvable · Silvercore',
    description: 'Cet article n’existe pas ou a été déplacé.',
    path: `/blog/${id ?? ''}`,
    noindex: true,
  });

  if (!post) {
    return (
      <section className="section section--page" aria-labelledby="post-h">
        <div className="wrap stack-5">
          <h1 id="post-h">Article introuvable</h1>
          <p className="t-lead muted">Cet article n’existe pas ou a été déplacé.</p>
          <a className="link" href="/blog">Tous les articles</a>
        </div>
      </section>
    );
  }

  const next = BlogService.getSortedPosts().filter((p) => p.id !== post.id).slice(0, 3);
  const sections = sectionsOf(post.content);
  return <Article post={post} next={next} sections={sections} />;
}

function Article({ post, next, sections }: {
  post: NonNullable<ReturnType<typeof BlogService.getPostById>>;
  next: ReturnType<typeof BlogService.getSortedPosts>;
  sections: { title: string; id: string }[];
}) {
  const current = useCurrent(sections.map((x) => x.id));
  const author = authorOf(post.author);
  const updated = BlogService.lastChange(post) !== post.date ? BlogService.lastChange(post) : null;
  const heading = (Tag: 'h2' | 'h3') => ({ children }: { children?: React.ReactNode }) =>
    <Tag id={slug(textOf(children))}>{children}</Tag>;

  return (
    <>
      <article className="section section--page post" aria-labelledby="post-h">
        <div className="wrap">
          <header className={`post-head${post.image ? ' post-head--pic' : ''}`}>
            <a className="post-back" href="/blog"><span className="post-back__arrow" aria-hidden="true"><Arrow /></span>Tous les articles</a>
            <div className="post-head__text">
              <h1 id="post-h">{fr(post.title)}</h1>
              <p className="post-head__excerpt">{fr(post.excerpt)}</p>
              <p className="post-head__facts">
                <span className="post-card__cat">{post.category}</span>
                {author.person && <span>Par {author.name}</span>}
                <time dateTime={post.date}>{formatDate(post.date)}</time>
                {updated && <span>Mis à jour le <time dateTime={updated}>{formatDate(updated)}</time></span>}
                <span>{BlogService.readingMinutes(post)} min de lecture</span>
              </p>
            </div>
            {post.image && (
              <figure className="post-cover">
                <div className="post-pic"><img src={post.image} alt={post.imageAlt ?? ''} width="1600" height="1067" /></div>
                {post.imageCredit && <figcaption>Photo : <a href={post.imageSource}>{post.imageCredit}</a></figcaption>}
              </figure>
            )}
          </header>

          <div className="post-layout">
            {sections.length > 1 && (
              <nav className="post-toc" aria-labelledby="toc-h">
                <h2 id="toc-h" className="post-toc__h">Dans cet article</h2>
                <ol>
                  {sections.map((x) => (
                    <li key={x.id}>
                      <a href={`#${x.id}`} aria-current={x.id === current ? 'location' : undefined}>{fr(x.title)}</a>
                    </li>
                  ))}
                </ol>
              </nav>
            )}
            <div className="post-main">
              {/* a phone and a tablet: the same contents, folded at the top of the text */}
              {sections.length > 1 && (
                <details className="post-toc-mobile">
                  <summary>Dans cet article</summary>
                  <ol>
                    {sections.map((x) => <li key={x.id}><a href={`#${x.id}`}>{fr(x.title)}</a></li>)}
                  </ol>
                </details>
              )}
              <div className="prose post-body">
                <Markdown remarkPlugins={[remarkGfm]} components={{ h2: heading('h2'), h3: heading('h3') }}>{fr(post.content)}</Markdown>
              </div>
              <footer className="post-end">
                <p className="post-end__by">
                  {author.person
                    ? <>Écrit par {author.url ? <a href={author.url}>{author.name}</a> : author.name}{author.role && <>, {author.role}</>}</>
                    : <>Écrit par l’{author.name.replace(/^Équipe/, 'équipe')}</>}
                  , publié le {formatDate(post.date)}{updated && <>, mis à jour le {formatDate(updated)}</>}.
                </p>
                <div className="post-end__links">
                  <a className="btn btn--secondary" href="/contact">Nous écrire</a>
                  <a className="link" href="/blog">Tous les articles</a>
                </div>
              </footer>
            </div>
          </div>
        </div>
      </article>

      {next.length > 0 && (
        <section className="section ground-surface post-next" aria-labelledby="next-h">
          <div className="wrap">
            <div className="section-head section-head--split">
              <h2 id="next-h">À lire ensuite. <span className="muted">Les derniers articles du blog.</span></h2>
              <a className="link" href="/blog">Tous les articles</a>
            </div>
            <ul className="post-rows post-rows--home">
              {next.map((p) => (
                <li key={p.id}>
                  <a className="post-row" href={`/blog/${p.id}`}>
                    <figure className="post-pic post-row__pic">
                      {p.image && <img src={p.image} alt={p.imageAlt ?? ''} width="1600" height="1067" loading="lazy" />}
                    </figure>
                    <div className="post-row__text">
                      <p className="post-card__meta"><span className="post-card__cat">{p.category}</span><time dateTime={p.date}>{formatDate(p.date)}</time></p>
                      <h3 className="post-row__title">{fr(p.title)}</h3>
                      <p className="post-row__excerpt">{fr(p.excerpt)}</p>
                    </div>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}
    </>
  );
}
