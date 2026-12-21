import React from 'react';
import type { GroupBase, Props as ReactSelectProps } from 'react-select';
import { ContexteModale } from '../Dialog/ContexteModale';
import type { SelectOption } from './Select.types';

type ChampProps = ReactSelectProps<SelectOption, boolean, GroupBase<SelectOption>>;

// Au-dessus du contenu de la page (barre latérale à 1 000), sous les modales.
export const AU_DESSUS_DE_LA_PAGE = 10_000;
// Au-dessus de la modale, que Tamagui pose à 100 000.
export const AU_DESSUS_DE_LA_MODALE = 200_000;

/**
 * Le menu est rendu dans `body` : un parent qui coupe ce qui déborde (carte, corps de modale qui
 * défile) le tronquerait sinon. react-select le recale sur le champ quand la page défile.
 * Dans une modale, le menu passe au-dessus d'elle et s'y signale pour Échap.
 */
export const useMenuEnPortail = (champ: ChampProps): ChampProps => {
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

  if (typeof document === 'undefined') return champ;

  const portail: ChampProps = {
    ...champ,
    menuPortalTarget: document.body,
    menuPosition: 'fixed',
    menuPlacement: 'auto',
    menuShouldScrollIntoView: false,
    styles: {
      ...champ.styles,
      menuPortal: base => ({ ...base, zIndex: AU_DESSUS_DE_LA_PAGE }),
    },
  };
  if (!modale) return portail;

  return {
    ...portail,
    styles: {
      ...portail.styles,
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
