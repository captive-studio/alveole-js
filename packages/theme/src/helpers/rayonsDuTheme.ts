import { Platform } from 'react-native';
import { RadiusList, RadiusValues } from '../constants/Radius';
import type { Theme } from '../type';
import { deepMerge } from './deepMerge';

/** Les rayons du thème, ceux de l'application remplaçant ceux d'Alveole clé à clé. */
export const rayonsDuTheme = (surcharge?: Partial<RadiusValues>): Pick<Theme, 'radius' | '_rawRadius'> => {
  const valeurs = deepMerge<RadiusValues>(RadiusList, surcharge);

  return {
    radius: key => (Platform.OS === 'web' ? (`var(--radius-${key})` as const) : valeurs[key]),
    _rawRadius: valeurs,
  };
};
