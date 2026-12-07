/**
 * Affiche dans le terminal les demandes enregistrées par le formulaire de contact.
 *
 * Utilisation : npm run list-requests
 */
import { getDatabasePath, listContactRequests, openDatabase } from "./database.js";

/** Affiche une demande sous forme de bloc lisible. Un champ facultatif vide est affiché « - ». */
function printContactRequest(contactRequest) {
  console.log("");
  console.log(`Demande n° ${contactRequest.id}, reçue le ${contactRequest.created_at} (UTC)`);
  console.log(`  Nom            : ${contactRequest.name}`);
  console.log(`  E-mail         : ${contactRequest.email}`);
  console.log(`  Entreprise     : ${contactRequest.company ?? "-"}`);
  console.log(`  Téléphone      : ${contactRequest.phone ?? "-"}`);
  console.log(`  Type de projet : ${contactRequest.project_type}`);
  console.log(`  Message        : ${contactRequest.message}`);
}

const database = openDatabase();
const contactRequests = listContactRequests(database);
database.close();

console.log(`Base de données : ${getDatabasePath()}`);
if (contactRequests.length === 0) {
  console.log("Aucune demande enregistrée pour le moment.");
} else {
  console.log(`${contactRequests.length} demande(s), de la plus récente à la plus ancienne :`);
  contactRequests.forEach(printContactRequest);
}
