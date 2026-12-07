/**
 * Worker Cloudflare du site. Il ne contient pour l'instant qu'une route, qui enregistre
 * en base les demandes envoyées par le formulaire de contact :
 *
 *   POST /api/contact-requests
 *
 * Les pages et fichiers du site sont servis directement par Cloudflare, sans passer
 * par ce code (voir "assets" dans wrangler.jsonc). Le même Worker tourne en local
 * avec `npm run dev` et en ligne après `npm run deploy`.
 */
import { insertContactRequest } from "./database.js";
import { isHoneypotFilled, validateContactRequest } from "./validation.js";

// Taille maximale d'une demande : largement assez pour un message de 5000 caractères.
const MAX_BODY_BYTES = 20_000;

/** Construit une réponse JSON avec le code HTTP donné. */
function jsonResponse(status, body) {
  return Response.json(body, { status });
}

/** Indique si cette adresse IP a dépassé le nombre d'envois autorisés (voir wrangler.jsonc). */
async function isRateLimited(request, env) {
  const address = request.headers.get("CF-Connecting-IP") ?? "adresse-inconnue";
  const { success } = await env.CONTACT_RATE_LIMITER.limit({ key: address });
  return !success;
}

/**
 * Lit le corps de la requête comme du JSON.
 * Renvoie { body } si tout va bien, sinon { errorResponse } à renvoyer au visiteur.
 */
async function readJsonBody(request) {
  const text = await request.text();
  if (text.length > MAX_BODY_BYTES) {
    return { errorResponse: jsonResponse(413, { error: "La demande est trop volumineuse." }) };
  }
  try {
    return { body: JSON.parse(text) };
  } catch {
    return { errorResponse: jsonResponse(400, { error: "La demande envoyée est illisible." }) };
  }
}

/** Traite l'envoi du formulaire : contrôle les champs puis enregistre la demande. */
async function handleCreateContactRequest(request, env) {
  if (await isRateLimited(request, env)) {
    return jsonResponse(429, {
      error: "Trop de demandes envoyées en peu de temps. Merci de réessayer dans une minute.",
    });
  }

  const { body, errorResponse } = await readJsonBody(request);
  if (errorResponse) {
    return errorResponse;
  }

  // Un robot a rempli le champ piège : on répond comme si tout allait bien,
  // sans rien enregistrer, pour ne pas lui indiquer qu'il a été repéré.
  if (isHoneypotFilled(body)) {
    return jsonResponse(201, { id: null });
  }

  const { contactRequest, invalidFieldLabels } = validateContactRequest(body);
  if (invalidFieldLabels) {
    return jsonResponse(400, {
      error: `Champs manquants ou invalides : ${invalidFieldLabels.join(", ")}.`,
    });
  }

  const id = await insertContactRequest(env.DB, contactRequest);
  return jsonResponse(201, { id });
}

/** Aiguille la requête vers la bonne route de l'API. */
async function handleApiRequest(request, env) {
  const { pathname } = new URL(request.url);
  if (pathname === "/api/contact-requests" && request.method === "POST") {
    return handleCreateContactRequest(request, env);
  }
  return jsonResponse(404, { error: "Cette adresse n'existe pas dans l'API." });
}

export default {
  async fetch(request, env) {
    try {
      return await handleApiRequest(request, env);
    } catch (error) {
      console.error("Erreur inattendue dans l'API :", error);
      return jsonResponse(500, {
        error: "Une erreur est survenue : la demande n'a pas pu être enregistrée.",
      });
    }
  },
};
