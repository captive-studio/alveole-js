import React from 'react';
import { Platform } from 'react-native';

/**
 * Empêche Échap d'atteindre le Sheet de Tamagui tant que `estRetenu` répond vrai. Ignorer
 * `onOpenChange` ne suffit pas : le Sheet glisse hors de l'écran sans attendre la prop `open`.
 * L'écoute est sur `body`, juste sous le `document` qu'écoute le Sheet, pour que le contenu
 * (un menu ouvert, par exemple) reçoive encore la touche.
 */
export const useEchapRetenu = (open: boolean | undefined, estRetenu: () => boolean) => {
  const dernier = React.useRef(estRetenu);
  React.useEffect(() => {
    dernier.current = estRetenu;
  });

  React.useEffect(() => {
    if (Platform.OS !== 'web' || !open) return undefined;
    const retenir = (evenement: KeyboardEvent) => {
      if (evenement.key === 'Escape' && dernier.current()) evenement.stopPropagation();
    };
    document.body.addEventListener('keydown', retenir);
    return () => document.body.removeEventListener('keydown', retenir);
  }, [open]);
};
