import { focusRingProps } from '@alveole/theme';
import React, { useRef, useState } from 'react';
import { PressableInstance } from 'react-native';
import { EtatDuPointeur } from '../pointeur';
import { useStyles } from './Button.styles';
import { ButtonProps, etatDuBouton } from './Button.types';
import { ButtonContent } from './ButtonContent';
import { styleDuPressable } from './buttonStyling';
import { HAUTEUR_PAR_TAILLE } from './buttonVariants';
import { RacineDuBouton } from './RacineDuBouton';

export * from './Button.types';

// Une interface, pas un alias : voir `TextInputElement`.
export interface ButtonElement extends PressableInstance {}

export const Button = React.forwardRef<ButtonElement, ButtonProps>(function Button(propsDeLAppelant, ref) {
  const verrou = useRef(false);
  const [enCours, setEnCours] = useState(false);
  // Un onPress qui rend une promesse (soumission de formulaire) verrouille le bouton jusqu'a sa
  // fin. Le ref ferme la porte des le premier clic, avant que le state n'ait rafraichi le rendu :
  // le second clic d'un double clic arrive sinon pendant que le bouton parait encore libre.
  const onPress: ButtonProps['onPress'] = event => {
    if (verrou.current) return;
    const resultat: unknown = propsDeLAppelant.onPress?.(event);
    if (!(resultat instanceof Promise)) return;
    verrou.current = true;
    setEnCours(true);
    const liberer = () => {
      verrou.current = false;
      setEnCours(false);
    };
    resultat.then(liberer, liberer);
  };
  const props = { ...propsDeLAppelant, onPress, isLoading: propsDeLAppelant.isLoading || enCours };
  const { type, disabled, isLoading, active = false, expanded = false, ...buttonProps } = props;
  const styles = useStyles();
  const etat = etatDuBouton(props);
  /** Ne repond plus : desactive par l'appelant, ou occupe a charger. */
  const inerte = !!disabled || !!isLoading;

  // Les props de style et de contenu voyagent dans `etat` et dans `ButtonContent` : les
  // retirer ici evite que le Pressable ne les repande sur la vue native.
  const {
    title,
    size,
    variant,
    leading,
    trailing,
    contentAlign,
    selected,
    ContainerProps,
    fullWidth,
    loadingDelay,
    ...pressableProps
  } = buttonProps;

  return (
    <RacineDuBouton
      ref={ref}
      hauteur={styles[HAUTEUR_PAR_TAILLE[etat.taille]].height}
      // `inerte` plutot que `disabled` seul, et il n'entre pas dans `etat` : le Pressable se
      // ferme aux clics et pose `aria-disabled`, mais l'apparence reste celle du repos. C'est
      // le choix de Primer, qui pose `aria-disabled` et retire son `onClick` sans griser le
      // bouton pendant qu'il charge.
      disabled={inerte}
      accessibilityRole="button"
      {...(type === 'submit' ? { 'aria-selected': true } : {})}
      {...pressableProps}
      accessibilityState={{ disabled: inerte, expanded }}
      // `accessibilityState` ne produit aucun attribut avec cette version de
      // react-native-web : l'etat deplie se pose donc directement. `undefined` plutot que
      // `false`, pour qu'un bouton qui ne commande aucun panneau n'annonce pas qu'il en a un.
      aria-expanded={expanded || undefined}
      aria-busy={isLoading || undefined}
      // La bague de focus vient du CSS du theme, pose sur `:focus-visible` : cet attribut est
      // la demande. Un state React branche sur `onFocus` la montrerait aussi au clic, faute
      // de modalite dans le `focused` de react-native-web.
      {...focusRingProps()}
      style={(state: EtatDuPointeur) => styleDuPressable(styles, etat, { hovered: !!state.hovered })}
    >
      {(state: EtatDuPointeur) => (
        <ButtonContent
          styles={styles}
          etat={etat}
          state={state}
          actif={!!state.pressed || active || expanded}
          props={props}
        />
      )}
    </RacineDuBouton>
  );
});
