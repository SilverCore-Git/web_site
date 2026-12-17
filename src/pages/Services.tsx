import { usePageMeta } from '@/src/seo';
import { SERVICES } from '@/src/constants';
import { Arrow, Check, PageHead } from '@/src/components/ui';

export function Services() {
  usePageMeta({ title: 'Services : notes et transferts de fichiers chiffrés · Silvercore', description: 'Silvernote pour des notes chiffrées et partagées, Silvertransfert pour envoyer jusqu’à 10 Go chiffrés de bout en bout. Gratuits, vos données en Europe.', path: '/services' });
  return (
    <section className="section section--page" aria-labelledby="services-h">
      <div className="wrap">
        <PageHead
          id="services-h"
          title="Les services Silvercore"
          lead="Des services européens et souverains, pensés pour la sécurité : chiffrés, vos données restent en Europe, chez des hébergeurs européens."
        />
        <div className="stack-services">
          {SERVICES.map((s) => (
            <div className="grid grid--top service-row" id={s.id} key={s.id}>
              <div className="span-5 stack-5">
                <div className="service-row__head">
                  <img src={s.icon} alt="" width="48" height="48" />
                  <h2>{s.name}</h2>
                </div>
                <p className="t-lead">{s.description}</p>
                <ul>
                  {s.points.map((p) => <li key={p}><Check /><span>{p}</span></li>)}
                </ul>
                <div className="btn-row">
                  <a className="btn btn--primary" href={s.link}>{s.action}<Arrow /></a>
                </div>
              </div>
              {/* the picture shows the service; the button above is its one way in */}
              <div className={`service-shot span-6 start-7${s.id === 'silvertransfert' ? ' service-shot--phone' : ''}`}>
                <img src={s.preview} alt={s.previewAlt} width={s.previewSize[0]} height={s.previewSize[1]} loading="lazy" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
