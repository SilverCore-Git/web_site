import { usePageMeta, HOME } from '@/src/seo';
import { MAIN_ACTION, SERVICES, FAQS } from '@/src/constants';
import { QaRows } from '@/src/components/QaRows';
import { BlogService } from '@/src/services/blogService';
import { Arrow, formatDate } from '@/src/components/ui';
import { Engagements } from '@/src/components/Engagements';
import { DotField } from '@/src/components/DotField';

const [note, transfer] = SERVICES;

export function Home() {
  usePageMeta({ title: HOME.title, description: HOME.description, path: '/' });
  const posts = BlogService.getSortedPosts().slice(0, 3);

  return (
    <>
      {/* HERO: no picture. The headline set very large across the page over the blog covers' grid of dots,
          a few of them lit in violet like LEDs (DotField); the lead, the buttons, four facts at the foot.
          Every block marked data-calm sits on flat ground: the grid is cut away under it, cell by cell.
          The grounds tried before (grid-pulse, the dot logo) are noted for later. */}
      <section className="hero hero--statement hero--wide" data-enter aria-labelledby="hero-h">
        <DotField />
        <div className="wrap">
          <div className="hero-text hero__in">
            <div>
              <h1 id="hero-h" data-calm="lines">Des outils numériques chiffrés, hébergés en France</h1>
              <p className="hero__lead" data-calm="lines">
                Silvercore conçoit des outils pour travailler et échanger sans céder vos données. Tout est chiffré,
                vos données restent en France, et nous vivons de nos abonnements, pas de la publicité.
              </p>
              <div className="btn-row" data-calm>
                <a className="btn btn--primary" href={MAIN_ACTION.href}>{MAIN_ACTION.label}<Arrow /></a>
                <a className="btn btn--secondary" href="#engagements">Lire nos engagements</a>
              </div>
            </div>
            <dl className="hero__facts" data-calm>
              <div><dt>Hébergement</dt><dd>En France</dd></div>
              <div><dt>Chiffrement</dt><dd>De bout en bout</dd></div>
              <div><dt>Basés à</dt><dd>Lyon</dd></div>
              <div><dt>Publicité et pisteurs</dt><dd>Aucun</dd></div>
            </dl>
          </div>
        </div>
      </section>

      {/* SERVICES: the family, one card each, each showing its own app at work */}
      <section className="section" id="services" aria-labelledby="services-h">
        <div className="wrap">
          <div className="section-head section-head--split">
            <h2 id="services-h">Nos services. <span className="muted">Gratuits pour l’essentiel.</span></h2>
            <a className="link" href={MAIN_ACTION.href}>Comparer les deux services</a>
          </div>
          <div className="grid fill">
            <article className="card card--row card--open span-6 service-card">
              <div className="service-card__head"><img src={note.icon} alt="" width="40" height="40" /><h3>{note.name}</h3></div>
              <p>Prenez vos notes, classez-les par dossier et écrivez à plusieurs en temps réel. Chaque note est chiffrée.</p>
              <a className="link" href={note.link}>{note.action}</a>
              <div className="panel">
                <div className="shot-crop shot-crop--note"><img src="/assets/img/products/silvernote-note.webp" alt="Une note Silvernote ouverte : une liste de courses avec des cases à cocher" width="1100" height="759" loading="lazy" /></div>
              </div>
            </article>
            <article className="card card--row card--open span-6 service-card">
              <div className="service-card__head"><img src={transfer.icon} alt="" width="40" height="40" /><h3>{transfer.name}</h3></div>
              <p>Envoyez jusqu’à 10&nbsp;Go par un simple lien. Chiffré de bout en bout, supprimé après 30 jours.</p>
              <a className="link" href={transfer.link}>{transfer.action}</a>
              <div className="panel">
                <div className="shot-crop shot-crop--transfer"><img src="/assets/img/products/silvertransfert-card-drop.webp" alt="La zone d’envoi de Silvertransfert : glissez vos fichiers, 10 Go par envoi, chiffré de bout en bout, supprimé après 30 jours" width="960" height="612" loading="lazy" /></div>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* STATEMENT: sovereignty, set large, with the dealt moment (liquid-type) */}
      <section className="section statement" id="souverainete" aria-labelledby="souverainete-h" data-moment="liquid-type">
        <div className="statement__glow" aria-hidden="true"></div>
        <div className="wrap">
          <p className="t-label statement__label">Souveraineté</p>
          <h2 id="souverainete-h" className="mo-lt__type statement__type">Vos données relèvent du droit européen</h2>
          <p className="t-lead statement__lead">
            Une donnée confiée à un cloud américain peut être réclamée par la justice américaine, même stockée en Europe.
            Les nôtres restent en France, hors des géants américains du cloud.
          </p>
          <a className="link" href="/blog/pourquoi-heberger-en-france">Lire pourquoi nous hébergeons en France</a>
        </div>
      </section>

      <Engagements />

      {/* BLOG: the latest articles as rows (a calm section) */}
      <section className="section" id="blog" aria-labelledby="blog-h">
        <div className="wrap">
          <div className="section-head section-head--split">
            <h2 id="blog-h">Le blog. <span className="muted">Vie privée, chiffrement, hébergement.</span></h2>
            <a className="link" href="/blog">Voir tous les articles</a>
          </div>
          <ul className="post-rows post-rows--home">
            {posts.map((post) => (
              <li key={post.id}>
                <a className="post-row" href={`/blog/${post.id}`}>
                  <figure className="post-pic post-row__pic">
                    {post.image && <img src={post.image} alt={post.imageAlt ?? ''} width="1600" height="1067" loading="lazy" />}
                  </figure>
                  <div className="post-row__text">
                    <p className="post-card__meta"><span className="post-card__cat">{post.category}</span><time dateTime={post.date}>{formatDate(post.date)}</time></p>
                    <h3 className="post-row__title">{post.title}</h3>
                    <p className="post-row__excerpt">{post.excerpt}</p>
                  </div>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* FAQ: six last questions as numbered rows, the question left and its answer right, every answer
          open (the engagements' numbering, carried on); the way to the rest and to the support in the head */}
      <section className="section ground-surface" id="questions" aria-labelledby="questions-h">
        <div className="wrap">
          <div className="section-head section-head--row">
            <h2 id="questions-h">Questions. <span className="muted">Ce qu’on nous demande le plus.</span></h2>
            <div className="qa-links">
              <a className="link" href="/faq">Lire toutes les réponses</a>
              <a className="link" href="/contact">Écrire au support</a>
            </div>
          </div>
          <QaRows items={FAQS.filter((f) => f.home)} />
        </div>
      </section>
    </>
  );
}
