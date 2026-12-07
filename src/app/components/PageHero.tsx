import type { ReactNode } from "react";
import { Glow } from "./Glow";

interface PageHeroProps {
  title: string;
  /** Texte d'introduction affiché sous le titre. */
  children?: ReactNode;
}

/** Bandeau de haut de page aux couleurs de la charte : fond sombre, halos vert et jaune. */
export function PageHero({ title, children }: PageHeroProps) {
  return (
    <section className="relative overflow-hidden bg-ec-dark py-20 text-white">
      <div className="absolute inset-0 opacity-15" aria-hidden="true">
        <Glow color="var(--ec-green)" className="top-0 right-1/4" />
        <Glow color="var(--ec-yellow)" className="bottom-0 left-1/4" />
      </div>
      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <h1 className="mb-6 text-4xl font-bold uppercase lg:text-5xl">{title}</h1>
          {children && <p className="text-xl leading-relaxed text-gray-300">{children}</p>}
        </div>
      </div>
    </section>
  );
}
