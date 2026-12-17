import { useEffect, useRef, useState } from 'react';
import { usePageMeta } from '@/src/seo';
import { Arrow, PageHead } from '@/src/components/ui';
import { QaRows } from '@/src/components/QaRows';
import { SOCIALS, STATUS_URL, FAQS } from '@/src/constants';

/* CONTACT: the site's page head (title, lead), then two columns as on the other pages: every way to
   reach us as rows on the left (the mailboxes, Discord, the status page), the form in a card on the right.
   Under them, the home page's questions section, with the questions people ask before writing.

   The form's topic routes the message: a problem on a service to support@, a question or an idea to
   contact@, our infrastructures to host@. Each mailbox has its own Formspree form (Formspree delivers a
   form to one address); a topic whose form is not set yet falls back to contact@, and the line under the
   choices always names the address the message will really reach. Without script the form posts to contact@. */

const CONTACT = { mail: 'contact@silvercore.fr', endpoint: 'https://formspree.io/f/xvzdjvoy' };

const TOPICS = [
  // endpoint: '' until that mailbox's Formspree form exists (https://formspree.io/f/<id>)
  { id: 'support', label: 'Un souci sur un service', mail: 'support@silvercore.fr', endpoint: '',
    subject: 'Support', placeholder: 'Le service, ce que vous faisiez, ce qui s’est passé…' },
  { id: 'contact', label: 'Une question, une idée', mail: CONTACT.mail, endpoint: CONTACT.endpoint,
    subject: 'Contact', placeholder: 'Votre question ou votre idée…' },
  { id: 'host', label: 'Nos infrastructures', mail: 'host@silvercore.fr', endpoint: '',
    subject: 'Infrastructures', placeholder: 'Votre projet, vos besoins d’hébergement…' },
] as const;

const WAYS: { group: string; rows: { href: string; label: string; what: string }[] }[] = [
  { group: 'Par e-mail', rows: [
    { href: 'mailto:support@silvercore.fr', label: 'support@silvercore.fr', what: 'pour l’aide sur un service' },
    { href: 'mailto:contact@silvercore.fr', label: 'contact@silvercore.fr', what: 'pour une question, une idée, la presse' },
    { href: 'mailto:host@silvercore.fr', label: 'host@silvercore.fr', what: 'pour nos infrastructures' },
  ] },
  { group: 'Sur Discord', rows: [
    { href: SOCIALS.discordSupport, label: 'Le serveur support', what: 'pour une aide rapide' },
    { href: SOCIALS.discord, label: 'Le serveur Silvercore', what: 'pour la communauté' },
  ] },
  { group: 'Un service ne répond plus ?', rows: [
    { href: STATUS_URL, label: 'La page d’état', what: 'nos serveurs, nos API et nos bases, en direct' },
  ] },
];

const QUESTIONS = [
  'Un service ne répond plus, que faire ?',
  'Comment contacter le support ?',
  'Où sont hébergées mes données ?',
  'Silvercore revend-il mes données ?',
].map((q) => FAQS.find((f) => f.question === q)).filter((f): f is (typeof FAQS)[number] => !!f);

