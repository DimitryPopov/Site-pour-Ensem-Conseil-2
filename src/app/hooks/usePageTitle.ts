import { useEffect } from "react";

const SITE_NAME = "ENSEM Conseil";

/**
 * Met à jour le titre de l'onglet du navigateur pour la page affichée.
 * Sans argument (page d'accueil), le titre est simplement le nom du site.
 */
export function usePageTitle(pageName?: string): void {
  useEffect(() => {
    document.title = pageName ? `${pageName} | ${SITE_NAME}` : SITE_NAME;
  }, [pageName]);
}
