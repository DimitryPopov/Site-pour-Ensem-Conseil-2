# Site ENSEM Conseil

Site vitrine d'ENSEM Conseil, hébergé sur Cloudflare. L'interface est écrite avec React, Vite
et Tailwind CSS. Un Worker Cloudflare enregistre les demandes du formulaire de contact dans
une base D1 (le SQLite hébergé de Cloudflare).

Le dépôt vient d'un export Figma Make
([maquette d'origine](https://www.figma.com/design/On0CZRc2Ebf70jjaTsQhUe/Site-pour-Ensem-Conseil)).
Le code a ensuite été repris à la main : un nouvel export depuis Figma Make écraserait ces
modifications.

## Prérequis

- Node.js 22.12 ou plus récent (`node -v` affiche la version installée).
- Pour la mise en ligne : un accès au compte Cloudflare qui porte le site.

## Commandes

Toutes les commandes se lancent depuis la racine du projet.

| Commande | Rôle |
| --- | --- |
| `npm install` | Télécharge les dépendances dans `node_modules/`. À faire une fois, puis à chaque changement de `package.json`. |
| `npm run dev` | Lance le site en développement sur http://localhost:5173. Le Worker et une base D1 locale tournent dans le même serveur : le formulaire enregistre réellement les demandes, sur la machine uniquement. |
| `npm run build` | Construit le site et le Worker dans `dist/`. |
| `npm run preview` | Sert la version construite en local, pour un dernier contrôle avant mise en ligne. |
| `npm run deploy` | Construit puis met en ligne sur Cloudflare. |
| `npm run typecheck` | Vérifie les types TypeScript, sans rien construire. |
| `npm run list-requests` | Affiche les demandes de la base locale (celles reçues pendant `npm run dev`). |
| `npm run list-requests:online` | Affiche les demandes de la base en ligne. |

## Organisation du code

```
index.html                  Page HTML unique : titre, description, balises de partage
wrangler.jsonc              Configuration Cloudflare : Worker, fichiers statiques, base D1, anti-spam
public/                     Fichiers servis tels quels (favicon.svg, robots.txt)
src/
  main.tsx                  Point d'entrée de l'interface
  styles/theme.css          Couleurs de la charte et styles de base
  app/
    routes.ts               Liste des pages et de leurs adresses
    pages/                  Une page par fichier (Home, Services, About, Projects, Contact, ...)
    components/             Éléments partagés (Header, Footer, PageHero, PhotoPlaceholder, ...)
    content/contactDetails.ts   Coordonnées affichées sur le site (source unique)
    services/contactRequests.ts Envoi du formulaire vers l'API
    theme/accents.ts        Couleurs d'accent sous forme de classes Tailwind
worker/
  index.js                  Worker : route POST /api/contact-requests
  validation.js             Contrôle des champs reçus
  database.js               Création de la table et insertion (D1)
.wrangler/                  État local de Cloudflare, dont la base locale (jamais dans git)
```

## Formulaire de contact et base de données

Le formulaire de la page Contact envoie la demande à `POST /api/contact-requests`.
Le Worker contrôle les champs puis ajoute une ligne dans la table `contact_requests`
de la base D1 `ensem-conseil-demandes` :

| Colonne | Contenu |
| --- | --- |
| `id` | Numéro de la demande |
| `name`, `email` | Nom et adresse e-mail (obligatoires) |
| `company`, `phone` | Entreprise et téléphone (facultatifs, `NULL` si vides) |
| `project_type` | Type de projet choisi dans la liste |
| `message` | Message |
| `created_at` | Date et heure de réception, en UTC |

Il existe deux bases distinctes, de même structure :

- **la base locale**, dans `.wrangler/`, utilisée par `npm run dev` et `npm run preview` ;
- **la base en ligne**, dans le compte Cloudflare, utilisée par le site déployé.

La table est créée automatiquement à la première demande. Tant qu'aucune demande n'a été
envoyée, la base locale ne contient donc pas encore de table et `npm run list-requests`
répond « no such table ».

- **Lire les demandes** : `npm run list-requests` (locale) ou `npm run list-requests:online`
  (en ligne). La base en ligne se consulte aussi dans le tableau de bord Cloudflare,
  rubrique D1.
- **Vider la base locale** : arrêter `npm run dev` puis supprimer le dossier `.wrangler/`.
- **Protections** : longueur et format des champs contrôlés par le Worker, champ piège
  invisible contre les robots, 5 demandes au plus par minute et par adresse IP
  (réglage `ratelimits` de `wrangler.jsonc`).
- **Confidentialité** : `.wrangler/` contient des données personnelles et reste hors de git.

C'est une base de démonstration : il n'y a ni interface d'administration ni notification
par e-mail à la réception d'une demande.

## Photos à fournir

Les images de la maquette ont été retirées. Chaque emplacement affiche « Photo n » en
attendant le choix de l'équipe marketing.

| Emplacement | Page | Position | Format |
| --- | --- | --- | --- |
| Photo 1 | Accueil | Bandeau du haut, à droite du titre | Paysage 16:9 |
| Photo 2 | Accueil | Section « Pourquoi choisir ENSEM Conseil ? », à gauche | Paysage 16:9 |
| Photo 3 | À propos | Section « Notre mission », à gauche | Paysage 16:9 |
| Photo 4 | À propos | Section « L'ENSEM », à droite | Paysage 16:9 |

Pour installer une photo : déposer le fichier dans `src/assets/`, l'importer dans la page,
puis remplacer `<PhotoPlaceholder number={n} />` par une balise `<img>` :

```tsx
import missionPhoto from "../../assets/mission.jpg";

<img src={missionPhoto} alt="Description de la photo" className="h-full w-full object-cover" />
```

## Couleurs

Les cinq couleurs de la charte sont définies une seule fois dans `src/styles/theme.css`
(`--ec-dark`, `--ec-red`, `--ec-blue`, `--ec-green`, `--ec-yellow`). Elles s'utilisent en
classes Tailwind : `text-ec-green`, `bg-ec-dark`, `border-ec-red`, `bg-ec-yellow/10`
(10 % d'opacité), etc.

Les pages Accueil, Services et Contact, déjà conformes à la charte, écrivent encore ces
mêmes valeurs directement dans leurs attributs `style`.

## Contenu à valider par l'équipe marketing

Les textes et chiffres viennent de la maquette et restent provisoires.

| Contenu | Fichier |
| --- | --- |
| Adresse e-mail, téléphone, adresse, réseaux sociaux | `src/app/content/contactDetails.ts` |
| Chiffres clés (projets, clients, satisfaction, année de création) | `Home.tsx`, `About.tsx`, `Projects.tsx` |
| Projets présentés et témoignages clients | `Projects.tsx` |
| Statut (Junior-Initiative ou Junior-Entreprise) et mentions de la CNJE | `Home.tsx`, `About.tsx`, `Services.tsx`, `Contact.tsx`, `Footer.tsx` |
| Horaires, délais de réponse, questions fréquentes | `Contact.tsx` |
| Description du site pour les moteurs de recherche | `index.html` |
| Logo (carré « EC » pour l'instant) | `Header.tsx`, `Footer.tsx`, `public/favicon.svg` |
| Mentions légales et politique de confidentialité (passages surlignés) | `LegalNotice.tsx`, `PrivacyPolicy.tsx` |

Les pages se trouvent dans `src/app/pages/`, l'en-tête et le pied de page dans
`src/app/components/`.

## Mise en ligne

Le site est un Worker Cloudflare nommé `site-pour-ensem-conseil-2` : Cloudflare sert les fichiers
construits et exécute le Worker pour les adresses `/api/...`.

```
npx wrangler login   # une seule fois : ouvre le navigateur pour autoriser l'accès au compte Cloudflare
npm run deploy       # construit le site puis l'envoie sur Cloudflare
```

La commande affiche l'adresse du site, de la forme
`https://site-pour-ensem-conseil-2.<sous-domaine>.workers.dev`. Cette adresse est publique.

Ce Worker est aussi relié au dépôt GitHub : chaque `git push` sur la branche `main` déclenche
chez Cloudflare la même construction et la même mise en ligne, sans passer par le Mac.

La base D1 est rattachée à un compte Cloudflare par son identifiant (`database_id` dans
`wrangler.jsonc`). Pour déployer depuis un autre compte, y créer une base avec
`npx wrangler d1 create ensem-conseil-demandes` et reporter l'identifiant affiché.

Avant l'ouverture au public :

1. remplacer les contenus provisoires et les emplacements photo ;
2. compléter les deux pages légales (l'hébergeur est Cloudflare) et supprimer leur
   bandeau d'avertissement ;
3. brancher le nom de domaine dans le tableau de bord Cloudflare, puis ajouter un plan du
   site (`sitemap.xml`) et son adresse dans `public/robots.txt`.
