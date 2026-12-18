import { Platform } from 'react-native';
import { RadiusList, RadiusValues } from '../constants/Radius';
import type { Theme } from '../type';
import { deepMerge } from './deepMerge';

/** Les rayons du thème, ceux de l'application remplaçant ceux d'Alveole clé à clé. */
export const rayonsDuTheme = (surcharge?: Partial<RadiusValues>): Pick<Theme, 'radius' | '_rawRadius'> => {
  const valeurs = deepMerge<RadiusValues>(RadiusList, surcharge);

  return {
    // ecart : padding (+ bordure) d'un conteneur, pour que son coin soit concentrique à celui de l'enfant.
    radius: (key, ecart = 0) => {
      if (Platform.OS !== 'web') return valeurs[key] + ecart;
      return ecart ? (`calc(var(--radius-${key}) + ${ecart}px)` as const) : (`var(--radius-${key})` as const);
    },
    _rawRadius: valeurs,
  };
};
