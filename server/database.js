/**
 * Accès à la base SQLite qui stocke les demandes envoyées par le formulaire de contact.
 *
 * SQLite range toute la base dans un seul fichier (par défaut data/demandes.sqlite).
 * Le module node:sqlite est fourni avec Node : il n'y a rien à installer à part.
 */
import fs from "node:fs";
import path from "node:path";
import { DatabaseSync } from "node:sqlite";

// Les commandes npm s'exécutent toujours depuis la racine du projet :
// process.cwd() désigne donc le dossier qui contient package.json.
const DEFAULT_DATABASE_PATH = path.resolve(process.cwd(), "data", "demandes.sqlite");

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

// Les valeurs sont passées en paramètres (:name, :email, ...) et jamais collées
// dans le texte de la requête : c'est ce qui protège des injections SQL.
const INSERT_REQUEST_SQL = `
  INSERT INTO contact_requests (name, email, company, phone, project_type, message)
  VALUES (:name, :email, :company, :phone, :projectType, :message)
`;

const SELECT_REQUESTS_SQL = `
  SELECT id, created_at, name, email, company, phone, project_type, message
  FROM contact_requests
  ORDER BY id DESC
`;

/** Chemin du fichier de base : variable d'environnement DATABASE_PATH, sinon data/demandes.sqlite. */
export function getDatabasePath() {
  return process.env.DATABASE_PATH || DEFAULT_DATABASE_PATH;
}

/** Ouvre la base, en créant le dossier et la table s'ils n'existent pas encore. */
export function openDatabase(databasePath = getDatabasePath()) {
  fs.mkdirSync(path.dirname(databasePath), { recursive: true });
  const database = new DatabaseSync(databasePath);
  database.exec(CREATE_TABLE_SQL);
  return database;
}

/**
 * Enregistre une demande déjà validée et renvoie son identifiant.
 * contactRequest : { name, email, company, phone, projectType, message }
 */
export function insertContactRequest(database, contactRequest) {
  const result = database.prepare(INSERT_REQUEST_SQL).run(contactRequest);
  return Number(result.lastInsertRowid);
}

/** Renvoie toutes les demandes, de la plus récente à la plus ancienne. */
export function listContactRequests(database) {
  return database.prepare(SELECT_REQUESTS_SQL).all();
}
