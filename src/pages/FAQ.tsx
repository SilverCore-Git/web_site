import { usePageMeta } from '@/src/seo';
import { FAQS, FAQ_GROUPS } from '@/src/constants';
import { QaRows } from '@/src/components/QaRows';
import { PageHead } from '@/src/components/ui';

export function FAQ() {
  usePageMeta({ title: 'Questions fréquentes · Silvercore', description: 'Gratuité, chiffrement, hébergement, revente de données, support : les réponses aux questions les plus posées sur Silvercore et ses services.', path: '/faq' });
  return (
    <section className="section section--page" aria-labelledby="faq-h">
      <div className="wrap">
        <div className="stack-4">
          <PageHead id="faq-h" title="Questions fréquentes" lead="Sur Silvercore, nos services et ce que nous faisons de vos données." />
          <a className="link" href="/contact">Poser une autre question</a>
        </div>
        {FAQ_GROUPS.map((g) => {
          const items = FAQS.filter((f) => f.group === g);
          const start = FAQS.indexOf(items[0]) + 1;
          return (
            <div className="qa-group" key={g}>
              <h2 className="t-label qa-group__label">{g}</h2>
              <QaRows items={items} start={start} />
            </div>
          );
        })}
      </div>
    </section>
  );
}
