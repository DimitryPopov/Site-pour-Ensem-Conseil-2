/**
 * Couleurs d'accent de la charte ENSEM Conseil, sous forme de classes Tailwind.
 *
 * Les valeurs des couleurs sont définies une seule fois dans src/styles/theme.css
 * (--ec-red, --ec-blue, --ec-green, --ec-yellow). Les classes sont écrites ici en
 * toutes lettres, car Tailwind ne génère que les classes qu'il lit dans le code.
 */
export interface Accent {
  /** Couleur du texte et des icônes. */
  text: string;
  /** Fond plein. */
  background: string;
  /** Fond très clair (10 % d'opacité), pour les pastilles d'icônes. */
  softBackground: string;
  /** Liseré en haut d'une carte (à combiner avec border-t-4). */
  topBorder: string;
}

export const accents = {
  red: {
    text: "text-ec-red",
    background: "bg-ec-red",
    softBackground: "bg-ec-red/10",
    topBorder: "border-t-ec-red",
  },
  blue: {
    text: "text-ec-blue",
    background: "bg-ec-blue",
    softBackground: "bg-ec-blue/10",
    topBorder: "border-t-ec-blue",
  },
  green: {
    text: "text-ec-green",
    background: "bg-ec-green",
    softBackground: "bg-ec-green/10",
    topBorder: "border-t-ec-green",
  },
  yellow: {
    text: "text-ec-yellow",
    background: "bg-ec-yellow",
    softBackground: "bg-ec-yellow/10",
    topBorder: "border-t-ec-yellow",
  },
} satisfies Record<string, Accent>;

/** Ordre des accents dans une série (cartes, chiffres clés) : le même que sur la page d'accueil. */
const accentSeries: Accent[] = [accents.red, accents.blue, accents.green, accents.yellow];

/** Renvoie l'accent d'un élément selon sa position dans une liste. Après le jaune, la série recommence. */
export function accentForIndex(index: number): Accent {
  return accentSeries[index % accentSeries.length];
}
