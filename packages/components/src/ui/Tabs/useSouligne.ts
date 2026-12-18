import React from 'react';
import { LayoutChangeEvent } from 'react-native';
import { TamaguiElement } from 'tamagui';

export type PositionDuSouligne = { x: number; width: number };

/**
 * Suit la position de chaque onglet dans la liste pour faire glisser un seul souligne vers
 * l'onglet actif. Sur natif, `layout.x` part du bord de la liste, parent direct de l'onglet.
 * Le web mesure autrement (voir `useSouligne.web.ts`).
 */
export const useSouligne = (ongletActif: string) => {
  const [positions, setPositions] = React.useState<Record<string, PositionDuSouligne>>({});
  const refListe = React.useRef<TamaguiElement>(null);

  const surLayout = (valeur: string, { nativeEvent: { layout } }: LayoutChangeEvent) =>
    setPositions(avant => ({ ...avant, [valeur]: { x: layout.x, width: layout.width } }));

  return { refListe, positionActive: positions[ongletActif], surLayout };
};
