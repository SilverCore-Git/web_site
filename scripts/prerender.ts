// Last step of `bun run build`: writes every page of the site as its own HTML file, with its content
// already in it and its own <head> (title, description, canonical address, structured data), so search
// engines and link previews read the page without running any script. Then writes sitemap.xml.
//
//   /            → dist/index.html        /blog/<id> → dist/blog/<id>.html
//   /services    → dist/services.html     unknown    → dist/404.html (nginx.conf sends it with the 404)
//
// Input: dist/index.html (the client build) and dist-ssr/entry-server.js (vite build --ssr).
import { mkdir, readFile, rm, writeFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';

const DIST = 'dist';
const { render, posts, SITE_URL } = await import(join(process.cwd(), 'dist-ssr/entry-server.js'));

const PAGES = ['/', '/services', '/blog', '/faq', '/a-propos', '/contact', '/legal', '/privacy'];
const routes: string[] = [...PAGES, ...(posts as { id: string }[]).map((p) => `/blog/${p.id}`)];

const template = await readFile(join(DIST, 'index.html'), 'utf8');

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

function setMeta(html: string, attr: 'name' | 'property', key: string, value: string) {
  const re = new RegExp(`(<meta ${attr}="${key}" content=")[^"]*(")`);
  if (!re.test(html)) throw new Error(`prerender: no <meta ${attr}="${key}"> in index.html`);
  return html.replace(re, `$1${esc(value)}$2`);
}

type Meta = { title: string; description: string; path: string; type?: string; noindex?: boolean; jsonLd?: object };

function page(meta: Meta, rendered: string) {
  const url = SITE_URL + meta.path;
  // React puts the preloads of the page's first images at the start of what it renders: into <head>
  const preloads: string[] = [];
  const body = rendered.replace(/^(?:<link rel="preload"[^>]*\/>)+/, (m) => { preloads.push(...m.match(/<link[^>]*\/>/g)!); return ''; });
  let html = template.replace(/<title>[^<]*<\/title>/, `<title>${esc(meta.title)}</title>`);
  html = setMeta(html, 'name', 'description', meta.description);
  html = setMeta(html, 'name', 'robots', meta.noindex ? 'noindex, follow' : 'index, follow');
  html = setMeta(html, 'property', 'og:type', meta.type ?? 'website');
  html = setMeta(html, 'property', 'og:title', meta.title);
  html = setMeta(html, 'property', 'og:description', meta.description);
  html = setMeta(html, 'property', 'og:url', url);
  html = setMeta(html, 'name', 'twitter:title', meta.title);
  html = setMeta(html, 'name', 'twitter:description', meta.description);
  // the 404 page answers for every unknown address: no canonical address of its own
  html = meta.noindex
    ? html.replace(/\s*<link rel="canonical" href="[^"]*" \/>/, '')
    : html.replace(/(<link rel="canonical" href=")[^"]*(")/, `$1${esc(url)}$2`);
  if (preloads.length) html = html.replace('</head>', `  ${preloads.join('\n    ')}\n  </head>`);
  if (meta.jsonLd) {
    // the same element seo.ts manages in the browser (it replaces it rather than adding a second one)
    const ld = JSON.stringify(meta.jsonLd).replace(/</g, '\\u003c');
    html = html.replace('</head>', `  <script type="application/ld+json" id="ld-page">${ld}</script>\n  </head>`);
  }
  if (!html.includes('<div id="root"></div>')) throw new Error('prerender: no empty #root in index.html');
  return html.replace('<div id="root"></div>', () => `<div id="root">${body}</div>`);
}

async function write(file: string, html: string) {
  await mkdir(dirname(file), { recursive: true });
  await writeFile(file, html);
}

for (const route of routes) {
  const { html, meta } = await render(route);
  if (!meta) throw new Error(`prerender: ${route} set no page meta (usePageMeta)`);
  const file = route === '/' ? 'index.html' : `${route.slice(1)}.html`;
  await write(join(DIST, file), page(meta, html));
}
{
  const { html, meta } = await render('/404');
  await write(join(DIST, '404.html'), page(meta, html));
}

type Post = { id: string; title: string; excerpt: string; category: string; date: string; lastChange: string; author: string; html: string };
const list = posts as Post[];

// sitemap: every indexed page; an article carries its last change, the home page and the blog the latest one
const newest = list.map((p) => p.lastChange).sort().at(-1);
const entries = [
  ...PAGES.map((p) => ({ loc: p, lastmod: p === '/' || p === '/blog' ? newest : undefined })),
  ...list.map((p) => ({ loc: `/blog/${p.id}`, lastmod: p.lastChange })),
];
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${entries.map((e) => `  <url><loc>${SITE_URL}${e.loc === '/' ? '/' : e.loc}</loc>${e.lastmod ? `<lastmod>${e.lastmod}</lastmod>` : ''}</url>`).join('\n')}
</urlset>
`;
await writeFile(join(DIST, 'sitemap.xml'), sitemap);

// RSS feed of the blog (/blog/rss.xml, announced in index.html's <head> and on /blog): the 20 latest
// articles with their whole text, so they read in a feed reader without opening the site
const xml = (t: string) => t.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const rfc822 = (d: string) => new Date(d + 'T08:00:00Z').toUTCString();
const feed = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom" xmlns:dc="http://purl.org/dc/elements/1.1/" xmlns:content="http://purl.org/rss/1.0/modules/content/">
  <channel>
    <title>Le blog de Silvercore</title>
    <link>${SITE_URL}/blog</link>
    <atom:link href="${SITE_URL}/blog/rss.xml" rel="self" type="application/rss+xml" />
    <description>Vie privée, chiffrement, souveraineté numérique et nouvelles des services Silvercore.</description>
    <language>fr-FR</language>
    ${newest ? `<lastBuildDate>${rfc822(newest)}</lastBuildDate>` : ''}
${list.slice(0, 20).map((p) => `    <item>
      <title>${xml(p.title)}</title>
      <link>${SITE_URL}/blog/${p.id}</link>
      <guid isPermaLink="true">${SITE_URL}/blog/${p.id}</guid>
      <pubDate>${rfc822(p.date)}</pubDate>
      <dc:creator>${xml(p.author)}</dc:creator>
      <category>${xml(p.category)}</category>
      <description>${xml(p.excerpt)}</description>
      <content:encoded><![CDATA[${p.html.replace(/]]>/g, ']]]]><![CDATA[>')}]]></content:encoded>
    </item>`).join('\n')}
  </channel>
</rss>
`;
await writeFile(join(DIST, 'blog', 'rss.xml'), feed);

await rm('dist-ssr', { recursive: true, force: true });
console.log(`prerender: ${routes.length} pages, 404.html, sitemap.xml (${entries.length} URLs), blog/rss.xml (${Math.min(list.length, 20)} articles)`);
