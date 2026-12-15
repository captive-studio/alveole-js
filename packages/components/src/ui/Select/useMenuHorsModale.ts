import React from 'react';
import type { GroupBase, Props as ReactSelectProps } from 'react-select';
import { ContexteModale } from '../Dialog/ContexteModale';
import type { SelectOption } from './Select.types';

type ChampProps = ReactSelectProps<SelectOption, boolean, GroupBase<SelectOption>>;

// Au-dessus de la modale, que Tamagui pose à 100 000.
const AU_DESSUS_DE_LA_MODALE = 200_000;

/**
 * Dans une modale, le corps qui défile couperait le menu : il est alors rendu dans `body`. Hors
 * modale, le champ est rendu tel quel.
 */
export const useMenuHorsModale = (champ: ChampProps): ChampProps => {
  const modale = React.useContext(ContexteModale);
  const id = React.useId();
  const fermeture = React.useRef<ReturnType<typeof setTimeout>>(undefined);
  const signalerMenu = modale?.signalerMenu;

  // Un champ démonté menu ouvert retiendrait sinon la modale pour toujours.
  React.useEffect(
    () => () => {
      clearTimeout(fermeture.current);
      signalerMenu?.(id, false);
    },
    [id, signalerMenu],
  );

  if (!modale || typeof document === 'undefined') return champ;

  return {
    ...champ,
    menuPortalTarget: document.body,
    menuPosition: 'fixed',
    menuPlacement: 'auto',
    menuShouldScrollIntoView: false,
    styles: {
      ...champ.styles,
      // La modale éteint les clics du reste de la page, dont `body`.
      menuPortal: base => ({ ...base, zIndex: AU_DESSUS_DE_LA_MODALE, pointerEvents: 'auto' }),
    },
    // react-select marque tout Échap comme traité, même menu fermé : la modale l'ignorerait.
    onKeyDown: evenement => {
      if (evenement.key !== 'Escape' || modale.estMenuOuvert()) return;
      evenement.preventDefault();
      evenement.stopPropagation();
      modale.fermer();
    },
    onMenuOpen: () => {
      clearTimeout(fermeture.current);
      modale.signalerMenu(id, true);
    },
    // Après l'événement en cours : l'Échap qui ferme le menu ne doit pas atteindre la modale.
    onMenuClose: () => {
      clearTimeout(fermeture.current);
      fermeture.current = setTimeout(() => modale.signalerMenu(id, false));
    },
  };
};
