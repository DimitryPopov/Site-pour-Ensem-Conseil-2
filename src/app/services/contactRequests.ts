/** Champs du formulaire de contact, tels qu'ils sont envoyés à l'API. */
export interface ContactRequestForm {
  name: string;
  email: string;
  company: string;
  phone: string;
  projectType: string;
  message: string;
  /** Champ piège invisible : un visiteur humain le laisse vide, un robot le remplit. */
  website: string;
}

const GENERIC_ERROR_MESSAGE =
  "L'envoi a échoué. Merci de réessayer dans quelques instants ou de nous écrire par e-mail.";

/** Lit le message d'erreur renvoyé par l'API, ou renvoie un message générique s'il est absent. */
async function readErrorMessage(response: Response): Promise<string> {
  try {
    const body: unknown = await response.json();
    if (typeof body === "object" && body !== null && "error" in body && typeof body.error === "string") {
      return body.error;
    }
  } catch {
    // La réponse n'est pas du JSON (serveur arrêté, erreur du réseau) : message générique.
  }
  return GENERIC_ERROR_MESSAGE;
}

/**
 * Envoie une demande de contact à l'API, qui l'enregistre en base de données.
 * En cas d'échec, lève une erreur dont le message peut être affiché tel quel au visiteur.
 */
export async function submitContactRequest(form: ContactRequestForm): Promise<void> {
  let response: Response;
  try {
    response = await fetch("/api/contact-requests", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });
  } catch {
    // fetch n'échoue ainsi que si le serveur est injoignable.
    throw new Error(GENERIC_ERROR_MESSAGE);
  }

  if (!response.ok) {
    throw new Error(await readErrorMessage(response));
  }
}
