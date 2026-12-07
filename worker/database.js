/**
 * Accès à la base D1 (le SQLite hébergé de Cloudflare) qui stocke les demandes
 * envoyées par le formulaire de contact.
 *
 * `database` désigne partout la liaison D1 déclarée dans wrangler.jsonc (env.DB).
 */

// Une ligne par demande. created_at est rempli par SQLite, en heure UTC.
const CREATE_TABLE_SQL = `
  CREATE TABLE IF NOT EXISTS contact_requests (
    id           INTEGER PRIMARY KEY AUTOINCREMENT,
    name         TEXT NOT NULL,
    email        TEXT NOT NULL,
    company      TEXT,
    phone        TEXT,
    project_type TEXT NOT NULL,
    message      TEXT NOT NULL,
    created_at   TEXT NOT NULL DEFAULT (datetime('now'))
  )
`;

// Les valeurs sont passées en paramètres (?1, ?2, ...) et jamais collées
// dans le texte de la requête : c'est ce qui protège des injections SQL.
const INSERT_REQUEST_SQL = `
  INSERT INTO contact_requests (name, email, company, phone, project_type, message)
  VALUES (?1, ?2, ?3, ?4, ?5, ?6)
`;

// Vrai dès que la table a été vérifiée par cette instance du Worker.
let isTableReady = false;

/**
 * Crée la table si elle n'existe pas encore. La vérification n'est faite qu'une fois
 * par instance du Worker : la base fonctionne ainsi sans étape d'installation,
 * en local comme en ligne.
 */
async function ensureTableExists(database) {
  if (isTableReady) {
    return;
  }
  await database.prepare(CREATE_TABLE_SQL).run();
  isTableReady = true;
}

/**
 * Enregistre une demande déjà validée et renvoie son identifiant.
 * contactRequest : { name, email, company, phone, projectType, message }
 */
export async function insertContactRequest(database, contactRequest) {
  await ensureTableExists(database);
  const result = await database
    .prepare(INSERT_REQUEST_SQL)
    .bind(
      contactRequest.name,
      contactRequest.email,
      contactRequest.company,
      contactRequest.phone,
      contactRequest.projectType,
      contactRequest.message,
    )
    .run();
  return result.meta.last_row_id;
}
