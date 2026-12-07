import { useState } from "react";
import { Link } from "react-router";
import { Code, Cpu, BarChart3, Lightbulb, CheckCircle, Calendar, type LucideIcon } from "lucide-react";
import { Glow } from "../components/Glow";
import { PageHero } from "../components/PageHero";
import { usePageTitle } from "../hooks/usePageTitle";
import { accentForIndex, accents, type Accent } from "../theme/accents";

type CategoryId = "software" | "embedded" | "data" | "innovation";

/** Filtre sélectionné : une catégorie précise, ou "all" pour tout afficher. */
type CategoryFilter = "all" | CategoryId;

interface Project {
  category: CategoryId;
  icon: LucideIcon;
  title: string;
  client: string;
  description: string;
  tech: string[];
  duration: string;
  achievements: string[];
}

/** Chaque catégorie de projet a sa couleur d'accent, reprise sur toutes ses cartes. */
const categoryAccents: Record<CategoryId, Accent> = {
  software: accents.blue,
  embedded: accents.red,
  data: accents.green,
  innovation: accents.yellow,
};

/** Étoile pleine utilisée pour la note des témoignages. */
function StarIcon() {
  return (
    <svg className="w-5 h-5 text-ec-yellow fill-current" viewBox="0 0 20 20" aria-hidden="true">
      <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z" />
    </svg>
  );
}

export default function Projects() {
  usePageTitle("Projets");

  const [selectedCategory, setSelectedCategory] = useState<CategoryFilter>("all");

  const categories: { id: CategoryFilter; label: string }[] = [
    { id: "all", label: "Tous les projets" },
    { id: "software", label: "Développement logiciel" },
    { id: "embedded", label: "Systèmes embarqués" },
    { id: "data", label: "Data & Analytics" },
    { id: "innovation", label: "Innovation" },
  ];

  const stats = [
    { value: "150+", label: "Projets réalisés" },
    { value: "80+", label: "Clients satisfaits" },
    { value: "95%", label: "Taux de satisfaction" },
    { value: "15", label: "Années d'expérience" },
  ];

  const projects: Project[] = [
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

  const testimonials = [
    {
      quote:
        "Équipe professionnelle et réactive. Le projet a été livré dans les temps avec une qualité irréprochable. Je recommande vivement !",
      author: "Marie Dupont",
      role: "Directrice, PME Logistique",
    },
    {
      quote:
        "Des étudiants compétents qui apportent un regard neuf et des solutions innovantes. Très bonne communication tout au long du projet.",
      author: "Thomas Martin",
      role: "CTO, Startup Tech",
    },
    {
      quote:
        "Excellent rapport qualité-prix. Les livrables sont bien documentés et l'équipe a fait preuve d'une grande adaptabilité.",
      author: "Sophie Bernard",
      role: "Responsable IT, E-commerce",
    },
  ];

  const filteredProjects =
    selectedCategory === "all"
      ? projects
      : projects.filter((project) => project.category === selectedCategory);

  return (
    <div>
      {/* Hero Section */}
      <PageHero title="Nos projets">
        Découvrez une sélection de projets réalisés avec succès pour nos clients.
        Des solutions concrètes et innovantes dans des domaines variés.
      </PageHero>

      {/* Stats Section */}
      <section className="bg-gray-50 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={stat.label} className="text-center">
                <div className={`text-4xl font-bold mb-2 ${accentForIndex(index).text}`}>
                  {stat.value}
                </div>
                <div className="text-ec-dark">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Filter Section. La barre de filtres reste visible au défilement sur grand écran seulement :
          sur mobile, elle occuperait plus d'un quart de l'écran. */}
      <section className="py-8 bg-white border-b border-gray-200 md:sticky md:top-16 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap gap-2 justify-center">
            {categories.map((category) => (
              <button
                key={category.id}
                type="button"
                aria-pressed={selectedCategory === category.id}
                onClick={() => setSelectedCategory(category.id)}
                className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                  selectedCategory === category.id
                    ? "bg-ec-dark text-white"
                    : "bg-muted text-ec-dark hover:bg-gray-200"
                }`}
              >
                {category.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProjects.map((project) => {
              const accent = categoryAccents[project.category];
              return (
                <div
                  key={project.title}
                  className={`bg-white rounded-lg shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-2 border-t-4 ${accent.topBorder}`}
                >
                  <div className="p-6">
                    <div className="flex items-start justify-between mb-4">
                      <div className={`w-12 h-12 rounded-lg flex items-center justify-center ${accent.softBackground}`}>
                        <project.icon className={`h-6 w-6 ${accent.text}`} />
                      </div>
                      <div className="flex items-center text-sm text-muted-foreground">
                        <Calendar className="h-4 w-4 mr-1" />
                        {project.duration}
                      </div>
                    </div>

                    <h3 className="text-xl font-semibold text-ec-dark mb-2">
                      {project.title}
                    </h3>

                    <div className="text-sm text-ec-blue font-medium mb-3">
                      {project.client}
                    </div>

                    <p className="text-muted-foreground text-sm mb-4">{project.description}</p>

                    <div className="mb-4">
                      <div className="text-xs font-semibold text-muted-foreground mb-2">
                        Technologies
                      </div>
                      <div className="flex flex-wrap gap-1">
                        {project.tech.map((tech) => (
                          <span
                            key={tech}
                            className="px-2 py-1 bg-muted text-ec-dark text-xs rounded"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div>
                      <div className="text-xs font-semibold text-muted-foreground mb-2">
                        Résultats clés
                      </div>
                      <ul className="space-y-1">
                        {project.achievements.map((achievement) => (
                          <li
                            key={achievement}
                            className="flex items-start space-x-2 text-xs text-ec-dark"
                          >
                            <CheckCircle className="h-4 w-4 text-ec-green flex-shrink-0 mt-0.5" />
                            <span>{achievement}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {filteredProjects.length === 0 && (
            <div className="text-center py-12">
              <p className="text-muted-foreground">Aucun projet dans cette catégorie.</p>
            </div>
          )}
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="bg-gray-50 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-ec-dark mb-4">
              Ils nous font confiance
            </h2>
            <p className="text-xl text-muted-foreground">
              Retours de nos clients sur leur expérience avec ENSEM Conseil
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial) => (
              <div key={testimonial.author} className="bg-white p-6 rounded-lg shadow-md">
                <div className="flex items-center mb-4" role="img" aria-label="Note : 5 étoiles sur 5">
                  {[1, 2, 3, 4, 5].map((starNumber) => (
                    <StarIcon key={starNumber} />
                  ))}
                </div>
                <p className="text-muted-foreground mb-4">"{testimonial.quote}"</p>
                <div className="font-semibold text-ec-dark">{testimonial.author}</div>
                <div className="text-sm text-muted-foreground">{testimonial.role}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative overflow-hidden bg-ec-dark py-16">
        <div className="absolute inset-0 opacity-10" aria-hidden="true">
          <Glow color="var(--ec-yellow)" className="top-0 left-1/4" />
          <Glow color="var(--ec-green)" className="bottom-0 right-1/4" />
        </div>
        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-white mb-4">
            Votre projet sera peut-être le prochain !
          </h2>
          <p className="text-xl text-gray-300 mb-8">
            Contactez-nous pour discuter de votre projet et découvrir comment nous pouvons vous aider.
          </p>
          <Link
            to="/contact"
            className="inline-block px-8 py-4 bg-ec-yellow text-ec-dark font-semibold rounded-lg transition-all duration-300 hover:-translate-y-1 shadow-lg hover:shadow-xl"
          >
            Démarrer un projet
          </Link>
        </div>
      </section>
    </div>
  );
}
