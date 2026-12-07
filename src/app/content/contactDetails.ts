/**
 * Coordonnées d'ENSEM Conseil affichées sur le site (pied de page, page Contact,
 * pages légales). C'est la seule source : toute modification se fait ici.
 *
 * Valeurs provisoires reprises de la maquette, à confirmer par l'équipe marketing.
 * La maquette affichait deux adresses e-mail différentes (contact@ensemconseil.fr
 * dans le pied de page, contact@ensem-conseil.fr sur la page Contact) :
 * une seule est conservée ici.
 */
const address = "2 Avenue de la Forêt de Haye, 54500 Vandœuvre-lès-Nancy";

export const contactDetails = {
  email: "contact@ensem-conseil.fr",
  phoneDisplay: "+33 3 83 59 55 55",
  phoneLink: "tel:+33383595555",
  address,
  mapLink: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`,
  linkedinUrl: "https://fr.linkedin.com/company/ensem-conseil-je",
  instagramUrl: "https://www.instagram.com/ensemconseil/",
};
