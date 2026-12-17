import { usePageMeta } from '@/src/seo';
import { PageHead } from '@/src/components/ui';

/* What silvercore.fr really does with a visitor's data, tool by tool. Keep it true: when a tool of the
   site changes (index.html, nginx.conf, the contact form), this page changes with it. */
export function Privacy() {
  usePageMeta({ title: 'Politique de confidentialité · Silvercore', description: 'Les données personnelles que Silvercore traite sur silvercore.fr, avec quels outils, pourquoi et combien de temps, et comment exercer vos droits.', path: '/privacy' });
  return (
    <section className="section section--page" aria-labelledby="privacy-h">
      <div className="wrap">
        <div className="grid grid--top">
          <div className="span-5">
            <PageHead id="privacy-h" title="Politique de confidentialité">
              <p className="page-head__date">Dernière mise à jour : <time dateTime="2026-12-09">9 décembre 2026</time></p>
            </PageHead>
          </div>
          <div className="span-6 start-7 legal">
            <h2>1. Qui est responsable</h2>
            <p>Silvercore, organisation sans structure juridique actuellement déclarée, basée à Lyon (France).</p>
            <p>Responsable de la publication : Félix Cornudet</p>
            <p>E-mail : <a href="mailto:contact@silvercore.fr">contact@silvercore.fr</a></p>
            <p>Cette page porte sur le site silvercore.fr.</p>

            <h2>2. Ce que voit chaque outil du site</h2>
            <ul>
              <li><strong>Nos serveurs, à Lyon.</strong> Le site silvercore.fr est hébergé par nos soins, sur nos serveurs à Lyon. Comme tout serveur web, ils voient votre adresse IP et la page demandée, le temps de vous l’envoyer et dans des journaux techniques gardés pour la sécurité.</li>
              <li><strong>Cloudflare (société américaine).</strong> Le site passe par Cloudflare, qui le protège contre les attaques et les robots et en garde une copie en cache. Cloudflare voit donc votre adresse IP, votre navigateur et les pages demandées, et peut déposer un cookie technique de sécurité. Silvercore n’exploite pas ces données.</li>
              <li><strong>La mesure d’audience.</strong> Nous comptons les visites avec Umami, un outil libre que nous hébergeons nous-mêmes (u.silvercore.fr). Il ne dépose aucun cookie, ne vous suit pas d’un site à l’autre et ne garde pas votre adresse IP : nous voyons des totaux (pages vues, pays, type d’appareil), jamais une personne.</li>
              <li><strong>Le formulaire de contact : Formspree (société américaine).</strong> Si vous nous écrivez par le formulaire, votre nom, votre e-mail et votre message passent par Formspree, qui nous les transmet par e-mail. Ils servent seulement à vous répondre. Nous prévoyons de remplacer Formspree par une solution européenne. D’ici là, pour qu’aucun tiers ne voie votre message, écrivez-nous directement à <a href="mailto:contact@silvercore.fr">contact@silvercore.fr</a>.</li>
              <li><strong>Les polices de caractères</strong> sont servies par nos serveurs : aucune requête ne part vers Google ni vers un autre fournisseur.</li>
            </ul>
            <p>Nous ne vendons aucune donnée et n’affichons aucune publicité.</p>

            <h2>3. Combien de temps</h2>
            <ul>
              <li>Les messages reçus : le temps de traiter votre demande, puis ils sont supprimés.</li>
              <li>Les journaux techniques de nos serveurs : une durée limitée, pour la sécurité seulement.</li>
              <li>Les statistiques de visite : sans limite, puisqu’elles ne concernent personne en particulier.</li>
            </ul>

            <h2>4. Cookies</h2>
            <p>Le site lui-même ne dépose aucun cookie : ni publicité, ni suivi, ni mesure d’audience. Le seul cookie possible est celui de sécurité de Cloudflare, strictement nécessaire à la protection du site, qui ne demande donc pas votre accord.</p>

            <h2>5. Sécurité</h2>
            <ul>
              <li>Les connexions sont chiffrées (HTTPS), et le navigateur est tenu de les garder chiffrées (HSTS).</li>
              <li>Le site n’accepte de charger que ses propres scripts et celui de sa mesure d’audience (politique de sécurité du contenu).</li>
            </ul>

            <h2>6. Vos droits</h2>
            <p>Au titre du RGPD, vous pouvez demander l’accès à vos données, leur rectification, leur effacement ou leur portabilité, et vous opposer à un traitement ou le faire limiter. Écrivez à <a href="mailto:contact@silvercore.fr">contact@silvercore.fr</a> : nous répondons sous un mois au plus.</p>
            <p>Si notre réponse ne vous satisfait pas, vous pouvez saisir la CNIL (<a href="https://www.cnil.fr/fr/plaintes">cnil.fr</a>).</p>

            <h2>7. Mise à jour de cette politique</h2>
            <p>Nous mettons cette page à jour chaque fois que le site change d’outil. La date en haut de page indique la dernière modification.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
