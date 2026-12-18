import React from 'react';
import { LayoutChangeEvent } from 'react-native';
import { TamaguiElement } from 'tamagui';

type Position = { x: number; width: number };

/**
 * Suit la position de chaque onglet dans la liste pour faire glisser un seul souligne vers
 * l'onglet actif. `mesurer` lit la position de l'onglet depuis son evenement de layout et la
 * liste : elle differe sur le web (voir `useSouligne.web.ts`).
 */
export const creerUseSouligne =
  (mesurer: (event: LayoutChangeEvent, liste: TamaguiElement | null) => number) => (ongletActif: string) => {
    const [positions, setPositions] = React.useState<Record<string, Position>>({});
    const refListe = React.useRef<TamaguiElement>(null);

    const surLayout = (valeur: string, event: LayoutChangeEvent) => {
      const position = { x: mesurer(event, refListe.current), width: event.nativeEvent.layout.width };
      setPositions(avant => ({ ...avant, [valeur]: position }));
    };

    return { refListe, positionActive: positions[ongletActif], surLayout };
  };
