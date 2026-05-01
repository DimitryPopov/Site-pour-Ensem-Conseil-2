import { Link } from "react-router";
import { ArrowRight, Users, Zap, Award, TrendingUp } from "lucide-react";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";

export default function Home() {
  const services = [
    {
      icon: TrendingUp,
      title: "Conseil en stratégie",
      description: "Développez votre stratégie d'entreprise avec l'expertise de nos étudiants ingénieurs.",
    },
    {
      icon: Zap,
      title: "Innovation technologique",
      description: "Bénéficiez des dernières avancées technologiques pour moderniser votre activité.",
    },
    {
      icon: Users,
      title: "Accompagnement projet",
      description: "Un suivi personnalisé de A à Z pour garantir la réussite de vos projets.",
    },
  ];

  const stats = [
    { value: "150+", label: "Projets réalisés" },
    { value: "80+", label: "Clients satisfaits" },
    { value: "30+", label: "Étudiants consultants" },
    { value: "95%", label: "Taux de satisfaction" },
  ];

  return (
    <div>
      {/* Hero Section */}
      <section className="relative text-white overflow-hidden" style={{ backgroundColor: '#34495D' }}>
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-1/4 left-0 w-96 h-96 rounded-full" style={{ background: 'radial-gradient(circle, #C03A2B 0%, transparent 70%)' }}></div>
          <div className="absolute bottom-1/4 right-0 w-96 h-96 rounded-full" style={{ background: 'radial-gradient(circle, #2980B9 0%, transparent 70%)' }}></div>
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 lg:py-32 relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <p className="text-lg mb-4 tracking-wide uppercase" style={{ color: '#F1C40F' }}>La Junior des Energies et du Numérique</p>
              <h1 className="text-4xl lg:text-6xl font-bold mb-6 uppercase tracking-tight">
                ENSEM<span style={{ color: '#F1C40F' }}>CONSEIL</span>
              </h1>
              <p className="text-xl text-gray-300 mb-8 leading-relaxed">
                La Junior-Initiative de l'École Nationale Supérieure d'Électricité et de Mécanique.
                Nous mettons l'expertise de nos étudiants ingénieurs au service de vos projets.
              </p>
              <div className="flex flex-wrap gap-4">
                <Link
                  to="/contact"
                  className="inline-flex items-center px-6 py-3 font-semibold rounded-lg transition-all duration-300 hover:-translate-y-1 shadow-lg hover:shadow-xl"
                  style={{ backgroundColor: '#F1C40F', color: '#34495D' }}
                >
                  Démarrer un projet
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
                <Link
                  to="/services"
                  className="inline-flex items-center px-6 py-3 border-2 border-white text-white font-semibold rounded-lg transition-all duration-300 hover:-translate-y-1 hover:bg-white/10"
                >
                  Nos services
                </Link>
              </div>
            </div>
            <div className="relative">
              <div className="aspect-video rounded-lg overflow-hidden shadow-2xl">
                <ImageWithFallback
                  src="https://images.unsplash.com/photo-1758518729908-d4220a678d81?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxidXNpbmVzcyUyMGNvbnN1bHRpbmclMjB0ZWFtJTIwbWVldGluZ3xlbnwxfHx8fDE3NzIzNjM1ODV8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                  alt="Business consulting team"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="bg-white py-16 shadow-inner">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => {
              const colors = ['#C03A2B', '#2980B9', '#27AE60', '#F1C40F'];
              return (
                <div key={index} className="text-center group">
                  <div className="text-4xl font-bold mb-2 transition-transform duration-300 group-hover:scale-110" style={{ color: colors[index] }}>{stat.value}</div>
                  <div style={{ color: '#34495D' }}>{stat.label}</div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <p className="text-lg font-semibold mb-2 uppercase tracking-wide" style={{ color: '#C03A2B' }}>Nos domaines d'expertise</p>
            <h2 className="text-4xl font-bold mb-4" style={{ color: '#34495D' }}>
              Des solutions sur mesure
            </h2>
            <p className="text-xl max-w-3xl mx-auto" style={{ color: '#34495D' }}>
              Des solutions adaptées à vos besoins, portées par l'excellence académique de l'ENSEM
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {services.map((service, index) => {
              const colors = ['#C03A2B', '#2980B9', '#27AE60'];
              const bgColors = ['rgba(192, 58, 43, 0.1)', 'rgba(41, 128, 185, 0.1)', 'rgba(39, 174, 96, 0.1)'];
              return (
                <div
                  key={index}
                  className="bg-white p-8 rounded-lg shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-2 border-t-4"
                  style={{ borderTopColor: colors[index] }}
                >
                  <div className="w-14 h-14 rounded-lg flex items-center justify-center mb-4 transition-transform duration-300 hover:scale-110" style={{ backgroundColor: bgColors[index] }}>
                    <service.icon className="h-7 w-7" style={{ color: colors[index] }} />
                  </div>
                  <h3 className="text-xl font-semibold mb-3" style={{ color: '#34495D' }}>
                    {service.title}
                  </h3>
                  <p style={{ color: '#7f8c8d' }}>{service.description}</p>
                </div>
              );
            })}
          </div>

          <div className="text-center mt-12">
            <Link
              to="/services"
              className="inline-flex items-center font-semibold transition-all duration-300 hover:-translate-y-1"
              style={{ color: '#2980B9' }}
            >
              Découvrir tous nos services
              <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="aspect-video rounded-lg overflow-hidden shadow-xl">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1653539465770-2d7120d830bb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlbmdpbmVlcmluZyUyMHN0dWRlbnRzJTIwd29ya2luZyUyMGxhcHRvcHxlbnwxfHx8fDE3NzI0MTAxNzV8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                alt="Engineering students working"
                className="w-full h-full object-cover"
              />
            </div>
            <div>
              <p className="text-lg font-semibold mb-2 uppercase tracking-wide" style={{ color: '#F1C40F' }}>À propos de nous</p>
              <h2 className="text-3xl font-bold mb-6" style={{ color: '#34495D' }}>
                Pourquoi choisir ENSEM Conseil ?
              </h2>
              <div className="space-y-6">
                <div className="flex items-start space-x-4">
                  <div className="w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 transition-transform duration-300 hover:scale-110" style={{ backgroundColor: '#C03A2B' }}>
                    <Award className="h-5 w-5 text-white" />
                  </div>
                  <div>
                    <h3 className="font-semibold mb-2" style={{ color: '#34495D' }}>Expertise de qualité</h3>
                    <p style={{ color: '#7f8c8d' }}>
                      Nos consultants sont des étudiants ingénieurs formés aux dernières technologies et méthodologies.
                    </p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <div className="w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 transition-transform duration-300 hover:scale-110" style={{ backgroundColor: '#2980B9' }}>
                    <Zap className="h-5 w-5 text-white" />
                  </div>
                  <div>
                    <h3 className="font-semibold mb-2" style={{ color: '#34495D' }}>Innovation et agilité</h3>
                    <p style={{ color: '#7f8c8d' }}>
                      Une approche jeune et dynamique pour apporter des solutions innovantes à vos défis.
                    </p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <div className="w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 transition-transform duration-300 hover:scale-110" style={{ backgroundColor: '#27AE60' }}>
                    <Users className="h-5 w-5 text-white" />
                  </div>
                  <div>
                    <h3 className="font-semibold mb-2" style={{ color: '#34495D' }}>Tarifs compétitifs</h3>
                    <p style={{ color: '#7f8c8d' }}>
                      Bénéficiez d'une expertise de qualité à des prix adaptés aux PME et startups.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 relative overflow-hidden" style={{ backgroundColor: '#34495D' }}>
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 left-1/4 w-64 h-64 rounded-full" style={{ background: 'radial-gradient(circle, #F1C40F 0%, transparent 70%)' }}></div>
          <div className="absolute bottom-0 right-1/4 w-64 h-64 rounded-full" style={{ background: 'radial-gradient(circle, #27AE60 0%, transparent 70%)' }}></div>
        </div>
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <h2 className="text-4xl font-bold text-white mb-4">
            Prêt à concrétiser votre projet ?
          </h2>
          <p className="text-xl text-gray-300 mb-8 leading-relaxed">
            Contactez-nous dès aujourd'hui pour discuter de vos besoins et obtenir un devis gratuit.
          </p>
          <Link
            to="/contact"
            className="inline-flex items-center px-8 py-4 font-semibold rounded-lg text-lg transition-all duration-300 hover:-translate-y-1 shadow-lg hover:shadow-xl"
            style={{ backgroundColor: '#F1C40F', color: '#34495D' }}
          >
            Demander un devis gratuit
            <ArrowRight className="ml-2 h-6 w-6" />
          </Link>
        </div>
      </section>
    </div>
  );
}
