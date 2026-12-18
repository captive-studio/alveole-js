import React from 'react';
import { LayoutChangeEvent } from 'react-native';
import { TamaguiElement } from 'tamagui';
import type { PositionDuSouligne } from './useSouligne';

/**
 * Sur le web, Tamagui enveloppe l'onglet dans des `span` en `display: contents` : son `layout.x`
 * part du bord de la page, et le rectangle qu'il joint a l'evenement date du chargement. Le
 * soustraire a la position courante de la liste faussait le calcul des que la page avait defile
 * entre les deux (constate sur les captures de la CI). On mesure donc l'onglet actif lui-meme,
 * `offsetLeft` partant de la liste, a chaque changement d'onglet et a chaque layout d'onglet.
 */
export const useSouligne = (ongletActif: string) => {
  const [position, setPosition] = React.useState<PositionDuSouligne>();
  const refListe = React.useRef<TamaguiElement>(null);

  const mesurer = React.useCallback(() => {
    const liste = refListe.current;
    const onglet = liste instanceof HTMLElement ? liste.querySelector('[role="tab"][data-state="active"]') : null;
    if (!(onglet instanceof HTMLElement)) return;
    const { offsetLeft: x, offsetWidth: width } = onglet;
    setPosition(avant => (avant?.x === x && avant.width === width ? avant : { x, width }));
  }, []);

  React.useLayoutEffect(mesurer, [ongletActif, mesurer]);

  const surLayout = (_valeur: string, _event: LayoutChangeEvent) => mesurer();

  return { refListe, positionActive: position, surLayout };
};
