import { Link } from "react-router";
import { Mail, Phone, MapPin, Linkedin, Facebook, Instagram } from "lucide-react";

export function Footer() {
  return (
    <footer className="text-white" style={{ backgroundColor: '#34495D' }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* About */}
          <div>
            <div className="mb-4">
              <div className="flex items-center space-x-2 mb-3">
                <div className="w-12 h-12 bg-white rounded-lg flex items-center justify-center shadow-md">
                  <span className="font-bold text-xl" style={{ color: '#34495D' }}>EC</span>
                </div>
              </div>
              <span className="text-2xl font-bold uppercase tracking-tight">
                ENSEM<span style={{ color: '#F1C40F' }}>CONSEIL</span>
              </span>
            </div>
            <p className="text-sm text-gray-300 leading-relaxed">
              La Junior-Initiative de l'ENSEM accompagne les entreprises dans leurs projets avec l'expertise de nos étudiants ingénieurs.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-semibold mb-4">Liens rapides</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link to="/" className="text-gray-300 transition-all duration-300 hover:-translate-y-0.5 inline-block" style={{ '&:hover': { color: '#F1C40F' } }}>
                  Accueil
                </Link>
              </li>
              <li>
                <Link to="/services" className="text-gray-300 transition-all duration-300 hover:-translate-y-0.5 inline-block" style={{ '&:hover': { color: '#F1C40F' } }}>
                  Services
                </Link>
              </li>
              <li>
                <Link to="/projects" className="text-gray-300 transition-all duration-300 hover:-translate-y-0.5 inline-block" style={{ '&:hover': { color: '#F1C40F' } }}>
                  Projets
                </Link>
              </li>
              <li>
                <Link to="/about" className="text-gray-300 transition-all duration-300 hover:-translate-y-0.5 inline-block" style={{ '&:hover': { color: '#F1C40F' } }}>
                  À propos
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-white font-semibold mb-4">Contact</h3>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start space-x-3">
                <Mail className="h-5 w-5 mt-0.5 flex-shrink-0" style={{ color: '#F1C40F' }} />
                <span className="text-gray-300">contact@ensemconseil.fr</span>
              </li>
              <li className="flex items-start space-x-3">
                <Phone className="h-5 w-5 mt-0.5 flex-shrink-0" style={{ color: '#F1C40F' }} />
                <span className="text-gray-300">+33 3 83 59 55 55</span>
              </li>
              <li className="flex items-start space-x-3">
                <MapPin className="h-5 w-5 mt-0.5 flex-shrink-0" style={{ color: '#F1C40F' }} />
                <span className="text-gray-300">2 Avenue de la Forêt de Haye, 54500 Vandœuvre-lès-Nancy</span>
              </li>
            </ul>
          </div>

          {/* Social */}
          <div>
            <h3 className="text-white font-semibold mb-4">Suivez-nous</h3>
            <div className="flex space-x-4">
              <a href="https://fr.linkedin.com/company/ensem-conseil-je" target="_blank" rel="noopener noreferrer" className="text-gray-300 hover:text-white transition-all duration-300 hover:-translate-y-1">
                <Linkedin className="h-6 w-6" />
              </a>
              <a href="https://www.instagram.com/ensemconseil/" target="_blank" rel="noopener noreferrer" className="text-gray-300 hover:text-white transition-all duration-300 hover:-translate-y-1">
                <Instagram className="h-6 w-6" />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-8 pt-8 text-sm text-center" style={{ borderTop: '1px solid rgba(255, 255, 255, 0.1)' }}>
          <p className="text-gray-300">Copyright © ENSEM Conseil {new Date().getFullYear()} - Tous droits réservés</p>
        </div>
      </div>
    </footer>
  );
}
