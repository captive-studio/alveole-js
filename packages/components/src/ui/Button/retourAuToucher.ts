import { Insets } from 'react-native';

/** Cible tactile minimale recommandée par iOS (44 pt) et Android (48 dp arrondis à 44). */
export const CIBLE_TACTILE = 44;
export const ECHELLE_PRESSEE = 0.97;

/** Élargit la zone de toucher jusqu'à la cible minimale, sans toucher au rendu ni à la mise en page. */
export const hitSlopPour = (hauteur: number): Insets | undefined => {
  const marge = Math.max(0, (CIBLE_TACTILE - hauteur) / 2);
  return marge ? { top: marge, bottom: marge } : undefined;
};

/** Même chose pour une cible carrée (icône seule) : elle est trop étroite autant que trop basse. */
export const hitSlopCarre = (cote: number): Insets | undefined => {
  const vertical = hitSlopPour(cote);
  return vertical && { ...vertical, left: vertical.top, right: vertical.top };
};
