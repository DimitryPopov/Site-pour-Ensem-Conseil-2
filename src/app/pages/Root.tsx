import { Outlet, ScrollRestoration } from "react-router";
import { Header } from "../components/Header";
import { Footer } from "../components/Footer";

export default function Root() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer />
      {/* Remonte en haut de page à chaque changement de page, et restaure la position au retour arrière. */}
      <ScrollRestoration />
    </div>
  );
}
