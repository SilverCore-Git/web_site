export const SITE_NAME = 'Silvercore';

export const STATUS_URL = 'https://status.silvercore.fr';

export const MAIN_ACTION = { label: 'Voir nos services', href: '/services' };

export const SOCIALS = {
  instagram: 'https://taap.it/silvercore.insta',
  discord: 'https://taap.it/silvercore.discord',
  discordSupport: 'https://taap.it/silvercore.discord.support',
  github: 'https://taap.it/silvercore.github',
};

export const SERVICES = [
  {
    id: 'silvernote',
    name: 'Silvernote',
    short: 'Notes chiffrées et partagées',
    description: 'L’app de prise de notes gratuite. Classez vos cours, vos courses et vos projets par dossier.',
    points: [
      'Chaque note est chiffrée avant d’être enregistrée.',
      'Écrivez à plusieurs en temps réel sur la même note.',
      'Vos notes se synchronisent sur tous vos appareils.',
    ],
    status: 'Disponible',
    action: 'Essayer Silvernote',
    link: 'https://www.silvernote.fr',
    icon: '/assets/logo/snote/favicon.svg',
    preview: '/assets/img/mockup_mcbook_silvernote.png',
    previewAlt: 'Silvernote ouvert sur un ordinateur portable, avec des notes classées par dossier',
  },
  {
    id: 'silvertransfert',
    name: 'Silvertransfert',
    short: 'Envois chiffrés jusqu’à 10 Go',
    description: 'Envoyez des fichiers jusqu’à 10 Go, gratuitement, par un simple lien.',
    points: [
      'Chiffrement de bout en bout en AES-256 : personne ne voit vos fichiers, pas même nous.',
      'Le fichier et son lien sont supprimés après 30 jours.',
      'Hébergé sur nos serveurs en France.',
    ],
    status: 'Nouveau',
    action: 'Envoyer un fichier',
    link: 'https://www.silvertransfert.fr',
    icon: '/assets/logo/stransfert/favicon.png',
    preview: '/assets/img/products/silvertransfert-phone.webp',
    previewAlt: 'Silvertransfert sur un téléphone : trois fichiers prêts à partir, chiffrés de bout en bout et supprimés après 30 jours',
  },
];

/** The questions, in groups for /faq. `home: true` marks the six the home page shows: the buyer's last
    questions (price, account, deleting, help), not the engagements the section above already states. */
export const FAQ_GROUPS = ['Silvercore', 'Prix et compte', 'Vos données', 'Aide'] as const;

export const FAQS: { question: string; answer: string; group: (typeof FAQ_GROUPS)[number]; home?: boolean }[] = [
  {
    group: 'Silvercore', home: true,
    question: 'Qu’est-ce que Silvercore ?',
    answer: 'Une organisation française, basée à Lyon, qui conçoit des services numériques chiffrés et hébergés en France. Aujourd’hui : Silvernote pour les notes, Silvertransfert pour les fichiers.',
  },
  {
    group: 'Silvercore',
    question: 'Pourquoi Silvercore plutôt qu’un géant du numérique ?',
    answer: 'Parce que nous vivons de nos abonnements, pas de vos données : pas de publicité ciblée, pas de pisteurs, pas de revente. Et vos données restent en France, sous le droit européen.',
  },
  {
    group: 'Prix et compte', home: true,
    question: 'Les services sont-ils gratuits ?',
    answer: 'Oui, pour l’essentiel. Chaque service a une version gratuite, et des options en plus par abonnement.',
  },
  {
    group: 'Prix et compte', home: true,
    question: 'Faut-il créer un compte ?',
    answer: 'Pas toujours. Certains services s’utilisent sans compte. Un compte sert à sauvegarder vos données et à débloquer toutes les fonctions.',
  },
  {
    group: 'Prix et compte', home: true,
    question: 'Comment supprimer mon compte et mes données ?',
    answer: 'Écrivez à support@silvercore.fr. Nous effaçons vos données et vous répondons sous un mois au plus, comme le prévoit le RGPD.',
  },
  {
    group: 'Vos données',
    question: 'Mes données sont-elles vraiment chiffrées ?',
    answer: 'Oui. Nos services principaux sont chiffrés de bout en bout. Les autres chiffrent vos données dans leurs bases : rien n’est stocké en clair.',
  },
  {
    group: 'Vos données',
    question: 'Où sont hébergées mes données ?',
    answer: 'En France, sur nos serveurs. Les rares outils externes que nous utilisons sont français ou européens, et soumis au RGPD.',
  },
  {
    group: 'Vos données',
    question: 'Silvercore revend-il mes données ?',
    answer: 'Non, jamais. Nous ne vendons pas vos données et ne les utilisons pas à des fins publicitaires.',
  },
  {
    group: 'Aide', home: true,
    question: 'Un service ne répond plus, que faire ?',
    answer: 'Regardez d’abord la page d’état : elle suit nos serveurs, nos API et nos bases en direct. Si rien n’y est signalé, écrivez-nous.',
  },
  {
    group: 'Aide', home: true,
    question: 'Comment contacter le support ?',
    answer: 'Par e-mail à support@silvercore.fr, par le formulaire de contact ou sur notre serveur Discord de support.',
  },
];
