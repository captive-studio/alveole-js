import { MotionDuration } from '@alveole/theme';
import React from 'react';
import { Animated, Easing, GestureResponderEvent, Pressable } from 'react-native';
import { useMouvementReduit } from '../../core/animation/useMouvementReduit';
import type { RacineDuBoutonComposant, RacineDuBoutonElement, RacineDuBoutonProps } from './RacineDuBouton';
import { ECHELLE_PRESSEE, hitSlopPour } from './retourAuToucher';

const PressableAnime = Animated.createAnimatedComponent(Pressable);
// `MotionEasing.standard` du thème, traduit en Easing natif.
const COURBE = Easing.bezier(0.2, 0, 0, 1);

/**
 * Natif : la zone de toucher atteint 44 px et le bouton se tasse sous le doigt. Rien ne survole
 * ici : le style se calcule une fois, au repos, et l'échelle animée s'y ajoute.
 */
export const RacineDuBouton: RacineDuBoutonComposant = React.forwardRef<RacineDuBoutonElement, RacineDuBoutonProps>(
  function RacineDuBouton({ hauteur, style, onPressIn, onPressOut, hitSlop, ...props }, ref) {
    const reduit = useMouvementReduit();
    const [echelle] = React.useState(() => new Animated.Value(1));
    const vers = (toValue: number) =>
      Animated.timing(echelle, {
        toValue,
        duration: MotionDuration.instant,
        easing: COURBE,
        useNativeDriver: true,
      }).start();
    const repos = typeof style === 'function' ? style({ pressed: false }) : style;

    return (
      <PressableAnime
        ref={ref}
        hitSlop={hitSlop ?? hitSlopPour(hauteur)}
        {...props}
        onPressIn={(event: GestureResponderEvent) => {
          if (!reduit) vers(ECHELLE_PRESSEE);
          onPressIn?.(event);
        }}
        onPressOut={(event: GestureResponderEvent) => {
          vers(1);
          onPressOut?.(event);
        }}
        style={[repos, { transform: [{ scale: echelle }] }]}
      />
    );
  },
);
