import { Users, Target, Award, TrendingUp, Heart, Shield } from "lucide-react";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";

export default function About() {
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

  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-blue-600 to-blue-800 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <h1 className="text-4xl lg:text-5xl font-bold mb-6">
              À propos d'ENSEM Conseil
            </h1>
            <p className="text-xl text-blue-100">
              La Junior-Entreprise de l'École Nationale Supérieure d'Électricité 
              et de Mécanique, au service de vos projets depuis 2008.
            </p>
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="aspect-video rounded-lg overflow-hidden shadow-lg">
              <ImageWithFallback
                src="https://ensem.univ-lorraine.fr/wp-content/uploads/2025/01/urbanloop-copie.webp"
                alt="Team collaboration"
                className="w-full h-full object-cover"
              />
            </div>
            <div>
              <div className="flex items-center space-x-3 mb-4">
                <Target className="h-8 w-8 text-blue-600" />
                <h2 className="text-3xl font-bold text-gray-900">Notre mission</h2>
              </div>
              <p className="text-gray-600 mb-4">
                ENSEM Conseil est la Junior-Entreprise de l'ENSEM, une grande école d'ingénieurs 
                située à Nancy. Notre mission est double :
              </p>
              <ul className="space-y-3 text-gray-600">
                <li className="flex items-start space-x-2">
                  <div className="w-1.5 h-1.5 bg-blue-600 rounded-full mt-2 flex-shrink-0" />
                  <span>
                    <strong className="text-gray-900">Pour nos clients :</strong> Offrir des 
                    services de conseil et d'expertise technique de qualité à des tarifs 
                    compétitifs, en mettant à profit les compétences pointues de nos étudiants 
                    ingénieurs.
                  </span>
                </li>
                <li className="flex items-start space-x-2">
                  <div className="w-1.5 h-1.5 bg-blue-600 rounded-full mt-2 flex-shrink-0" />
                  <span>
                    <strong className="text-gray-900">Pour nos étudiants :</strong> Permettre 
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
      <section className="bg-blue-50 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-4xl font-bold text-blue-600 mb-2">{stat.value}</div>
                <div className="text-gray-600">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Nos valeurs</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Les principes qui guident notre action au quotidien
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <div
                key={index}
                className="bg-white p-6 rounded-xl shadow-sm hover:shadow-md transition-shadow border border-gray-100 text-center"
              >
                <div className="w-14 h-14 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <value.icon className="h-7 w-7 text-blue-600" />
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  {value.title}
                </h3>
                <p className="text-gray-600 text-sm">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CNJE Section */}
      <section className="bg-gradient-to-r from-blue-600 to-blue-800 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="text-white">
              <div className="flex items-center space-x-3 mb-4">
                <Award className="h-8 w-8" />
                <h2 className="text-3xl font-bold">Membre de la CNJE</h2>
              </div>
              <p className="text-blue-100 mb-4">
                ENSEM Conseil est membre de la Confédération Nationale des Junior-Entreprises 
                (CNJE), qui regroupe plus de 200 Junior-Entreprises en France.
              </p>
              <p className="text-blue-100">
                Cette affiliation nous permet de bénéficier d'une assurance professionnelle, 
                d'un cadre juridique sécurisé, et d'un réseau national de Junior-Entrepreneurs.
              </p>
            </div>
            <div className="bg-white/10 backdrop-blur-sm p-8 rounded-xl">
              <h3 className="text-xl font-semibold text-white mb-4">
                Ce que cela garantit pour vous
              </h3>
              <ul className="space-y-3 text-blue-100">
                <li className="flex items-start space-x-2">
                  <div className="w-1.5 h-1.5 bg-white rounded-full mt-2 flex-shrink-0" />
                  <span>Une assurance responsabilité civile professionnelle</span>
                </li>
                <li className="flex items-start space-x-2">
                  <div className="w-1.5 h-1.5 bg-white rounded-full mt-2 flex-shrink-0" />
                  <span>Un cadre juridique et contractuel sécurisé</span>
                </li>
                <li className="flex items-start space-x-2">
                  <div className="w-1.5 h-1.5 bg-white rounded-full mt-2 flex-shrink-0" />
                  <span>Des standards de qualité reconnus</span>
                </li>
                <li className="flex items-start space-x-2">
                  <div className="w-1.5 h-1.5 bg-white rounded-full mt-2 flex-shrink-0" />
                  <span>Un réseau national de compétences</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Notre organisation</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Une équipe structurée pour vous accompagner efficacement
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {team.map((member, index) => (
              <div
                key={index}
                className="bg-white p-6 rounded-xl shadow-sm hover:shadow-md transition-shadow border border-gray-100"
              >
                <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-4">
                  <Users className="h-6 w-6 text-blue-600" />
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-1">
                  {member.name}
                </h3>
                <div className="text-sm text-blue-600 font-medium mb-2">{member.role}</div>
                <p className="text-gray-600 text-sm">{member.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* L'ENSEM Section */}
      <section className="bg-gray-50 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-6">L'ENSEM</h2>
              <p className="text-gray-600 mb-4">
                L'École Nationale Supérieure d'Électricité et de Mécanique (ENSEM) est 
                une grande école d'ingénieurs située à Nancy, en Lorraine. Fondée en 1900, 
                elle forme des ingénieurs de haut niveau dans les domaines de l'électricité, 
                de la mécanique, de l'énergétique et de l'informatique.
              </p>
              <p className="text-gray-600 mb-4">
                L'école est reconnue pour la qualité de sa formation et l'excellence de 
                ses diplômés, qui occupent des postes à responsabilité dans de nombreuses 
                entreprises nationales et internationales.
              </p>
              <div className="bg-blue-50 p-6 rounded-lg">
                <h3 className="font-semibold text-gray-900 mb-3">Domaines d'expertise de l'ENSEM</h3>
                <div className="grid grid-cols-2 gap-2 text-sm text-gray-700">
                  <div>• Électrotechnique</div>
                  <div>• Mécanique</div>
                  <div>• Énergétique</div>
                  <div>• Automatique</div>
                  <div>• Informatique</div>
                  <div>• Télécommunications</div>
                </div>
              </div>
            </div>
            <div className="aspect-video rounded-lg overflow-hidden shadow-lg">
              <ImageWithFallback
                src="https://www.google.com/maps/place/Bibliothèque+universitaire+Ingénieurs+Brabois,+Nancy/@48.651747,6.148547,3a,75y,90t/data=!3m8!1e2!3m6!1sCIHM0ogKEICAgICRntWbHA!2e10!3e12!6shttps:%2F%2Flh3.googleusercontent.com%2Fgps-cs-s%2FAPNQkAGLaQBCxmknRFJdJUFmM0lHOGERnRIHGlBqXjn91n9cgbFx00GVW5FQzD1PueqbpC6-prgY_NepcfwmBJsIn1iuYFVils46U68jvZvB6pImj6CyvT796C-1nMouD1x4yF4fjtC4%3Dw190-h86-k-no!7i3264!8i1470!4m10!1m2!2m1!1s2+Avenue+de+la+For+t+de+Haye,+54500+Vand+uvre-l+s-Nancy!3m6!1s0x4794a20debaf9bab:0xdb2fa33c0b7e2e74!8m2!3d48.651747!4d6.148547!10e5!16s%2Fg%2F12ls3v7vc?entry=ttu&g_ep=EgoyMDI2MDQyOC4wIKXMDSoASAFQAw%3D%3D#"
                alt="Professional presentation"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
