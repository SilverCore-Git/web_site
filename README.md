# Silvercore : site vitrine

Le site de [silvercore.fr](https://www.silvercore.fr), qui présente les services Silvercore (Silvernote, Silvertransfert), le blog, la FAQ, le contact et les pages légales.

C'est une application React 19 + TypeScript construite avec Vite. Au build, chaque page est pré-générée en HTML (contenu, titre, description, URL canonique, données structurées), puis le tout est servi en statique par nginx dans une image Docker.

## Démarrer

Le projet utilise [Bun](https://bun.sh) (`bun.lock`).

```bash
bun install
bun run dev        # http://localhost:3000
```

| Commande          | Rôle                                     |
|-------------------|------------------------------------------|
| `bun run dev`     | serveur de dev sur le port 3000          |
| `bun run build`   | build, pré-génération des pages et sitemap dans `dist/` |
| `bun run preview` | sert le build localement                 |
| `bun run lint`    | vérification des types (`tsc --noEmit`)  |
| `bun run clean`   | supprime `dist/` et `dist-ssr/`          |

## Arborescence

```
index.html              meta par défaut (page d'accueil)
src/
  main.tsx              démarrage dans le navigateur (reprend le HTML pré-généré)
  entry-server.tsx      rendu d'une page en HTML, pour la pré-génération
  App.tsx               routes (react-router), article chargé à part (Markdown)
  constants.ts          nom du site, liens de navigation, services, engagements
  seo.ts                usePageMeta : titre, description, URL canonique, JSON-LD par page
  kit.ts                charge le runtime du design system (public/assets/kit)
  transitions.ts        transitions de sortie et d'entrée entre les pages
  components/           Layout (Navbar, Footer), ui, EuropeMap
  pages/                Home, Services, Blog, BlogPost, FAQ, Contact, Legal, Privacy, NotFound
  services/blogService.ts  lecture et tri des articles
  data/Blog.json        les articles du blog
  data/europeMap.ts     données de la carte du hero
public/
  assets/kit/           design system (scripts lus une fois au chargement)
  assets/img/, logo/    images, couvertures du blog, logos
  boot.js               classes posées dans <head> avant l'affichage (hors ligne pour la CSP)
  robots.txt
scripts/prerender.ts    écrit chaque page en HTML, la 404 et sitemap.xml (dernière étape du build)
scripts/blog-covers.py  génère les couvertures SVG en matrice de points
```

Les liens internes sont de vrais `<a href>` (rechargement complet) : les scripts du kit ne lisent le DOM qu'une fois au démarrage, voir `src/kit.ts`.

## Publier un article

Pour confier l'article à un agent IA (recherche, rédaction, couverture, vérifications) : [docs/agent-nouvel-article.md](docs/agent-nouvel-article.md).

1. Ajouter une entrée dans `src/data/Blog.json` :

   ```json
   {
     "id": "mon-article",
     "title": "…",
     "excerpt": "…",
     "content": "Markdown (GFM)…",
     "date": "2026-11-19",
     "author": "Équipe Silvercore",
     "updated": "2026-12-01",
     "category": "Sécurité",
     "image": "/assets/img/blog/covers/mon-article.svg",
     "imageAlt": "…"
   }
   ```

   - `author` est une clé de `src/data/authors.ts` (nom, rôle, lien). Une personne nommée s'affiche sous le titre et dans la signature ; une clé inconnue retombe sur « Équipe Silvercore ».
   - `updated` (optionnel, `AAAA-MM-JJ`) : quand le contenu change vraiment. L'article affiche « Mis à jour le », et le sitemap et les données structurées prennent cette date. La date de publication `date` ne bouge pas.
   - `imageCredit` et `imageSource` sont optionnels.

   L'article est servi sur `/blog/<id>` ; les articles sont triés par `date`. Au prochain build, il est pré-généré et ajouté au sitemap et au flux RSS (`/blog/rss.xml`, texte complet des 20 derniers).
   Pour qu'une réponse de la FAQ y renvoie, mettre son id dans `read` (`FAQS`, `src/constants.ts`).
2. Pour une couverture dans le style du site, ajouter le sujet dans `scripts/blog-covers.py` puis :

   ```bash
   python3 scripts/blog-covers.py <countries-50m.json de world-atlas> public/assets/img/blog/covers
   ```

## Déploiement

- `Dockerfile` : build avec Bun (`bun install --frozen-lockfile`, lit `bun.lock`), puis image `nginx:alpine` qui sert `dist/`. `nginx.conf` sert `/services` depuis `services.html`, répond aux adresses inconnues par `404.html` avec le statut 404, compresse, envoie les en-têtes de sécurité (CSP, HSTS…), garde `/_app/` (fichiers hashés de Vite) en cache un an et `/assets/` un jour.
- La CSP n'autorise que les scripts du site et `u.silvercore.fr` (mesure d'audience), et les envois vers `formspree.io` : tout nouvel outil externe doit y être ajouté, et la page Confidentialité mise à jour.
- `.github/workflows/docker.yml` : à chaque push sur `main` ou tag `v*`, l'image est construite et poussée sur `ghcr.io/silvercore-git/web-site` (tags `latest`, branche/tag et sha). Secrets nécessaires : `GHCR_USER`, `GHCR_TOKEN` (PAT avec `write:packages`).

Pour tester l'image en local :

```bash
docker build -t silvercore-site .
docker run --rm -p 8080:80 silvercore-site   # http://localhost:8080
```
