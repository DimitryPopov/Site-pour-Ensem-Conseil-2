import {
  Cpu,
  Code,
  BarChart3,
  Cog,
  Lightbulb,
  FileSearch,
  Briefcase,
  Zap,
  CheckCircle,
} from "lucide-react";

export default function Services() {
  const services = [
    {
      icon: Code,
      title: "Développement logiciel",
      description:
        "Création d'applications web et mobiles, développement de solutions sur mesure adaptées à vos besoins spécifiques.",
      features: [
        "Applications web React/Angular",
        "Applications mobiles natives et hybrides",
        "API et backends",
        "Bases de données",
      ],
    },
    {
      icon: Cpu,
      title: "Systèmes embarqués",
      description:
        "Conception et programmation de systèmes embarqués pour vos projets IoT et automatisation.",
      features: [
        "Programmation microcontrôleurs",
        "IoT et capteurs",
        "Automatisation industrielle",
        "Prototypage électronique",
      ],
    },
    {
      icon: BarChart3,
      title: "Analyse de données",
      description:
        "Exploitez vos données pour prendre des décisions éclairées grâce à nos analyses et visualisations.",
      features: [
        "Data mining et analyse statistique",
        "Visualisation de données",
        "Tableaux de bord interactifs",
        "Machine Learning",
      ],
    },
    {
      icon: Cog,
      title: "Automatisation",
      description:
        "Optimisez vos processus grâce à l'automatisation et améliorez votre productivité.",
      features: [
        "Automatisation de processus",
        "Scripts et outils sur mesure",
        "Optimisation de workflows",
        "Intégration de systèmes",
      ],
    },
    {
      icon: Lightbulb,
      title: "Innovation et R&D",
      description:
        "Accompagnement dans vos projets de recherche et développement pour innover et vous démarquer.",
      features: [
        "Étude de faisabilité",
        "Prototypage rapide",
        "Veille technologique",
        "Proof of concept",
      ],
    },
    {
      icon: FileSearch,
      title: "Audit et conseil",
      description:
        "Analyse de vos systèmes existants et recommandations pour améliorer performance et sécurité.",
      features: [
        "Audit technique",
        "Conseil en architecture",
        "Optimisation de performances",
        "Sécurité informatique",
      ],
    },
  ];

  const process = [
    {
      step: "01",
      title: "Prise de contact",
      description:
        "Échangez avec nous sur vos besoins et vos objectifs. Nous analysons ensemble votre projet.",
    },
    {
      step: "02",
      title: "Proposition commerciale",
      description:
        "Nous vous proposons une solution sur mesure avec un devis détaillé et un planning prévisionnel.",
    },
    {
      step: "03",
      title: "Réalisation",
      description:
        "Notre équipe de consultants met en œuvre la solution avec un suivi régulier de l'avancement.",
    },
    {
      step: "04",
      title: "Livraison et suivi",
      description:
        "Livraison de votre projet avec documentation complète et accompagnement post-livraison.",
    },
  ];

  return (
    <div>
      {/* Hero Section */}
      <section className="text-white py-20 relative overflow-hidden" style={{ backgroundColor: '#34495D' }}>
        <div className="absolute inset-0 opacity-15">
          <div className="absolute top-0 right-1/4 w-96 h-96 rounded-full" style={{ background: 'radial-gradient(circle, #2980B9 0%, transparent 70%)' }}></div>
          <div className="absolute bottom-0 left-1/4 w-96 h-96 rounded-full" style={{ background: 'radial-gradient(circle, #27AE60 0%, transparent 70%)' }}></div>
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-3xl">
            <p className="text-lg mb-3 tracking-wide uppercase" style={{ color: '#F1C40F' }}>Ce que nous proposons</p>
            <h1 className="text-4xl lg:text-5xl font-bold mb-6 uppercase">
              Nos services
            </h1>
            <p className="text-xl text-gray-300 leading-relaxed">
              Des solutions techniques innovantes adaptées à vos besoins,
              portées par l'expertise de nos étudiants ingénieurs en électricité,
              mécanique et informatique.
            </p>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => {
              const colors = ['#C03A2B', '#2980B9', '#27AE60', '#F1C40F', '#C03A2B', '#2980B9'];
              const bgColors = ['rgba(192, 58, 43, 0.1)', 'rgba(41, 128, 185, 0.1)', 'rgba(39, 174, 96, 0.1)', 'rgba(241, 196, 15, 0.1)', 'rgba(192, 58, 43, 0.1)', 'rgba(41, 128, 185, 0.1)'];
              const color = colors[index];
              const bgColor = bgColors[index];

              return (
                <div
                  key={index}
                  className="bg-white p-8 rounded-lg shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-2 border-t-4"
                  style={{ borderTopColor: color }}
                >
                  <div className="w-14 h-14 rounded-lg flex items-center justify-center mb-6 transition-transform duration-300 hover:scale-110" style={{ backgroundColor: bgColor }}>
                    <service.icon className="h-7 w-7" style={{ color }} />
                  </div>
                  <h3 className="text-xl font-semibold mb-3" style={{ color: '#34495D' }}>
                    {service.title}
                  </h3>
                  <p className="mb-6" style={{ color: '#7f8c8d' }}>{service.description}</p>
                  <ul className="space-y-2">
                    {service.features.map((feature, idx) => (
                      <li key={idx} className="flex items-start space-x-2 text-sm">
                        <CheckCircle className="h-5 w-5 flex-shrink-0 mt-0.5" style={{ color }} />
                        <span style={{ color: '#34495D' }}>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="bg-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <p className="text-lg font-semibold mb-2 uppercase tracking-wide" style={{ color: '#2980B9' }}>Comment nous travaillons</p>
            <h2 className="text-3xl font-bold mb-4" style={{ color: '#34495D' }}>
              Notre démarche
            </h2>
            <p className="text-xl max-w-3xl mx-auto" style={{ color: '#7f8c8d' }}>
              Un processus éprouvé pour garantir la réussite de votre projet
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {process.map((item, index) => {
              const colors = ['#C03A2B', '#2980B9', '#27AE60', '#F1C40F'];
              const bgColors = ['rgba(192, 58, 43, 0.1)', 'rgba(41, 128, 185, 0.1)', 'rgba(39, 174, 96, 0.1)', 'rgba(241, 196, 15, 0.1)'];

              return (
                <div key={index} className="relative">
                  <div className="bg-gray-50 p-6 rounded-lg shadow-md h-full transition-all duration-300 hover:-translate-y-2 border-l-4" style={{ borderLeftColor: colors[index] }}>
                    <div className="text-5xl font-bold mb-4 opacity-20" style={{ color: colors[index] }}>
                      {item.step}
                    </div>
                    <h3 className="text-lg font-semibold mb-3" style={{ color: '#34495D' }}>
                      {item.title}
                    </h3>
                    <p className="text-sm" style={{ color: '#7f8c8d' }}>{item.description}</p>
                  </div>
                  {index < process.length - 1 && (
                    <div className="hidden lg:block absolute top-1/2 -right-4 w-8 h-0.5" style={{ backgroundColor: colors[index + 1] }} />
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Expertise Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <p className="text-lg font-semibold mb-2 uppercase tracking-wide" style={{ color: '#27AE60' }}>Notre valeur ajoutée</p>
              <h2 className="text-3xl font-bold mb-6" style={{ color: '#34495D' }}>
                Une expertise reconnue
              </h2>
              <p className="mb-6" style={{ color: '#7f8c8d' }}>
                ENSEM Conseil bénéficie de l'excellence de la formation dispensée
                à l'École Nationale Supérieure d'Électricité et de Mécanique. Nos
                consultants sont formés aux technologies de pointe et aux méthodes
                de gestion de projet les plus récentes.
              </p>
              <div className="space-y-4">
                <div className="flex items-start space-x-3">
                  <div className="w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0" style={{ backgroundColor: '#C03A2B' }}>
                    <Briefcase className="h-5 w-5 text-white" />
                  </div>
                  <div>
                    <h3 className="font-semibold" style={{ color: '#34495D' }}>Qualité professionnelle</h3>
                    <p className="text-sm" style={{ color: '#7f8c8d' }}>
                      Des livrables de niveau professionnel validés par nos responsables qualité
                    </p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0" style={{ backgroundColor: '#2980B9' }}>
                    <Zap className="h-5 w-5 text-white" />
                  </div>
                  <div>
                    <h3 className="font-semibold" style={{ color: '#34495D' }}>Réactivité</h3>
                    <p className="text-sm" style={{ color: '#7f8c8d' }}>
                      Une équipe dynamique et disponible pour répondre rapidement à vos besoins
                    </p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0" style={{ backgroundColor: '#27AE60' }}>
                    <CheckCircle className="h-5 w-5 text-white" />
                  </div>
                  <div>
                    <h3 className="font-semibold" style={{ color: '#34495D' }}>Garantie</h3>
                    <p className="text-sm" style={{ color: '#7f8c8d' }}>
                      Tous nos projets sont couverts par l'assurance de la Confédération Nationale des Junior-Entreprises
                    </p>
                  </div>
                </div>
              </div>
            </div>
            <div className="p-1 rounded-2xl" style={{ background: 'linear-gradient(135deg, #C03A2B, #2980B9, #27AE60, #F1C40F)' }}>
              <div className="bg-white p-8 rounded-xl shadow-lg">
                <h3 className="text-xl font-semibold mb-4" style={{ color: '#34495D' }}>
                  Domaines de compétences
                </h3>
                <div className="space-y-3">
                  {[
                    { name: "Électrotechnique", color: '#C03A2B' },
                    { name: "Automatisme", color: '#2980B9' },
                    { name: "Mécanique", color: '#27AE60' },
                    { name: "Informatique", color: '#F1C40F' },
                    { name: "Énergétique", color: '#C03A2B' },
                    { name: "Télécommunications", color: '#2980B9' },
                    { name: "Robotique", color: '#27AE60' },
                    { name: "Intelligence artificielle", color: '#F1C40F' },
                  ].map((domain, index) => (
                    <div key={index} className="flex items-center space-x-3 group">
                      <div className="w-2 h-2 rounded-full transition-all duration-300 group-hover:w-3 group-hover:h-3" style={{ backgroundColor: domain.color }} />
                      <span style={{ color: '#34495D' }}>{domain.name}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 relative overflow-hidden" style={{ backgroundColor: '#34495D' }}>
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-1/2 left-1/2 w-96 h-96 rounded-full" style={{ background: 'radial-gradient(circle, #F1C40F 0%, transparent 70%)' }}></div>
        </div>
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <h2 className="text-4xl font-bold text-white mb-4">
            Un projet en tête ?
          </h2>
          <p className="text-xl text-gray-300 mb-8 leading-relaxed">
            Discutons ensemble de vos besoins et trouvons la solution adaptée.
          </p>
          <a
            href="/contact"
            className="inline-block px-8 py-4 font-semibold rounded-lg transition-all duration-300 hover:-translate-y-1 shadow-lg hover:shadow-xl"
            style={{ backgroundColor: '#F1C40F', color: '#34495D' }}
          >
            Demander un devis
          </a>
        </div>
      </section>
    </div>
  );
}
