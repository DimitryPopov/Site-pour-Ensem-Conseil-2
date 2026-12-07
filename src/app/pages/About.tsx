import { Users, Target, Award, TrendingUp, Heart, Shield } from "lucide-react";
import { Glow } from "../components/Glow";
import { PageHero } from "../components/PageHero";
import { PhotoPlaceholder } from "../components/PhotoPlaceholder";
import { usePageTitle } from "../hooks/usePageTitle";
import { accentForIndex } from "../theme/accents";

export default function About() {
  usePageTitle("À propos");

  const values = [
    {
      icon: Shield,
      title: "Professionnalisme",
      description:
        "Nous nous engageons à fournir des prestations de qualité professionnelle avec rigueur et sérieux.",
    },
    {
      icon: Heart,
      title: "Engagement",
      description:
        "Chaque projet est porté par des étudiants passionnés et motivés à réussir votre mission.",
    },
    {
      icon: TrendingUp,
      title: "Innovation",
      description:
        "Nous apportons un regard neuf et des solutions innovantes grâce à notre formation de pointe.",
    },
    {
      icon: Users,
      title: "Collaboration",
      description:
        "Nous travaillons en étroite collaboration avec nos clients pour garantir leur satisfaction.",
    },
  ];

  const team = [
    {
      name: "Bureau Président",
      role: "Direction générale",
      description: "Pilote la stratégie et le développement de la JE",
    },
    {
      name: "Bureau Trésorier",
      role: "Gestion financière",
      description: "Assure la gestion financière et administrative",
    },
    {
      name: "Bureau Vice-Président",
      role: "Développement commercial",
      description: "Développe le portefeuille clients et le réseau",
    },
    {
      name: "Pôle Qualité",
      role: "Qualité et satisfaction",
      description: "Garantit la qualité des livrables et la satisfaction client",
    },
    {
      name: "Pôle RH",
      role: "Ressources humaines",
      description: "Recrute et forme les consultants",
    },
    {
      name: "Pôle Communication",
      role: "Communication",
      description: "Gère la communication et l'image de la JE",
    },
  ];

  const stats = [
    { value: "2008", label: "Année de création" },
    { value: "150+", label: "Projets réalisés" },
    { value: "30+", label: "Consultants actifs" },
    { value: "CNJE", label: "Membre certifié" },
  ];

  const cnjeGuarantees = [
    "Une assurance responsabilité civile professionnelle",
    "Un cadre juridique et contractuel sécurisé",
    "Des standards de qualité reconnus",
    "Un réseau national de compétences",
  ];

  const ensemDomains = [
    "Électrotechnique",
    "Mécanique",
    "Énergétique",
    "Automatique",
    "Informatique",
    "Télécommunications",
  ];

  return (
    <div>
      {/* Hero Section */}
      <PageHero title="À propos d'ENSEM Conseil">
        La Junior-Entreprise de l'École Nationale Supérieure d'Électricité
        et de Mécanique, au service de vos projets depuis 2008.
      </PageHero>

      {/* Mission Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="aspect-video rounded-lg overflow-hidden shadow-lg">
              <PhotoPlaceholder number={3} />
            </div>
            <div>
              <div className="flex items-center space-x-3 mb-4">
                <Target className="h-8 w-8 text-ec-green" />
                <h2 className="text-3xl font-bold text-ec-dark">Notre mission</h2>
              </div>
              <p className="text-muted-foreground mb-4">
                ENSEM Conseil est la Junior-Entreprise de l'ENSEM, une grande école d'ingénieurs
                située à Nancy. Notre mission est double :
              </p>
              <ul className="space-y-3 text-muted-foreground">
                <li className="flex items-start space-x-2">
                  <div className="w-1.5 h-1.5 bg-ec-green rounded-full mt-2 flex-shrink-0" />
                  <span>
                    <strong className="text-ec-dark">Pour nos clients :</strong> Offrir des
                    services de conseil et d'expertise technique de qualité à des tarifs
                    compétitifs, en mettant à profit les compétences pointues de nos étudiants
                    ingénieurs.
                  </span>
                </li>
                <li className="flex items-start space-x-2">
                  <div className="w-1.5 h-1.5 bg-ec-green rounded-full mt-2 flex-shrink-0" />
                  <span>
                    <strong className="text-ec-dark">Pour nos étudiants :</strong> Permettre
                    aux élèves ingénieurs de l'ENSEM de développer leurs compétences
                    professionnelles à travers des missions concrètes et valorisantes.
                  </span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="bg-gray-50 py-16">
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

      {/* Values Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-ec-dark mb-4">Nos valeurs</h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Les principes qui guident notre action au quotidien
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => {
              const accent = accentForIndex(index);
              return (
                <div
                  key={value.title}
                  className={`bg-white p-6 rounded-lg shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-2 border-t-4 text-center ${accent.topBorder}`}
                >
                  <div className={`w-14 h-14 rounded-full flex items-center justify-center mx-auto mb-4 ${accent.softBackground}`}>
                    <value.icon className={`h-7 w-7 ${accent.text}`} />
                  </div>
                  <h3 className="text-lg font-semibold text-ec-dark mb-2">
                    {value.title}
                  </h3>
                  <p className="text-muted-foreground text-sm">{value.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CNJE Section */}
      <section className="relative overflow-hidden bg-ec-dark py-16">
        <div className="absolute inset-0 opacity-10" aria-hidden="true">
          <Glow color="var(--ec-green)" className="top-0 left-1/4" />
          <Glow color="var(--ec-yellow)" className="bottom-0 right-1/4" />
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="text-white">
              <div className="flex items-center space-x-3 mb-4">
                <Award className="h-8 w-8 text-ec-yellow" />
                <h2 className="text-3xl font-bold">Membre de la CNJE</h2>
              </div>
              <p className="text-gray-300 mb-4">
                ENSEM Conseil est membre de la Confédération Nationale des Junior-Entreprises
                (CNJE), qui regroupe plus de 200 Junior-Entreprises en France.
              </p>
              <p className="text-gray-300">
                Cette affiliation nous permet de bénéficier d'une assurance professionnelle,
                d'un cadre juridique sécurisé, et d'un réseau national de Junior-Entrepreneurs.
              </p>
            </div>
            <div className="bg-white/10 backdrop-blur-sm p-8 rounded-xl">
              <h3 className="text-xl font-semibold text-white mb-4">
                Ce que cela garantit pour vous
              </h3>
              <ul className="space-y-3 text-gray-300">
                {cnjeGuarantees.map((guarantee) => (
                  <li key={guarantee} className="flex items-start space-x-2">
                    <div className="w-1.5 h-1.5 bg-ec-yellow rounded-full mt-2 flex-shrink-0" />
                    <span>{guarantee}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-ec-dark mb-4">Notre organisation</h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Une équipe structurée pour vous accompagner efficacement
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {team.map((member, index) => {
              const accent = accentForIndex(index);
              return (
                <div
                  key={member.name}
                  className={`bg-white p-6 rounded-lg shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-2 border-t-4 ${accent.topBorder}`}
                >
                  <div className={`w-12 h-12 rounded-lg flex items-center justify-center mb-4 ${accent.softBackground}`}>
                    <Users className={`h-6 w-6 ${accent.text}`} />
                  </div>
                  <h3 className="text-lg font-semibold text-ec-dark mb-1">
                    {member.name}
                  </h3>
                  <div className="text-sm text-ec-blue font-medium mb-2">{member.role}</div>
                  <p className="text-muted-foreground text-sm">{member.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* L'ENSEM Section */}
      <section className="bg-gray-50 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold text-ec-dark mb-6">L'ENSEM</h2>
              <p className="text-muted-foreground mb-4">
                L'École Nationale Supérieure d'Électricité et de Mécanique (ENSEM) est
                une grande école d'ingénieurs située à Nancy, en Lorraine. Fondée en 1900,
                elle forme des ingénieurs de haut niveau dans les domaines de l'électricité,
                de la mécanique, de l'énergétique et de l'informatique.
              </p>
              <p className="text-muted-foreground mb-4">
                L'école est reconnue pour la qualité de sa formation et l'excellence de
                ses diplômés, qui occupent des postes à responsabilité dans de nombreuses
                entreprises nationales et internationales.
              </p>
              <div className="bg-ec-green/10 p-6 rounded-lg">
                <h3 className="font-semibold text-ec-dark mb-3">Domaines d'expertise de l'ENSEM</h3>
                <div className="grid grid-cols-2 gap-2 text-sm text-ec-dark">
                  {ensemDomains.map((domain) => (
                    <div key={domain}>• {domain}</div>
                  ))}
                </div>
              </div>
            </div>
            <div className="aspect-video rounded-lg overflow-hidden shadow-lg">
              <PhotoPlaceholder number={4} />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
