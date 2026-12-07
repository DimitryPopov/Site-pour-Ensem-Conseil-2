import type { ReactNode } from "react";
import { PageHero } from "./PageHero";

/** Mise en page commune aux pages légales : bandeau, puis colonne de texte étroite. */
export function LegalPage({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div>
      <PageHero title={title} />
      <div className="mx-auto max-w-3xl space-y-10 px-4 py-16 sm:px-6 lg:px-8">{children}</div>
    </div>
  );
}

/** Une rubrique d'une page légale : un titre et son texte. */
export function LegalSection({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section>
      <h2 className="mb-3 text-2xl font-bold text-ec-dark">{title}</h2>
      <div className="space-y-3 leading-relaxed text-ec-dark">{children}</div>
    </section>
  );
}

/** Information manquante, surlignée pour ne pas être oubliée avant la mise en ligne. */
export function ToComplete({ children }: { children: ReactNode }) {
  return (
    <mark className="rounded bg-ec-yellow/40 px-1 text-ec-dark">[À compléter : {children}]</mark>
  );
}

/** Bandeau rappelant que la page est un gabarit. À supprimer une fois la page complétée et validée. */
export function DraftNotice() {
  return (
    <div role="note" className="rounded-lg border border-ec-yellow bg-ec-yellow/10 p-4 text-sm text-ec-dark">
      Page à compléter avant la mise en ligne : les passages surlignés doivent être renseignés
      et l'ensemble validé par le bureau d'ENSEM Conseil, puis ce bandeau supprimé.
    </div>
  );
}
