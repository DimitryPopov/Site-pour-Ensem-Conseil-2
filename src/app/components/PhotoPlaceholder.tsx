interface PhotoPlaceholderProps {
  /** Numéro affiché : il sert à désigner cet emplacement auprès de l'équipe marketing. */
  number: number;
}

/**
 * Emplacement réservé à une photo que l'équipe marketing doit encore fournir.
 * Il remplit tout son conteneur : c'est le parent qui fixe la taille et les proportions.
 *
 * Quand la photo est disponible, remplacer <PhotoPlaceholder number={n} /> par :
 *   <img src={photo} alt="Description de la photo" className="h-full w-full object-cover" />
 */
export function PhotoPlaceholder({ number }: PhotoPlaceholderProps) {
  return (
    <div
      role="img"
      aria-label={`Emplacement de la photo ${number}`}
      className="flex h-full w-full items-center justify-center rounded-lg border-2 border-dashed border-ec-dark/30 bg-muted"
    >
      <span className="text-2xl font-semibold uppercase tracking-widest text-ec-dark">
        Photo {number}
      </span>
    </div>
  );
}
