interface GlowProps {
  /** Couleur CSS du halo, par exemple "var(--ec-green)". */
  color: string;
  /** Classes de positionnement, par exemple "top-0 right-1/4". */
  className: string;
}

/**
 * Halo de couleur décoratif pour les sections à fond sombre.
 * À placer dans un conteneur `absolute inset-0` dont l'opacité règle l'intensité.
 */
export function Glow({ color, className }: GlowProps) {
  return (
    <div
      className={`absolute h-96 w-96 rounded-full ${className}`}
      style={{ background: `radial-gradient(circle, ${color} 0%, transparent 70%)` }}
    />
  );
}
