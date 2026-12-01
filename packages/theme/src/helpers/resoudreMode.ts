import { Platform } from 'react-native';

export type ColorMode = 'light' | 'dark' | 'system';

/** Le mode réellement affiché. Le natif n'a pas de mode sombre : ses styles lisent `light`. */
export const resoudreMode = (colorMode: ColorMode, systeme: string | null | undefined): 'light' | 'dark' => {
  if (Platform.OS !== 'web') return 'light';
  if (colorMode === 'system') return systeme === 'dark' ? 'dark' : 'light';
  return colorMode;
};