export function Contact() {
  usePageMeta({ title: 'Contacter Silvercore', description: 'Une question, un bug ou une idée pour nos services ? Écrivez à l’équipe Silvercore : par le formulaire, par e-mail ou sur notre Discord.', path: '/contact' });
  const [topicId, setTopicId] = useState<(typeof TOPICS)[number]['id']>('support');
  const topic = TOPICS.find((t) => t.id === topicId)!;
  // where this topic's message really goes (the kit reads data-endpoint when the form is sent)
  const to = topic.endpoint ? topic : CONTACT;
  const form = useRef<HTMLFormElement>(null);

  // the kit empties the form once it is sent: the topic goes back to its first choice with it
  useEffect(() => {
    const f = form.current;
    const reset = () => setTopicId('support');
    f?.addEventListener('reset', reset);
    return () => f?.removeEventListener('reset', reset);
  }, []);

  return (
    <>
      <section className="section section--page contact" aria-labelledby="contact-h">
        <div className="wrap">
          <PageHead id="contact-h" title="Contacter Silvercore"
            lead="Une question, un bug ou une idée pour nos services : écrivez-nous. Nous sommes à Lyon, et une personne de l’équipe répond à chaque message." />
          <div className="grid grid--top contact__cols">
            <div className="span-5 contact-ways">
              {WAYS.map((w) => (
                <div key={w.group} className="contact-ways__group">
                  <h2 className="contact-ways__h">{w.group}</h2>
                  <ul>
                    {w.rows.map((r) => (
                      <li key={r.href}><a href={r.href}>{r.label}</a><span>{r.what}</span></li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            <div className="card span-7 start-6 contact-card">
              <h2 className="contact-card__h">Votre message</h2>
              <p className="contact-form__required">Tous les champs sont obligatoires.</p>
              <form
                ref={form}
                className="form contact-form"
                action={CONTACT.endpoint}
                method="post"
                data-endpoint={to.endpoint}
                data-sent="Votre message est envoyé. Nous vous répondons par e-mail."
                data-sending="Envoi en cours…"
                data-failed="L’envoi n’a pas abouti. Réessayez, ou écrivez-nous directement par e-mail."
                data-fix="{n} champ(s) à corriger."
                noValidate
              >
                <fieldset className="topics field--full">
                  <legend>C’est à propos de</legend>
                  <div className="topics__row">
                    {TOPICS.map((t) => (
                      <label key={t.id} className="topic">
                        <input type="radio" name="sujet" value={t.subject} checked={t.id === topicId}
                          onChange={() => setTopicId(t.id)} aria-describedby="f-topic-err" />
                        <span>{t.label}</span>
                      </label>
                    ))}
                  </div>
                  <p className="field__error" id="f-topic-err" hidden></p>
                  <p className="topics__to" aria-live="polite">
                    Votre message arrive à <a href={`mailto:${to.mail}`}>{to.mail}</a>.
                  </p>
                </fieldset>
                <input type="hidden" name="_subject" value={`[${topic.subject}] Message depuis silvercore.fr`} />

                <div className="field">
                  <label htmlFor="f-name">Nom</label>
                  <input id="f-name" name="name" type="text" autoComplete="name" required aria-describedby="f-name-err" />
                  <p className="field__error" id="f-name-err" hidden>Écrivez votre nom.</p>
                </div>
                <div className="field">
                  <label htmlFor="f-email">E-mail</label>
                  <input id="f-email" name="email" type="email" autoComplete="email" inputMode="email" required aria-describedby="f-email-err" />
                  <p className="field__error" id="f-email-err" hidden>Écrivez une adresse e-mail avec un @, comme nom@exemple.fr.</p>
                </div>
                <div className="field field--full">
                  <label htmlFor="f-message">Message</label>
                  <textarea id="f-message" name="message" rows={7} required placeholder={topic.placeholder} aria-describedby="f-message-err"></textarea>
                  <p className="field__error" id="f-message-err" hidden>Écrivez votre message.</p>
                </div>
                <div className="btn-row"><button className="btn btn--primary" type="submit">Envoyer le message<Arrow /></button></div>
                <p className="form__status" role="status" data-form-status></p>
                <p className="contact-form__note">Votre nom, votre e-mail et votre message servent seulement à vous répondre. Ils passent par Formspree, un prestataire américain (<a href="/privacy">ce que voit Formspree</a>) : pour l’éviter, écrivez-nous directement par e-mail.</p>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* BEFORE WRITING: the home page's questions section, with the questions asked before writing */}
      <section className="section ground-surface" id="questions" aria-labelledby="questions-h">
        <div className="wrap">
          <div className="section-head section-head--row">
            <h2 id="questions-h">Avant d’écrire. <span className="muted">Peut-être déjà la réponse.</span></h2>
            <div className="qa-links">
              <a className="link" href="/faq">Lire toutes les réponses</a>
            </div>
          </div>
          <QaRows items={QUESTIONS} />
        </div>
      </section>
    </>
  );
}
