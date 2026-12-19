import React from 'react';
import { Pressable } from 'react-native';
import type { RacineDuBoutonComposant, RacineDuBoutonElement, RacineDuBoutonProps } from './RacineDuBouton';
import { hitSlopPour } from './retourAuToucher';

/** Natif : la zone de toucher atteint 44 px. Le retour au toucher est le voile de `ButtonContent`. */
export const RacineDuBouton: RacineDuBoutonComposant = React.forwardRef<RacineDuBoutonElement, RacineDuBoutonProps>(
  function RacineDuBouton({ hauteur, hitSlop, ...props }, ref) {
    return <Pressable ref={ref} hitSlop={hitSlop ?? hitSlopPour(hauteur)} {...props} />;
  },
);
