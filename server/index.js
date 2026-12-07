/**
 * Serveur de production : il sert le site construit (dossier dist/) et l'API.
 *
 * Utilisation :
 *   npm run build   construit le site dans dist/
 *   npm start       lance ce serveur
 *
 * Le port se règle avec la variable d'environnement PORT (3000 par défaut).
 */
import fs from "node:fs";
import path from "node:path";
import express from "express";
import { createApi } from "./api.js";

const PORT = Number(process.env.PORT) || 3000;
const DIST_DIRECTORY = path.resolve(process.cwd(), "dist");
const INDEX_HTML_PATH = path.join(DIST_DIRECTORY, "index.html");
const ONE_YEAR_MS = 365 * 24 * 60 * 60 * 1000;

/** Arrête le serveur avec un message clair si le site n'a pas encore été construit. */
function exitIfSiteIsNotBuilt() {
  if (fs.existsSync(INDEX_HTML_PATH)) {
    return;
  }
  console.error("Le dossier dist/ est introuvable : lancer d'abord `npm run build`.");
  process.exit(1);
}

/**
 * Le site est une application à page unique : /services, /contact, etc. ne sont
 * pas des fichiers. Pour toute adresse de page, on renvoie donc index.html,
 * et c'est le routeur React qui affiche la bonne page dans le navigateur.
 */
function sendIndexHtmlForPages(request, response, next) {
  const isReadRequest = request.method === "GET" || request.method === "HEAD";
  const hasFileExtension = path.extname(request.path) !== "";
  if (!isReadRequest || hasFileExtension) {
    next();
    return;
  }
  response.sendFile(INDEX_HTML_PATH);
}

/** Dernier recours : un fichier demandé (image, script, ...) qui n'existe pas. */
function sendNotFound(request, response) {
  response.status(404).type("text/plain").send("Fichier introuvable");
}

function createServer() {
  const server = express();
  server.disable("x-powered-by");

  server.use("/api", createApi());

  // Les fichiers de dist/assets portent une empreinte dans leur nom (index-AbC123.js) :
  // leur contenu ne change jamais, le navigateur peut les garder en cache un an.
  server.use(
    "/assets",
    express.static(path.join(DIST_DIRECTORY, "assets"), { immutable: true, maxAge: ONE_YEAR_MS }),
  );
  server.use(express.static(DIST_DIRECTORY));
  server.use(sendIndexHtmlForPages);
  server.use(sendNotFound);

  return server;
}

exitIfSiteIsNotBuilt();
createServer().listen(PORT, () => {
  console.log(`Site ENSEM Conseil disponible sur http://localhost:${PORT}`);
});
