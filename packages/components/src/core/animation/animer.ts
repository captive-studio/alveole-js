import { PresetAlveole } from './presets';
import { useMouvementReduit } from './useMouvementReduit';

/**
 * Le seul endroit qui sait comment Tamagui nomme sa prop d'animation : `transition` depuis
 * la v2 (`animation` en v1). Les composants étalent son résultat, `<X {...animer('fast')} />`.
 * En mouvement réduit, tout preset devient `none` : la prop reste posée pour que Tamagui garde
 * le même pilote d'un rendu à l'autre.
 */
export const animer = (cle: PresetAlveole, delai?: number, reduit = false) => {
  const preset = reduit ? 'none' : cle;
  return { transition: delai && !reduit ? { preset, delay: delai } : preset } as const;
};

/** `animer` qui suit la préférence de mouvement réduit du système. */
export const useAnimer = () => {
  const reduit = useMouvementReduit();
  return (cle: PresetAlveole, delai?: number) => animer(cle, delai, reduit);
};
