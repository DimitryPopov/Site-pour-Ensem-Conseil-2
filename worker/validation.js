/** Vérification des demandes reçues par le Worker, avant leur enregistrement en base. */

// Contrôle volontairement simple : quelque chose, un @, quelque chose, un point, quelque chose.
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Pour chaque champ : le libellé utilisé dans les messages d'erreur,
// s'il est obligatoire, et sa longueur maximale en caractères.
const FIELD_RULES = {
  name: { label: "nom", required: true, maxLength: 100 },
  email: { label: "adresse e-mail", required: true, maxLength: 254 },
  company: { label: "entreprise", required: false, maxLength: 150 },
  phone: { label: "téléphone", required: false, maxLength: 30 },
  projectType: { label: "type de projet", required: true, maxLength: 100 },
  message: { label: "message", required: true, maxLength: 5000 },
};

/** Renvoie le texte d'un champ sans espaces autour, ou une chaîne vide si la valeur n'est pas du texte. */
function readText(value) {
  return typeof value === "string" ? value.trim() : "";
}

/** Indique si le texte d'un champ respecte ses règles. */
function isFieldValid(fieldName, text) {
  const rule = FIELD_RULES[fieldName];
  if (text === "") {
    return !rule.required;
  }
  if (text.length > rule.maxLength) {
    return false;
  }
  if (fieldName === "email") {
    return EMAIL_PATTERN.test(text);
  }
  return true;
}

/**
 * Valide le corps d'une demande envoyée par le formulaire.
 * Renvoie { contactRequest } si tout est correct,
 * sinon { invalidFieldLabels } avec les libellés des champs à corriger.
 */
export function validateContactRequest(body) {
  const contactRequest = {};
  const invalidFieldLabels = [];

  for (const fieldName of Object.keys(FIELD_RULES)) {
    const text = readText(body?.[fieldName]);
    if (!isFieldValid(fieldName, text)) {
      invalidFieldLabels.push(FIELD_RULES[fieldName].label);
    }
    // Un champ facultatif laissé vide est enregistré comme NULL en base.
    contactRequest[fieldName] = text === "" ? null : text;
  }

  if (invalidFieldLabels.length > 0) {
    return { invalidFieldLabels };
  }
  return { contactRequest };
}

/**
 * Le champ « website » du formulaire est invisible pour un visiteur humain.
 * S'il est rempli, l'envoi vient d'un robot.
 */
export function isHoneypotFilled(body) {
  return readText(body?.website) !== "";
}
