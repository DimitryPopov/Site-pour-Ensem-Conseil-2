/**
 * Limite le nombre de demandes acceptées par adresse IP sur une période donnée,
 * pour éviter qu'un robot ne remplisse la base.
 *
 * Les compteurs sont gardés en mémoire : ils repartent de zéro quand le serveur
 * redémarre, ce qui suffit pour une démonstration.
 */

// Au-delà de ce nombre d'adresses suivies, on oublie celles qui ne sont plus actives.
const MAX_TRACKED_ADDRESSES = 5000;

/** Garde uniquement les horodatages encore compris dans la période de comptage. */
function keepRecentTimestamps(timestamps, now, windowMs) {
  return timestamps.filter((timestamp) => now - timestamp < windowMs);
}

/** Supprime de la mémoire les adresses qui n'ont plus aucun envoi récent. */
function forgetInactiveAddresses(timestampsByAddress, now, windowMs) {
  for (const [address, timestamps] of timestampsByAddress) {
    if (keepRecentTimestamps(timestamps, now, windowMs).length === 0) {
      timestampsByAddress.delete(address);
    }
  }
}

/**
 * Crée le middleware Express de limitation.
 * maxRequests : nombre d'envois autorisés par adresse pendant windowMs millisecondes.
 */
export function createRateLimiter({ maxRequests, windowMs }) {
  const timestampsByAddress = new Map();

  return function limitRequestRate(request, response, next) {
    const now = Date.now();
    const address = request.ip ?? "adresse-inconnue";
    const recentTimestamps = keepRecentTimestamps(timestampsByAddress.get(address) ?? [], now, windowMs);

    if (recentTimestamps.length >= maxRequests) {
      response.status(429).json({
        error: "Trop de demandes envoyées en peu de temps. Merci de réessayer dans quelques minutes.",
      });
      return;
    }

    recentTimestamps.push(now);
    timestampsByAddress.set(address, recentTimestamps);
    if (timestampsByAddress.size > MAX_TRACKED_ADDRESSES) {
      forgetInactiveAddresses(timestampsByAddress, now, windowMs);
    }
    next();
  };
}
