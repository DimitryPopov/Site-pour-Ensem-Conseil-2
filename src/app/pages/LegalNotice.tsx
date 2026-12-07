import { Link } from "react-router";
import { DraftNotice, LegalPage, LegalSection, ToComplete } from "../components/LegalPage";
import { contactDetails } from "../content/contactDetails";
import { usePageTitle } from "../hooks/usePageTitle";

export default function LegalNotice() {
  usePageTitle("Mentions légales");

  return (
    <LegalPage title="Mentions légales">
      <DraftNotice />

      <LegalSection title="Éditeur du site">
        <p>
          Ce site est édité par ENSEM Conseil,{" "}
          <ToComplete>forme juridique de la structure</ToComplete>.
        </p>
        <ul className="list-disc space-y-1 pl-6">
          <li>
            Siège social : <ToComplete>adresse du siège social</ToComplete>
          </li>
          <li>
            Numéro SIRET : <ToComplete>numéro SIRET</ToComplete>
          </li>
          <li>
            Directeur de la publication : <ToComplete>nom et fonction</ToComplete>
          </li>
          <li>
            E-mail :{" "}
            <a href={`mailto:${contactDetails.email}`} className="underline hover:text-ec-blue">
              {contactDetails.email}
            </a>
          </li>
          <li>
            Téléphone :{" "}
            <a href={contactDetails.phoneLink} className="underline hover:text-ec-blue">
              {contactDetails.phoneDisplay}
            </a>
          </li>
        </ul>
      </LegalSection>

      <LegalSection title="Hébergement">
        <p>
          Ce site est hébergé par{" "}
          <ToComplete>nom, adresse et téléphone de l'hébergeur</ToComplete>.
        </p>
      </LegalSection>

      <LegalSection title="Propriété intellectuelle">
        <p>
          Les textes, visuels et éléments graphiques de ce site sont la propriété d'ENSEM Conseil
          ou de leurs auteurs respectifs. Toute reproduction, même partielle, est soumise à une
          autorisation préalable.
        </p>
      </LegalSection>

      <LegalSection title="Données personnelles">
        <p>
          Les informations envoyées par le formulaire de contact sont traitées comme l'explique
          notre{" "}
          <Link to="/politique-de-confidentialite" className="underline hover:text-ec-blue">
            politique de confidentialité
          </Link>
          .
        </p>
      </LegalSection>
    </LegalPage>
  );
}
