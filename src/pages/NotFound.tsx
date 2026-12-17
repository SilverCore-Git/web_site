import { usePageMeta } from '@/src/seo';
import { PageHead } from '@/src/components/ui';
import { SERVICES } from '@/src/constants';

/* 404: any address the site does not know. nginx sends this page (prerendered as 404.html) with the
   404 status; the ways on from here are the ones a lost visitor most likely wanted. */
export function NotFound() {
  usePageMeta({ title: 'Page introuvable · Silvercore', description: 'Cette page n’existe pas ou a été déplacée.', path: '/404', noindex: true });
  return (
    <section className="section section--page" aria-labelledby="notfound-h">
      <div className="wrap stack-5">
        <PageHead id="notfound-h" title="Cette page n’existe pas"
          lead="Le lien est peut-être ancien, ou l’adresse a été mal recopiée. Voici où aller ensuite." />
        <ul className="notfound__links">
          <li><a className="link" href="/">L’accueil de Silvercore</a></li>
          {SERVICES.map((s) => <li key={s.id}><a className="link" href={s.link}>{s.name}</a></li>)}
          <li><a className="link" href="/blog">Tous les articles</a></li>
          <li><a className="link" href="/contact">Nous écrire</a></li>
        </ul>
      </div>
    </section>
  );
}
