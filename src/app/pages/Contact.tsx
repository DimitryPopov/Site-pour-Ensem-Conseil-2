import { useState, type ChangeEvent, type FormEvent } from "react";
import { Link } from "react-router";
import { Mail, Phone, MapPin, Send, CheckCircle, AlertCircle } from "lucide-react";
import { contactDetails } from "../content/contactDetails";
import { usePageTitle } from "../hooks/usePageTitle";
import { submitContactRequest, type ContactRequestForm } from "../services/contactRequests";

/** Étapes de l'envoi du formulaire : au repos, en cours, réussi, en échec. */
type SubmissionStatus = "idle" | "submitting" | "success" | "error";

const EMPTY_FORM: ContactRequestForm = {
  name: "",
  email: "",
  company: "",
  phone: "",
  projectType: "",
  message: "",
  website: "",
};

// Apparence commune à tous les champs du formulaire.
const FIELD_CLASS_NAME =
  "w-full px-4 py-2 border border-gray-300 rounded-lg outline-none focus:ring-2 focus:ring-ec-blue focus:border-transparent";

export default function Contact() {
  usePageTitle("Contact");

  const [formData, setFormData] = useState<ContactRequestForm>(EMPTY_FORM);
  const [status, setStatus] = useState<SubmissionStatus>("idle");
  const [errorMessage, setErrorMessage] = useState("");

  /** Envoie la demande à l'API, qui l'enregistre en base de données. */
  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();
    setStatus("submitting");
    try {
      await submitContactRequest(formData);
      setFormData(EMPTY_FORM);
      setStatus("success");
    } catch (error) {
      setErrorMessage(error instanceof Error ? error.message : "L'envoi a échoué.");
      setStatus("error");
    }
  };

  const handleChange = (
    event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setFormData({
      ...formData,
      [event.target.name]: event.target.value,
    });
  };

  /** Réaffiche un formulaire vide après un envoi réussi. */
  const startNewRequest = () => setStatus("idle");

  const contactInfo = [
    {
      icon: Mail,
      title: "Email",
      content: contactDetails.email,
      link: `mailto:${contactDetails.email}`,
    },
    {
      icon: Phone,
      title: "Téléphone",
      content: contactDetails.phoneDisplay,
      link: contactDetails.phoneLink,
    },
    {
      icon: MapPin,
      title: "Adresse",
      content: contactDetails.address,
      link: contactDetails.mapLink,
    },
  ];

  const projectTypes = [
    "Développement logiciel",
    "Systèmes embarqués",
    "Analyse de données",
    "Automatisation",
    "Innovation et R&D",
    "Audit et conseil",
    "Autre",
  ];

  return (
    <div>
      {/* Hero Section */}
      <section className="text-white py-20 relative overflow-hidden" style={{ backgroundColor: '#34495D' }}>
        <div className="absolute inset-0 opacity-15">
          <div className="absolute top-1/4 right-0 w-96 h-96 rounded-full" style={{ background: 'radial-gradient(circle, #F1C40F 0%, transparent 70%)' }}></div>
          <div className="absolute bottom-1/4 left-0 w-96 h-96 rounded-full" style={{ background: 'radial-gradient(circle, #27AE60 0%, transparent 70%)' }}></div>
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-3xl">
            <p className="text-lg mb-3 tracking-wide uppercase" style={{ color: '#F1C40F' }}>Prenons contact</p>
            <h1 className="text-4xl lg:text-5xl font-bold mb-6 uppercase">Contactez-nous</h1>
            <p className="text-xl text-gray-300 leading-relaxed">
              Une question ? Un projet ? Notre équipe est à votre écoute pour vous
              accompagner dans la réalisation de vos objectifs.
            </p>
          </div>
        </div>
      </section>

      {/* Contact Info Cards */}
      <section className="py-12 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-6">
            {contactInfo.map((info, index) => {
              const colors = ['#C03A2B', '#2980B9', '#27AE60'];
              const bgColors = ['rgba(192, 58, 43, 0.1)', 'rgba(41, 128, 185, 0.1)', 'rgba(39, 174, 96, 0.1)'];

              return (
                <a
                  key={index}
                  href={info.link}
                  target={info.icon === MapPin ? "_blank" : undefined}
                  rel={info.icon === MapPin ? "noopener noreferrer" : undefined}
                  className="bg-white p-6 rounded-lg shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-2 flex items-start space-x-4 group border-t-4"
                  style={{ borderTopColor: colors[index] }}
                >
                  <div className="w-12 h-12 rounded-lg flex items-center justify-center flex-shrink-0 transition-all duration-300 group-hover:scale-110" style={{ backgroundColor: bgColors[index] }}>
                    <info.icon className="h-6 w-6 transition-colors" style={{ color: colors[index] }} />
                  </div>
                  <div>
                    <div className="font-semibold mb-1" style={{ color: '#34495D' }}>{info.title}</div>
                    <div className="text-sm" style={{ color: '#7f8c8d' }}>{info.content}</div>
                  </div>
                </a>
              );
            })}
          </div>
        </div>
      </section>

      {/* Main Contact Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12">
            {/* Contact Form */}
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-6">
                Parlez-nous de votre projet
              </h2>
              <p className="text-gray-600 mb-8">
                Remplissez le formulaire ci-dessous et nous vous recontacterons dans
                les plus brefs délais pour discuter de vos besoins.
              </p>

              {status === "success" ? (
                <div role="status" className="bg-ec-green/10 border border-ec-green/30 rounded-lg p-6 flex items-start space-x-3">
                  <CheckCircle className="h-6 w-6 text-ec-green flex-shrink-0 mt-0.5" />
                  <div>
                    <h3 className="font-semibold text-ec-dark mb-1">
                      Message envoyé avec succès !
                    </h3>
                    <p className="text-ec-dark text-sm mb-4">
                      Nous avons bien reçu votre demande et nous vous répondrons dans les
                      48 heures.
                    </p>
                    <button
                      type="button"
                      onClick={startNewRequest}
                      className="text-sm font-semibold text-ec-blue underline underline-offset-2 hover:text-ec-dark"
                    >
                      Envoyer une autre demande
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  {/* Champ piège contre les robots : invisible pour un visiteur, qui le laisse donc vide. */}
                  <div className="hidden" aria-hidden="true">
                    <label htmlFor="website">Site web (ne pas remplir)</label>
                    <input
                      type="text"
                      id="website"
                      name="website"
                      tabIndex={-1}
                      autoComplete="off"
                      value={formData.website}
                      onChange={handleChange}
                    />
                  </div>

                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <label
                        htmlFor="name"
                        className="block text-sm font-medium text-gray-700 mb-2"
                      >
                        Nom complet *
                      </label>
                      <input
                        type="text"
                        id="name"
                        name="name"
                        autoComplete="name"
                        required
                        value={formData.name}
                        onChange={handleChange}
                        className={FIELD_CLASS_NAME}
                        placeholder="Jean Dupont"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="email"
                        className="block text-sm font-medium text-gray-700 mb-2"
                      >
                        Email *
                      </label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        autoComplete="email"
                        required
                        value={formData.email}
                        onChange={handleChange}
                        className={FIELD_CLASS_NAME}
                        placeholder="jean.dupont@example.com"
                      />
                    </div>
                  </div>

                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <label
                        htmlFor="company"
                        className="block text-sm font-medium text-gray-700 mb-2"
                      >
                        Entreprise / Organisation
                      </label>
                      <input
                        type="text"
                        id="company"
                        name="company"
                        autoComplete="organization"
                        value={formData.company}
                        onChange={handleChange}
                        className={FIELD_CLASS_NAME}
                        placeholder="Nom de votre entreprise"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="phone"
                        className="block text-sm font-medium text-gray-700 mb-2"
                      >
                        Téléphone
                      </label>
                      <input
                        type="tel"
                        id="phone"
                        name="phone"
                        autoComplete="tel"
                        value={formData.phone}
                        onChange={handleChange}
                        className={FIELD_CLASS_NAME}
                        placeholder="+33 6 12 34 56 78"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="projectType"
                      className="block text-sm font-medium text-gray-700 mb-2"
                    >
                      Type de projet *
                    </label>
                    <select
                      id="projectType"
                      name="projectType"
                      required
                      value={formData.projectType}
                      onChange={handleChange}
                      className={FIELD_CLASS_NAME}
                    >
                      <option value="">Sélectionnez un type de projet</option>
                      {projectTypes.map((type, index) => (
                        <option key={index} value={type}>
                          {type}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="message"
                      className="block text-sm font-medium text-gray-700 mb-2"
                    >
                      Message *
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      required
                      value={formData.message}
                      onChange={handleChange}
                      rows={6}
                      className={`${FIELD_CLASS_NAME} resize-none`}
                      placeholder="Décrivez votre projet, vos besoins et vos objectifs..."
                    />
                  </div>

                  {status === "error" && (
                    <div role="alert" className="flex items-start space-x-3 rounded-lg border border-ec-red/30 bg-ec-red/10 p-4 text-sm text-ec-red">
                      <AlertCircle className="h-5 w-5 flex-shrink-0 mt-0.5" />
                      <p>{errorMessage}</p>
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={status === "submitting"}
                    className="w-full font-semibold px-6 py-3 rounded-lg transition-all duration-300 hover:-translate-y-1 shadow-lg hover:shadow-xl flex items-center justify-center space-x-2 disabled:opacity-60 disabled:cursor-not-allowed disabled:hover:translate-y-0"
                    style={{ backgroundColor: '#F1C40F', color: '#34495D' }}
                  >
                    <span>{status === "submitting" ? "Envoi en cours..." : "Envoyer le message"}</span>
                    <Send className="h-5 w-5" />
                  </button>

                  <p className="text-sm text-gray-500">
                    * Champs obligatoires. Vos données sont traitées de manière
                    confidentielle, comme l'explique notre{" "}
                    <Link to="/politique-de-confidentialite" className="underline hover:text-ec-dark">
                      politique de confidentialité
                    </Link>
                    .
                  </p>
                </form>
              )}
            </div>

            {/* Additional Info */}
            <div>
              <div className="rounded-xl p-8 mb-8" style={{ backgroundColor: 'rgba(241, 196, 15, 0.1)' }}>
                <h3 className="text-xl font-semibold mb-4" style={{ color: '#34495D' }}>
                  Pourquoi nous contacter ?
                </h3>
                <ul className="space-y-3" style={{ color: '#34495D' }}>
                  <li className="flex items-start space-x-2">
                    <div className="w-1.5 h-1.5 rounded-full mt-2 flex-shrink-0" style={{ backgroundColor: '#F1C40F' }} />
                    <span>Devis gratuit et sans engagement</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <div className="w-1.5 h-1.5 rounded-full mt-2 flex-shrink-0" style={{ backgroundColor: '#F1C40F' }} />
                    <span>Réponse sous 48 heures</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <div className="w-1.5 h-1.5 rounded-full mt-2 flex-shrink-0" style={{ backgroundColor: '#F1C40F' }} />
                    <span>Étude de faisabilité personnalisée</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <div className="w-1.5 h-1.5 rounded-full mt-2 flex-shrink-0" style={{ backgroundColor: '#F1C40F' }} />
                    <span>Conseils d'experts gratuits</span>
                  </li>
                </ul>
              </div>

              <div className="bg-gray-50 rounded-xl p-8 mb-8">
                <h3 className="text-xl font-semibold mb-4" style={{ color: '#34495D' }}>
                  Horaires d'ouverture
                </h3>
                <div className="space-y-2" style={{ color: '#34495D' }}>
                  <div className="flex justify-between">
                    <span>Lundi - Vendredi</span>
                    <span className="font-medium">9h00 - 18h00</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Samedi - Dimanche</span>
                    <span className="font-medium">Fermé</span>
                  </div>
                </div>
                <p className="text-sm mt-4" style={{ color: '#7f8c8d' }}>
                  En période de vacances scolaires, nos horaires peuvent être
                  modifiés. Contactez-nous par email pour plus d'informations.
                </p>
              </div>

              <div className="bg-white border rounded-xl p-8" style={{ borderColor: '#F1C40F' }}>
                <h3 className="text-xl font-semibold mb-4" style={{ color: '#34495D' }}>
                  Processus de demande
                </h3>
                <ol className="space-y-4">
                  {[
                    { step: '1', title: 'Envoi de votre demande', desc: 'Remplissez le formulaire avec vos informations', color: '#C03A2B' },
                    { step: '2', title: 'Premier contact', desc: 'Nous vous contactons sous 48h pour échanger', color: '#2980B9' },
                    { step: '3', title: 'Proposition commerciale', desc: 'Réception d\'un devis détaillé personnalisé', color: '#27AE60' },
                    { step: '4', title: 'Démarrage du projet', desc: 'Lancement de votre projet après validation', color: '#F1C40F' }
                  ].map((item, index) => (
                    <li key={index} className="flex space-x-3">
                      <div className="w-8 h-8 text-white rounded-full flex items-center justify-center flex-shrink-0 font-semibold" style={{ backgroundColor: item.color }}>
                        {item.step}
                      </div>
                      <div>
                        <div className="font-medium" style={{ color: '#34495D' }}>{item.title}</div>
                        <div className="text-sm" style={{ color: '#7f8c8d' }}>
                          {item.desc}
                        </div>
                      </div>
                    </li>
                  ))}
                </ol>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="bg-gray-50 py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <p className="text-lg font-semibold mb-2 uppercase tracking-wide" style={{ color: '#2980B9' }}>FAQ</p>
            <h2 className="text-3xl font-bold" style={{ color: '#34495D' }}>
              Questions fréquentes
            </h2>
          </div>

          <div className="space-y-6">
            {[
              { q: 'Combien coûte une prestation ?', a: 'Nos tarifs varient selon la complexité et la durée du projet. Nous proposons des prix compétitifs adaptés aux PME et startups. Contactez-nous pour un devis personnalisé gratuit.', color: '#C03A2B' },
              { q: 'Quelle est la durée moyenne d\'un projet ?', a: 'La durée varie de quelques semaines à plusieurs mois selon le projet. Nous établissons un planning précis dès la phase de proposition commerciale.', color: '#2980B9' },
              { q: 'Qui travaillera sur mon projet ?', a: 'Des étudiants ingénieurs de l\'ENSEM spécialisés dans votre domaine, supervisés par notre équipe qualité et des enseignants-chercheurs.', color: '#27AE60' },
              { q: 'Quelles garanties proposez-vous ?', a: 'Tous nos projets sont couverts par l\'assurance de la CNJE. Nous proposons également un suivi post-livraison et une garantie satisfaction.', color: '#F1C40F' }
            ].map((faq, index) => (
              <div key={index} className="bg-white rounded-lg p-6 shadow-md hover:shadow-lg transition-shadow border-l-4" style={{ borderLeftColor: faq.color }}>
                <h3 className="font-semibold mb-2" style={{ color: '#34495D' }}>
                  {faq.q}
                </h3>
                <p className="text-sm" style={{ color: '#7f8c8d' }}>
                  {faq.a}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
