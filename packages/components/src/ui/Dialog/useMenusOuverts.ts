import React from 'react';
import { Platform } from 'react-native';

/** Suit les menus ouverts dans la modale, pour qu'Échap et un clic au dehors les ferment d'abord. */
export const useMenusOuverts = (open: boolean) => {
  const menus = React.useRef(new Set<string>());
  const ouvertAuPointeur = React.useRef(false);

  // Le menu se ferme dès l'appui, avant le clic qui fermerait la modale : on retient son état d'alors.
  React.useEffect(() => {
    if (Platform.OS !== 'web' || !open) return undefined;
    const noter = () => {
      ouvertAuPointeur.current = menus.current.size > 0;
    };
    document.addEventListener('pointerdown', noter, true);
    return () => document.removeEventListener('pointerdown', noter, true);
  }, [open]);

  const signalerMenu = React.useCallback((id: string, ouvert: boolean) => {
    if (ouvert) menus.current.add(id);
    else menus.current.delete(id);
  }, []);

  return {
    signalerMenu,
    estMenuOuvert: () => menus.current.size > 0,
    etaitOuvertAuPointeur: () => ouvertAuPointeur.current,
  };
};
