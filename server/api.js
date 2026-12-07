/**
 * API du site. Elle ne contient pour l'instant qu'une route, qui enregistre
 * en base les demandes envoyées par le formulaire de contact :
 *
 *   POST /api/contact-requests
 *
 * Cette API est utilisée telle quelle en développement (branchée sur Vite,
 * voir vite.config.ts) et en production (voir server/index.js).
 */
import express from "express";
import { insertContactRequest, openDatabase } from "./database.js";
import { createRateLimiter } from "./rate-limiter.js";
import { isHoneypotFilled, validateContactRequest } from "./validation.js";

// Taille maximale d'une demande : largement assez pour un message de 5000 caractères.
const MAX_BODY_SIZE = "20kb";

// Au plus 10 demandes par adresse IP toutes les 10 minutes.
const MAX_REQUESTS_PER_ADDRESS = 10;
const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000;

const ERROR_MESSAGES_BY_STATUS = {
  400: "La demande envoyée est illisible.",
  413: "La demande est trop volumineuse.",
  500: "Une erreur est survenue : la demande n'a pas pu être enregistrée.",
};

/** Traite l'envoi du formulaire : contrôle les champs puis enregistre la demande. */
function handleCreateContactRequest(database, request, response) {
  // Un robot a rempli le champ piège : on répond comme si tout allait bien,
  // sans rien enregistrer, pour ne pas lui indiquer qu'il a été repéré.
  if (isHoneypotFilled(request.body)) {
    response.status(201).json({ id: null });
    return;
  }

  const { contactRequest, invalidFieldLabels } = validateContactRequest(request.body);
  if (invalidFieldLabels) {
    response.status(400).json({
      error: `Champs manquants ou invalides : ${invalidFieldLabels.join(", ")}.`,
    });
    return;
  }

  const id = insertContactRequest(database, contactRequest);
  response.status(201).json({ id });
}

/** Répond en JSON quand l'adresse demandée ne correspond à aucune route de l'API. */
function handleUnknownRoute(request, response) {
  response.status(404).json({ error: "Cette adresse n'existe pas dans l'API." });
}

/**
 * Transforme toute erreur en réponse JSON propre.
 * Express reconnaît un gestionnaire d'erreurs à ses quatre paramètres :
 * le dernier (next) doit donc rester déclaré même s'il n'est pas utilisé.
 */
function handleError(error, request, response, next) {
  const isClientError = Number.isInteger(error.status) && error.status >= 400 && error.status < 500;
  const status = isClientError ? error.status : 500;
  if (status === 500) {
    console.error("Erreur inattendue dans l'API :", error);
  }
  response.status(status).json({
    error: ERROR_MESSAGES_BY_STATUS[status] ?? ERROR_MESSAGES_BY_STATUS[400],
  });
}

/** Crée l'application Express de l'API, à monter sous le préfixe /api. */
export function createApi() {
  const database = openDatabase();
  const limitRequestRate = createRateLimiter({
    maxRequests: MAX_REQUESTS_PER_ADDRESS,
    windowMs: RATE_LIMIT_WINDOW_MS,
  });

  const api = express();
  api.disable("x-powered-by");

  api.post(
    "/contact-requests",
    limitRequestRate,
    express.json({ limit: MAX_BODY_SIZE }),
    (request, response) => handleCreateContactRequest(database, request, response),
  );
  api.use(handleUnknownRoute);
  api.use(handleError);

  return api;
}
