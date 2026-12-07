# Site ENSEM Conseil

Site vitrine d'ENSEM Conseil. L'interface est écrite avec React, Vite et Tailwind CSS.
Un petit serveur Node (Express) enregistre les demandes du formulaire de contact dans une
base SQLite.

Le dépôt vient d'un export Figma Make
([maquette d'origine](https://www.figma.com/design/On0CZRc2Ebf70jjaTsQhUe/Site-pour-Ensem-Conseil)).
Le code a ensuite été repris à la main : un nouvel export depuis Figma Make écraserait ces
modifications.

## Prérequis

Node.js 22.13 ou plus récent. La commande `node -v` affiche la version installée.
Le serveur utilise le module SQLite intégré à Node, absent des versions plus anciennes :
sur une version trop ancienne, `npm install` se termine par un message d'erreur qui le rappelle.

## Commandes

Toutes les commandes se lancent depuis la racine du projet.

| Commande | Rôle |
| --- | --- |
| `npm install` | Télécharge les dépendances dans `node_modules/`. À faire une fois, puis à chaque changement de `package.json`. |
| `npm run dev` | Lance le site en développement sur http://localhost:5173. La page se recharge à chaque modification et le formulaire enregistre réellement les demandes. |
| `npm run build` | Construit la version optimisée du site dans `dist/`. |
| `npm start` | Sert `dist/` et l'API sur http://localhost:3000. C'est la commande de production, à lancer après `npm run build`. |
| `npm run typecheck` | Vérifie les types TypeScript, sans rien construire. |
| `npm run list-requests` | Affiche dans le terminal les demandes reçues par le formulaire. |

## Organisation du code

```
index.html                  Page HTML unique : titre, description, balises de partage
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
server/
  index.js                  Serveur de production : site construit + API
  api.js                    Route POST /api/contact-requests
  validation.js             Contrôle des champs reçus
  rate-limiter.js           Limite d'envois par adresse IP
  database.js               Création de la table, insertion, lecture (SQLite)
  list-requests.js          Script de `npm run list-requests`
scripts/check-node-version.js   Contrôle de la version de Node, lancé par `npm install`
data/demandes.sqlite        Base créée au premier lancement (jamais dans git)
```

## Formulaire de contact et base de données

Le formulaire de la page Contact envoie la demande à `POST /api/contact-requests`.
Le serveur contrôle les champs puis ajoute une ligne dans la table `contact_requests`
du fichier `data/demandes.sqlite` :

| Colonne | Contenu |
| --- | --- |
| `id` | Numéro de la demande |
| `name`, `email` | Nom et adresse e-mail (obligatoires) |
| `company`, `phone` | Entreprise et téléphone (facultatifs, `NULL` si vides) |
| `project_type` | Type de projet choisi dans la liste |
| `message` | Message |
| `created_at` | Date et heure de réception, en UTC |

- **Lire les demandes** : `npm run list-requests`, ou ouvrir `data/demandes.sqlite` avec un
  outil comme DB Browser for SQLite.
- **Repartir d'une base vide** : arrêter le serveur puis supprimer le dossier `data/`.
- **Protections** : longueur et format des champs contrôlés côté serveur, champ piège
  invisible contre les robots, 10 demandes au plus par adresse IP toutes les 10 minutes.
- **Confidentialité** : `data/` contient des données personnelles et reste hors de git
  (voir `.gitignore`).

C'est une base de démonstration : il n'y a ni interface d'administration ni notification
par e-mail à la réception d'une demande.

Le module `node:sqlite` est encore marqué « expérimental » par Node 22, qui affiche un
avertissement à chaque chargement. Les scripts de `package.json` lancent donc Node avec
l'option `--disable-warning=ExperimentalWarning`, qui masque cet avertissement. C'est aussi
pour cela que `dev` et `build` appellent Vite par son fichier (`node_modules/vite/bin/vite.js`)
plutôt que par la commande `vite`.

En développement, l'API est branchée directement sur le serveur de Vite
(voir `vite.config.ts`) : `npm run dev` suffit.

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

Le formulaire a besoin du serveur Node : un hébergement purement statique ne suffit pas.
Il faut un hébergeur qui exécute Node 22.13 ou plus récent et conserve le dossier `data/`
entre deux déploiements (disque persistant).

Sur le serveur d'hébergement :

```
npm ci           # installe exactement les versions de package-lock.json
npm run build    # construit dist/
npm start        # lance le site et l'API
```

Deux variables d'environnement règlent le serveur :

- `PORT` : port d'écoute (3000 par défaut) ;
- `DATABASE_PATH` : chemin du fichier SQLite (`data/demandes.sqlite` par défaut).

La plupart des hébergeurs placent un proxy devant le serveur : toutes les demandes semblent
alors venir de la même adresse IP, et la limite de 10 demandes par 10 minutes s'applique à
l'ensemble des visiteurs. Pour compter par visiteur, activer l'option Express `trust proxy`
dans `server/index.js`, selon la documentation de l'hébergeur.

Avant l'ouverture au public :

1. remplacer les contenus provisoires et les emplacements photo ;
2. compléter les deux pages légales et supprimer leur bandeau d'avertissement ;
3. une fois le nom de domaine choisi, ajouter un plan du site (`sitemap.xml`) et son
   adresse dans `public/robots.txt`.
