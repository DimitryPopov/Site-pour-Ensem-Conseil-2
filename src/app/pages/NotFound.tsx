import { Link } from "react-router";
import { Home, ArrowLeft } from "lucide-react";
import { usePageTitle } from "../hooks/usePageTitle";

export default function NotFound() {
  usePageTitle("Page non trouvée");

  return (
    <div className="min-h-[60vh] flex items-center justify-center px-4">
      <div className="text-center max-w-2xl">
        <div className="text-8xl font-bold text-ec-green mb-4">404</div>
        <h1 className="text-3xl font-bold text-ec-dark mb-4">
          Page non trouvée
        </h1>
        <p className="text-muted-foreground mb-8">
          Désolé, la page que vous recherchez n'existe pas ou a été déplacée.
        </p>
        <div className="flex flex-wrap gap-4 justify-center">
          <Link
            to="/"
            className="inline-flex items-center px-6 py-3 bg-ec-yellow text-ec-dark font-semibold rounded-lg transition-all duration-300 hover:-translate-y-1 shadow-lg hover:shadow-xl"
          >
            <Home className="mr-2 h-5 w-5" />
            Retour à l'accueil
          </Link>
          <button
            type="button"
            onClick={() => window.history.back()}
            className="inline-flex items-center px-6 py-3 border-2 border-ec-dark/20 text-ec-dark font-semibold rounded-lg hover:bg-muted transition-colors"
          >
            <ArrowLeft className="mr-2 h-5 w-5" />
            Page précédente
          </button>
        </div>
      </div>
    </div>
  );
}
