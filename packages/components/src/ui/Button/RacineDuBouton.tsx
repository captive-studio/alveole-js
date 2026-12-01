import React from 'react';
import { Pressable, PressableInstance, PressableProps } from 'react-native';

export type RacineDuBoutonProps = PressableProps & { hauteur: number };
// Une interface, pas un alias : voir `ButtonElement`.
export interface RacineDuBoutonElement extends PressableInstance {}
export type RacineDuBoutonComposant = React.ForwardRefExoticComponent<
  RacineDuBoutonProps & React.RefAttributes<RacineDuBoutonElement>
>;

/** Web : le Pressable tel quel. Le survol et la bague de focus y font le retour visuel. */
export const RacineDuBouton: RacineDuBoutonComposant = React.forwardRef<RacineDuBoutonElement, RacineDuBoutonProps>(
  function RacineDuBouton({ hauteur: _hauteur, ...props }, ref) {
    return <Pressable ref={ref} {...props} />;
  },
);
