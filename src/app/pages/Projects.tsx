import { useState } from "react";
import { Code, Cpu, BarChart3, Lightbulb, CheckCircle, Calendar } from "lucide-react";

export default function Projects() {
  const [selectedCategory, setSelectedCategory] = useState("all");

  const categories = [
    { id: "all", label: "Tous les projets" },
    { id: "software", label: "Développement logiciel" },
    { id: "embedded", label: "Systèmes embarqués" },
    { id: "data", label: "Data & Analytics" },
    { id: "innovation", label: "Innovation" },
  ];

  const projects = [
    {
      category: "software",
      icon: Code,
      title: "Application de gestion de flotte",
      client: "PME Logistique",
      description:
        "Développement d'une application web pour la gestion et le suivi en temps réel d'une flotte de véhicules.",
      tech: ["React", "Node.js", "PostgreSQL", "Google Maps API"],
      duration: "3 mois",
      achievements: [
        "Réduction de 40% du temps de gestion",
        "Interface intuitive et responsive",
        "Intégration GPS en temps réel",
      ],
    },
    {
      category: "embedded",
      icon: Cpu,
      title: "Système de monitoring IoT",
      client: "Industrie manufacturière",
      description:
        "Conception d'un système de capteurs connectés pour le monitoring de chaînes de production.",
      tech: ["Arduino", "MQTT", "InfluxDB", "Grafana"],
      duration: "4 mois",
      achievements: [
        "Surveillance 24/7 de 50+ capteurs",
        "Alertes en temps réel",
        "Réduction des temps d'arrêt de 30%",
      ],
    },
    {
      category: "data",
      icon: BarChart3,
      title: "Dashboard analytique",
      client: "E-commerce",
      description:
        "Création d'un tableau de bord interactif pour l'analyse des ventes et du comportement client.",
      tech: ["Python", "Pandas", "Plotly", "Dash"],
      duration: "2 mois",
      achievements: [
        "Visualisation de +100k transactions",
        "Prédictions de tendances",
        "Identification de segments clients",
      ],
    },
    {
      category: "software",
      icon: Code,
      title: "Plateforme de réservation",
      client: "Association sportive",
      description:
        "Application mobile et web pour la réservation de créneaux et la gestion des adhérents.",
      tech: ["React Native", "Firebase", "Stripe"],
      duration: "3 mois",
      achievements: [
        "500+ utilisateurs actifs",
        "Paiement en ligne sécurisé",
        "Notifications automatiques",
      ],
    },
    {
      category: "embedded",
      icon: Cpu,
      title: "Robot autonome de navigation",
      client: "Projet de recherche",
      description:
        "Développement d'un robot capable de navigation autonome dans un environnement complexe.",
      tech: ["ROS", "Python", "LiDAR", "Vision par ordinateur"],
      duration: "5 mois",
      achievements: [
        "Navigation autonome réussie",
        "Évitement d'obstacles en temps réel",
        "Cartographie SLAM",
      ],
    },
    {
      category: "innovation",
      icon: Lightbulb,
      title: "Solution de maintenance prédictive",
      client: "Startup industrielle",
      description:
        "Système d'intelligence artificielle pour prédire les pannes d'équipements industriels.",
      tech: ["Python", "TensorFlow", "Azure ML"],
      duration: "4 mois",
      achievements: [
        "Précision de prédiction >85%",
        "Réduction des coûts de maintenance",
        "ROI positif en 6 mois",
      ],
    },
    {
      category: "data",
      icon: BarChart3,
      title: "Analyse d'image par deep learning",
      client: "Laboratoire de recherche",
      description:
        "Développement d'un modèle de deep learning pour l'analyse automatique d'images médicales.",
      tech: ["Python", "PyTorch", "OpenCV"],
      duration: "6 mois",
      achievements: [
        "Détection automatisée",
        "Précision de 92%",
        "Publication scientifique",
      ],
    },
    {
      category: "software",
      icon: Code,
      title: "API de gestion documentaire",
      client: "Cabinet d'avocats",
      description:
        "API REST pour la gestion, recherche et classification automatique de documents juridiques.",
      tech: ["Django", "Elasticsearch", "Docker"],
      duration: "3 mois",
      achievements: [
        "Recherche full-text performante",
        "Classification automatique",
        "Interface d'administration",
      ],
    },
    {
      category: "innovation",
      icon: Lightbulb,
      title: "Système de réalité augmentée",
      client: "Musée local",
      description:
        "Application de réalité augmentée pour enrichir l'expérience des visiteurs du musée.",
      tech: ["Unity", "ARKit", "Vuforia"],
      duration: "4 mois",
      achievements: [
        "10+ expériences interactives",
        "Compatible iOS et Android",
        "Retours visiteurs très positifs",
      ],
    },
  ];

  const filteredProjects =
    selectedCategory === "all"
      ? projects
      : projects.filter((p) => p.category === selectedCategory);

  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-blue-600 to-blue-800 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <h1 className="text-4xl lg:text-5xl font-bold mb-6">Nos projets</h1>
            <p className="text-xl text-blue-100">
              Découvrez une sélection de projets réalisés avec succès pour nos clients.
              Des solutions concrètes et innovantes dans des domaines variés.
            </p>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="bg-gray-50 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="text-4xl font-bold text-blue-600 mb-2">150+</div>
              <div className="text-gray-600">Projets réalisés</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-blue-600 mb-2">80+</div>
              <div className="text-gray-600">Clients satisfaits</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-blue-600 mb-2">95%</div>
              <div className="text-gray-600">Taux de satisfaction</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-blue-600 mb-2">15</div>
              <div className="text-gray-600">Années d'expérience</div>
            </div>
          </div>
        </div>
      </section>

      {/* Filter Section */}
      <section className="py-8 bg-white border-b border-gray-200 sticky top-16 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap gap-2 justify-center">
            {categories.map((category) => (
              <button
                key={category.id}
                onClick={() => setSelectedCategory(category.id)}
                className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                  selectedCategory === category.id
                    ? "bg-blue-600 text-white"
                    : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                }`}
              >
                {category.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProjects.map((project, index) => (
              <div
                key={index}
                className="bg-white rounded-xl shadow-sm hover:shadow-lg transition-all border border-gray-100 overflow-hidden group"
              >
                <div className="p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center group-hover:bg-blue-600 transition-colors">
                      <project.icon className="h-6 w-6 text-blue-600 group-hover:text-white transition-colors" />
                    </div>
                    <div className="flex items-center text-sm text-gray-500">
                      <Calendar className="h-4 w-4 mr-1" />
                      {project.duration}
                    </div>
                  </div>

                  <h3 className="text-xl font-semibold text-gray-900 mb-2">
                    {project.title}
                  </h3>

                  <div className="text-sm text-blue-600 font-medium mb-3">
                    {project.client}
                  </div>

                  <p className="text-gray-600 text-sm mb-4">{project.description}</p>

                  <div className="mb-4">
                    <div className="text-xs font-semibold text-gray-500 mb-2">
                      Technologies
                    </div>
                    <div className="flex flex-wrap gap-1">
                      {project.tech.map((tech, idx) => (
                        <span
                          key={idx}
                          className="px-2 py-1 bg-gray-100 text-gray-700 text-xs rounded"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div>
                    <div className="text-xs font-semibold text-gray-500 mb-2">
                      Résultats clés
                    </div>
                    <ul className="space-y-1">
                      {project.achievements.map((achievement, idx) => (
                        <li
                          key={idx}
                          className="flex items-start space-x-2 text-xs text-gray-600"
                        >
                          <CheckCircle className="h-4 w-4 text-green-600 flex-shrink-0 mt-0.5" />
                          <span>{achievement}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {filteredProjects.length === 0 && (
            <div className="text-center py-12">
              <p className="text-gray-500">Aucun projet dans cette catégorie.</p>
            </div>
          )}
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="bg-gray-50 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Ils nous font confiance
            </h2>
            <p className="text-xl text-gray-600">
              Retours de nos clients sur leur expérience avec ENSEM Conseil
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white p-6 rounded-xl shadow-sm">
              <div className="flex items-center mb-4">
                {[...Array(5)].map((_, i) => (
                  <svg
                    key={i}
                    className="w-5 h-5 text-yellow-400 fill-current"
                    viewBox="0 0 20 20"
                  >
                    <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z" />
                  </svg>
                ))}
              </div>
              <p className="text-gray-600 mb-4">
                "Équipe professionnelle et réactive. Le projet a été livré dans les
                temps avec une qualité irréprochable. Je recommande vivement !"
              </p>
              <div className="font-semibold text-gray-900">Marie Dupont</div>
              <div className="text-sm text-gray-500">Directrice, PME Logistique</div>
            </div>

            <div className="bg-white p-6 rounded-xl shadow-sm">
              <div className="flex items-center mb-4">
                {[...Array(5)].map((_, i) => (
                  <svg
                    key={i}
                    className="w-5 h-5 text-yellow-400 fill-current"
                    viewBox="0 0 20 20"
                  >
                    <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z" />
                  </svg>
                ))}
              </div>
              <p className="text-gray-600 mb-4">
                "Des étudiants compétents qui apportent un regard neuf et des solutions
                innovantes. Très bonne communication tout au long du projet."
              </p>
              <div className="font-semibold text-gray-900">Thomas Martin</div>
              <div className="text-sm text-gray-500">CTO, Startup Tech</div>
            </div>

            <div className="bg-white p-6 rounded-xl shadow-sm">
              <div className="flex items-center mb-4">
                {[...Array(5)].map((_, i) => (
                  <svg
                    key={i}
                    className="w-5 h-5 text-yellow-400 fill-current"
                    viewBox="0 0 20 20"
                  >
                    <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z" />
                  </svg>
                ))}
              </div>
              <p className="text-gray-600 mb-4">
                "Excellent rapport qualité-prix. Les livrables sont bien documentés et
                l'équipe a fait preuve d'une grande adaptabilité."
              </p>
              <div className="font-semibold text-gray-900">Sophie Bernard</div>
              <div className="text-sm text-gray-500">Responsable IT, E-commerce</div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-blue-600 py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-white mb-4">
            Votre projet sera peut-être le prochain !
          </h2>
          <p className="text-xl text-blue-100 mb-8">
            Contactez-nous pour discuter de votre projet et découvrir comment nous pouvons vous aider.
          </p>
          <a
            href="/contact"
            className="inline-block px-8 py-4 bg-white text-blue-600 font-semibold rounded-lg hover:bg-blue-50 transition-colors"
          >
            Démarrer un projet
          </a>
        </div>
      </section>
    </div>
  );
}
