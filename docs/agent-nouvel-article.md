# Consigne pour un agent IA : publier un nouvel article de blog

Tu travailles dans le dépôt du site vitrine de Silvercore (React + Vite, pré-généré au build, servi par nginx). Ta mission : ajouter **un** article au blog, de la recherche à la page vérifiée. Suis les étapes dans l'ordre. Ne commite rien sans qu'on te le demande.

Outils : le projet utilise **Bun** (`~/.bun/bin/bun` si `bun` n'est pas dans le PATH). Node n'est pas installé.

---

## 1. Ce que tu dois savoir de Silvercore

Silvercore est une organisation française, basée à Lyon, sans structure juridique déclarée à ce jour. Elle conçoit des outils numériques souverains et sécurisés. Le message de la marque : **vos données restent en Europe, sous le droit européen.**

### Faits autorisés (n'affirme rien d'autre sur Silvercore)

| Sujet | Ce qui est vrai |
|---|---|
| Services | **Silvernote** : notes chiffrées, classées par dossier, écriture à plusieurs en temps réel, synchronisées sur tous les appareils. **Silvertransfert** : envoi de fichiers jusqu'à 10 Go par lien, chiffré de bout en bout en AES-256, supprimé après 30 jours. |
| Hébergement des services | En Europe, **chez des hébergeurs européens** (comme OVHcloud ou Hetzner), hors des géants américains du cloud. |
| Hébergement du site silvercore.fr | Auto-hébergé par Silvercore, sur ses serveurs à Lyon, derrière Cloudflare. |
| Chiffrement | Les services principaux sont chiffrés de bout en bout ; les autres chiffrent les données dans leurs bases. |
| Modèle économique | Version gratuite pour l'essentiel, options par abonnement. Ni publicité, ni pisteurs, ni revente de données. |
| Outils tiers du site | Cloudflare (américain, protection), Formspree (américain, formulaire de contact, remplacement prévu), Umami auto-hébergé (mesure d'audience sans cookie). |
| Contact et suivi | Page d'état : https://status.silvercore.fr · support@silvercore.fr · contact@silvercore.fr |

### Interdits

- N'écris jamais « nos propres serveurs », « serveurs à Lyon » ou « hébergé en France » **à propos des services**.
- Ne prétends jamais qu'aucune entreprise américaine n'intervient chez Silvercore (voir Cloudflare et Formspree).
- Ne promets aucune certification ni qualification (Silvercore n'est notamment pas qualifié SecNumCloud).
- N'invente aucune fonction, aucun chiffre d'utilisateurs, aucun client, aucune date de sortie.

Si l'article a besoin d'un fait sur Silvercore qui n'est pas dans ce tableau, arrête-toi et demande-le.

---

## 2. Choisir et vérifier le sujet

1. Lis `src/data/Blog.json` pour connaître les articles existants : pas de doublon, et repère ceux vers lesquels tu pourras faire un lien.
2. Le blog couvre la vie privée, le chiffrement, la souveraineté numérique, l'hébergement, et les nouvelles des services. Un bon article est utile même à qui n'utilisera jamais Silvercore.

## 3. Rechercher

- Chaque fait, chaque date, chaque citation doit venir d'une source vérifiable, de préférence primaire : texte de loi, décision de justice, rapport parlementaire, autorité (CNIL, ANSSI), documentation officielle.
- Vérifie que l'information est **à jour à la date du jour**. Les sujets juridiques bougent : un texte peut avoir expiré, un recours peut avoir été jugé. En cas de doute, date l'affirmation dans le texte (« en décembre 2026, … »).
- Si un point est incertain ou contesté, dis-le dans l'article plutôt que de trancher. N'invente jamais une citation.
- Garde la liste des affirmations sensibles pour ton compte rendu (étape 9).

## 4. Rédiger

**Ton.** Pédagogique, clair, factuel, pour un lecteur non spécialiste. Phrases courtes. Des exemples concrets. Ni alarmiste, ni publicitaire. Silvercore n'apparaît qu'à la fin, dans une courte section (5 à 8 lignes), sauf si l'article est une annonce.

**Format** (Markdown GFM, rendu par `react-markdown` + `remark-gfm`) :

- Une introduction de 2 ou 3 phrases, sans titre.
- Les sections sous des titres de niveau `###`. Ce sont eux qui construisent la colonne « Dans cet article ». N'utilise ni `#` ni `##`.
- 800 à 1 400 mots pour un article de fond, 300 à 600 pour une annonce.
- Le gras avec parcimonie, un tableau au plus.
- Liens internes **relatifs** : `/blog/<id>`, `/services`, `/faq`. Liens externes en clair sur des mots du texte, jamais d'étiquettes du type `[source](…)`.
- Termine un article de fond par une section `### Sources` : une liste numérotée (titre, éditeur, date, lien).

**Typographie française.** Utilise l'apostrophe typographique ’, les guillemets « » et une espace insécable avant : ; ! ?. La page corrige les apostrophes et les guillemets droits restants (fonction `fr()` de `src/pages/BlogPost.tsx`), mais écris-les correctement dès le départ.

**Titre** : 70 caractères au plus. **Chapô (`excerpt`)** : 140 à 160 caractères ; il sert aussi de description pour Google et pour les aperçus de partage.

## 5. Ajouter l'article dans `src/data/Blog.json`

| Champ | Contenu |
|---|---|
| `id` | Le slug et l'adresse (`/blog/<id>`) : minuscules, sans accents, mots séparés par des tirets. Ne le change plus une fois publié. |
| `title` | Le titre. |
| `excerpt` | Le chapô. |
| `content` | Le Markdown complet. |
| `date` | Date de publication, `AAAA-MM-JJ` (la date du jour). |
| `author` | Une clé de `src/data/authors.ts`. Par défaut `"Équipe Silvercore"`. Pour une personne, ajoute-la d'abord dans `AUTHORS`. |
| `category` | Une catégorie existante : `Sécurité`, `Sécurité & Vie Privée`, `Infrastructure`, `Technologie`, `Annonce`. |
| `image` | `/assets/img/blog/covers/<nom>.svg` (étape 6). |
| `imageAlt` | Une phrase qui décrit la couverture. |
| `updated` | Seulement pour un article existant dont le contenu change vraiment (pas une coquille) : `AAAA-MM-JJ`. La page affiche alors « Mis à jour le … ». |
| `imageCredit`, `imageSource` | Seulement pour une photo externe (crédit et lien). Les couvertures en points n'en ont pas besoin. |

N'édite pas le JSON à la main : les retours à la ligne et les guillemets du Markdown doivent être échappés. Écris le Markdown dans un fichier temporaire, puis ajoute l'entrée à la fin du tableau sans reformater les autres :

```bash
python3 - <<'EOF'
import json
content = open('/chemin/vers/article.md').read().strip()
post = {
  "id": "mon-article",
  "title": "…",
  "excerpt": "…",
  "content": content,
  "date": "2026-12-09",
  "author": "Équipe Silvercore",
  "category": "Sécurité",
  "image": "/assets/img/blog/covers/mon-article.svg",
  "imageAlt": "…",
}
p = 'src/data/Blog.json'; s = open(p).read().rstrip()
block = '\n'.join('  ' + l for l in json.dumps(post, ensure_ascii=False, indent=2).split('\n'))
s = s[:-2] + ',\n' + block + '\n]\n'   # s finit par "}\n]" : on retire "\n]"
json.loads(s)                          # refuse d'écrire un JSON invalide
open(p, 'w').write(s)
EOF
```

L'ordre du tableau n'a pas d'importance : le blog trie par `date`.

## 6. Dessiner la couverture

Toutes les couvertures suivent le même langage : une grille de points sur fond sombre, et le sujet dessiné en allumant certains points en violet et quelques-uns en blanc. Elles sont générées par `scripts/blog-covers.py`.

1. Ajoute dans le script une fonction `def mon_sujet(x, y):`, juste avant la ligne `OUT = sys.argv[2]`. Elle renvoie, pour chaque point de la grille, une couleur :
   - `VIO` : le dessin ;
   - `WHITE` : un ou deux détails qui attirent l'œil ;
   - `DIM` : un violet atténué, pour les éléments secondaires ;
   - `None` : le point de fond.

   Le canevas mesure 1600 × 1066, avec un pas de 18 px. Aide-toi de `rrect()` (rectangle arrondi, distance signée) et `seg()` (distance à un segment), et inspire-toi des fonctions existantes (`lock`, `letter`, `cloud_act`).
2. **Garde le dessin entre x ≈ 420 et x ≈ 1200**, centré : la page article recadre la couverture presque en carré, et tout ce qui dépasse est coupé.
3. Ajoute à la fin du script la ligne `render('mon-article', mon_sujet, 'Description du dessin')`.
4. Génère **seulement** ta couverture. Le script complet attend le fichier world-atlas pour la carte de France, dont tu n'as pas besoin :

```bash
python3 - <<'EOF'
src = open('scripts/blog-covers.py').read().split("\nOUT = sys.argv[2]")[0]
ns = {}; exec(src, ns); ns['OUT'] = 'public/assets/img/blog/covers'
ns['render']('mon-article', ns['mon_sujet'], 'Description du dessin')
EOF
```

5. Regarde le résultat : ouvre le SVG, ou la page de l'article à l'étape 8.

## 7. Relier l'article au reste du site (si c'est pertinent)

- Un lien depuis un article existant sur le même sujet.
- Si l'article répond à une question de la FAQ : le champ `read` de la question dans `src/constants.ts`.
- La section Souveraineté de l'accueil (`src/pages/Home.tsx`) et les Engagements (`src/components/Engagements.tsx`) pointent déjà vers des articles. N'y touche que si le nouvel article est clairement meilleur pour ce lien.

Tu n'as rien d'autre à faire : l'accueil, la page Blog, le sitemap et le flux RSS se mettent à jour seuls au build.

## 8. Vérifier

```bash
bun run lint     # types
bun run build    # build, pré-génération de chaque page, sitemap.xml, blog/rss.xml
```

Puis contrôle que :

- le build annonce une page de plus que le précédent ;
- `dist/blog/<id>.html` existe et contient le bon `<title>` et le `<h1>` ;
- l'article figure dans `dist/sitemap.xml` et dans `dist/blog/rss.xml` ;
- avec `bun run dev`, sur http://localhost:3000/blog/<id>, le sommaire liste tes sections `###`, le tableau éventuel s'affiche, la couverture est entière et centrée, et les liens fonctionnent ;
- la console du navigateur ne montre aucune erreur.

## 9. Rendre compte

Termine par un court compte rendu :

- le titre, l'adresse et le nombre de mots ;
- **les affirmations à vérifier par un humain** (citations, dates, décisions de justice, chiffres), chacune avec sa source ;
- ce qui risque de vieillir vite. Ajoute-le dans `TODO.md`, section Blog, pour qu'une mise à jour (avec `updated`) soit faite au bon moment ;
- les fichiers modifiés : `src/data/Blog.json`, `scripts/blog-covers.py`, la couverture SVG et, le cas échéant, les liens.

## Liste de contrôle

- [ ] Aucun fait sur Silvercore en dehors du tableau de l'étape 1.
- [ ] Sources primaires, à jour à la date du jour, et listées dans `### Sources`.
- [ ] Titre ≤ 70 caractères, chapô de 140 à 160 caractères.
- [ ] Sections en `###`, liens internes relatifs, typographie française.
- [ ] Entrée ajoutée à la fin de `Blog.json`, JSON valide, catégorie existante.
- [ ] Couverture en points, dessin centré entre x ≈ 420 et 1200.
- [ ] `bun run lint` et `bun run build` passent ; la page, le sitemap et le RSS contiennent l'article.
- [ ] Compte rendu avec les affirmations à vérifier.
