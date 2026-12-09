# À faire

## Formulaire de contact : remplacer Formspree
Formspree est une société américaine, ce qui contredit le discours « vos données en Europe ».
- Choisir un remplaçant européen ou auto-hébergé (petit endpoint maison sur nos serveurs qui envoie un e-mail, ou un service européen).
- Brancher les trois boîtes du formulaire : aujourd'hui seuls les messages de `contact@` ont un endpoint ; `support@` et `host@` retombent sur `contact@` (`TOPICS` dans `src/pages/Contact.tsx`).
- Ensuite, mettre à jour :
  - `src/pages/Privacy.tsx` (section 2, puce Formspree) et `src/pages/Legal.tsx` (section 4) ;
  - la note sous le formulaire dans `src/pages/Contact.tsx` ;
  - la réponse « Où sont hébergées mes données ? » dans `src/constants.ts` ;
  - la CSP dans `nginx.conf` (`connect-src` et `form-action` citent `https://formspree.io`).

## Blog
Dernier article : 9 décembre 2026 (Cloud Act). Viser un article par mois : l'accueil affiche les trois plus récents.
- Article Cloud Act : la section 702 du FISA est en cours de reconduction au Congrès (décembre 2026). Dès qu'un vote a lieu, mettre à jour le paragraphe « La surveillance ne vise pas que les Américains » et poser `updated` dans `Blog.json`. Idem quand la Cour de justice jugera le pourvoi Latombe (C-703/25 P).
Procédure dans le README (« Publier un article ») ; le sitemap et le flux RSS se régénèrent seuls au build.
- Ajouter les personnes qui écrivent dans `src/data/authors.ts` (nom, rôle, lien public) et mettre leur clé sur leurs articles : aujourd'hui tout est signé « Équipe Silvercore ».
- En republiant un article actualisé (Chat Control, hébergement), renseigner `updated`.

## Mentions légales
Faire valider la mention « organisation sans structure juridique actuellement déclarée » (`src/pages/Legal.tsx`, `src/pages/Privacy.tsx`) et la mettre à jour dès qu'une structure existe.
