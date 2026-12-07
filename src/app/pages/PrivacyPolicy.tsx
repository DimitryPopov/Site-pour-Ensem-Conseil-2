import { DraftNotice, LegalPage, LegalSection, ToComplete } from "../components/LegalPage";
import { contactDetails } from "../content/contactDetails";
import { usePageTitle } from "../hooks/usePageTitle";

export default function PrivacyPolicy() {
  usePageTitle("Politique de confidentialité");

  return (
    <LegalPage title="Politique de confidentialité">
      <DraftNotice />

      <LegalSection title="Responsable du traitement">
        <p>
          Le responsable du traitement des données est ENSEM Conseil,{" "}
          <ToComplete>adresse du siège social</ToComplete>. Pour toute question :{" "}
          <a href={`mailto:${contactDetails.email}`} className="underline hover:text-ec-blue">
            {contactDetails.email}
          </a>
          .
        </p>
      </LegalSection>

      <LegalSection title="Données collectées">
        <p>
          Les seules données personnelles collectées sont celles que vous saisissez dans le
          formulaire de contact : nom, adresse e-mail, entreprise et téléphone (facultatifs),
          type de projet et message. La date d'envoi est enregistrée avec votre demande.
        </p>
        <p>
          Votre adresse IP est utilisée temporairement pour limiter les envois abusifs. Elle
          n'est pas enregistrée avec votre demande.
        </p>
      </LegalSection>

      <LegalSection title="Finalité et base légale">
        <p>
          Ces données servent uniquement à répondre à votre demande de contact ou de devis. Ce
          traitement repose sur <ToComplete>base légale retenue</ToComplete>.
        </p>
      </LegalSection>

      <LegalSection title="Destinataires">
        <p>
          Vos données sont lues par les membres d'ENSEM Conseil chargés de répondre aux
          demandes. Elles ne sont ni vendues ni transmises à des tiers. Elles sont stockées
          chez notre hébergeur, <ToComplete>nom de l'hébergeur et pays d'hébergement</ToComplete>.
        </p>
      </LegalSection>

      <LegalSection title="Durée de conservation">
        <p>
          Vos données sont conservées pendant <ToComplete>durée de conservation</ToComplete>,
          puis supprimées.
        </p>
      </LegalSection>

      <LegalSection title="Vos droits">
        <p>
          Vous pouvez demander l'accès à vos données, leur rectification ou leur effacement,
          vous opposer à leur traitement ou en demander la limitation, en écrivant à{" "}
          <a href={`mailto:${contactDetails.email}`} className="underline hover:text-ec-blue">
            {contactDetails.email}
          </a>
          . Vous pouvez aussi adresser une réclamation à la CNIL (www.cnil.fr).
        </p>
      </LegalSection>

      <LegalSection title="Cookies">
        <p>
          Ce site ne dépose aucun cookie et n'utilise aucun outil de mesure d'audience.
        </p>
      </LegalSection>
    </LegalPage>
  );
}
