/**
 * Vérifie que la version de Node est assez récente pour le projet.
 * Lancé automatiquement par `npm install` (script "preinstall" de package.json).
 *
 * Le serveur utilise node:sqlite, le module SQLite intégré à Node,
 * disponible sans réglage particulier à partir de Node 22.13.
 */
const REQUIRED_MAJOR = 22;
const REQUIRED_MINOR = 13;

const [major, minor] = process.versions.node.split(".").map(Number);
const isRecentEnough = major > REQUIRED_MAJOR || (major === REQUIRED_MAJOR && minor >= REQUIRED_MINOR);

if (!isRecentEnough) {
  console.error("");
  console.error(`Node ${REQUIRED_MAJOR}.${REQUIRED_MINOR} ou plus récent est requis pour ce projet.`);
  console.error(`Version installée : ${process.versions.node}.`);
  console.error("Mettre Node à jour (https://nodejs.org), puis relancer `npm install`.");
  console.error("");
  process.exit(1);
}
