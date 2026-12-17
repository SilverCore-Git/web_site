import { usePageMeta } from '@/src/seo';
import { PageHead } from '@/src/components/ui';
import { SOCIALS } from '@/src/constants';

export function Legal() {
  usePageMeta({ title: 'Mentions légales · Silvercore', description: 'Les mentions légales du site silvercore.fr : éditeur, hébergement et conditions d’utilisation.', path: '/legal' });
  return (
    <section className="section section--page" aria-labelledby="legal-h">
      <div className="wrap">
        <div className="grid grid--top">
          <div className="span-5">
            <PageHead id="legal-h" title="Mentions légales">
              <p className="page-head__date">Dernière mise à jour : <time dateTime="2026-12-09">9 décembre 2026</time></p>
            </PageHead>
          </div>
          <div className="span-6 start-7 legal">
            <h2>1. Éditeur du site</h2>
            <p>Silvercore, organisation sans structure juridique actuellement déclarée, basée à Lyon (France).</p>
            <p>Directeur de la publication : Félix Cornudet</p>
            <p>E-mail : <a href="mailto:contact@silvercore.fr">contact@silvercore.fr</a></p>

            <h2>2. Hébergeur</h2>
            <p>Le site est hébergé par Silvercore, sur ses propres serveurs.</p>
            <p>Adresse : 69004 - Lyon - France</p>
            <p>Le site passe par Cloudflare, Inc. (101 Townsend St, San Francisco, CA 94107, États-Unis) pour sa protection contre les attaques et les robots, et pour son cache.</p>

            <h2>3. Responsabilité</h2>
            <ul>
              <li>Les informations présentes sur le site sont fournies à titre indicatif.</li>
              <li>Silvercore ne saurait être tenu responsable des dommages liés à l’utilisation du site ou à des erreurs de contenu.</li>
              <li>L’utilisation du site se fait sous la responsabilité de l’utilisateur.</li>
            </ul>

            <h2>4. Données personnelles</h2>
            <p>Lorsque vous utilisez le formulaire de contact, votre nom, votre e-mail et votre message nous parviennent par Formspree (société américaine). Ils servent uniquement à vous répondre, puis sont supprimés.</p>
            <p>Les journaux techniques de nos serveurs et de Cloudflare servent uniquement à la sécurité. Les visites sont comptées sans cookie, par un outil que nous hébergeons nous-mêmes.</p>
            <p>Le détail, outil par outil, et vos droits au titre du RGPD sont dans la <a href="/privacy">politique de confidentialité</a>.</p>

            <h2>5. Cookies</h2>
            <p>Le site ne dépose aucun cookie. Seul Cloudflare peut déposer un cookie technique de sécurité.</p>

            <h2>6. Contact</h2>
            <ul>
              <li>E-mail : <a href="mailto:contact@silvercore.fr">contact@silvercore.fr</a></li>
              <li>Discord : <a href={SOCIALS.discordSupport}>serveur support</a></li>
              <li>Discord : <a href={SOCIALS.discord}>serveur général</a></li>
            </ul>
            <p>Nous nous efforçons de répondre dans les plus brefs délais.</p>

            <h2>7. Mise à jour</h2>
            <p>Ces mentions légales peuvent être modifiées à tout moment afin de rester conformes à la législation en vigueur.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
