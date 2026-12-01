import * as SystemUI from 'expo-system-ui';
import React, { createContext, useContext, type PropsWithChildren } from 'react';
import { Platform, useColorScheme } from 'react-native';
import { resoudreMode, type ColorMode } from './helpers/resoudreMode';
import { CustomBuilder, useThemeBuilder } from './helpers/useThemeBuilder';
import { ThemeProviderLoader } from './ThemeProviderLoader';
import type { Theme } from './type';
import { WebThemeStyles } from './WebThemeStyles';

const ThemeContext = createContext<Theme | null>(null);
const ColorModeContext = createContext<'light' | 'dark'>('light');
const MIN_LOADING_DELAY = 0;

export type ThemeProviderProps = PropsWithChildren<
  CustomBuilder & {
    loader?: boolean;
    onReady?: () => void;
    staticCSS?: boolean;
    /**
     * Mode de couleur, web uniquement. `light` par défaut ; `system` suit le réglage de
     * l'appareil ; `dark` et `light` le forcent.
     */
    colorMode?: ColorMode;
  }
>;

export type { ColorMode };

export const ThemeProvider = (props: ThemeProviderProps) => {
  const { loader = true, onReady, staticCSS = false, colorMode = 'light', ...builder } = props;
  const theme = useThemeBuilder(builder);
  const modeEffectif = resoudreMode(colorMode, useColorScheme());

  const [showLoader, setShowLoader] = React.useState(true);

  React.useEffect(() => {
    const timeout = setTimeout(() => setShowLoader(false), MIN_LOADING_DELAY);
    return () => clearTimeout(timeout);
  }, []);

  React.useEffect(() => {
    void SystemUI.setBackgroundColorAsync('white');
  }, []);

  React.useEffect(() => {
    // Le CSS du thème redéfinit les jetons selon cet attribut (voir generateCSSVariables).
    if (Platform.OS === 'web') document.documentElement.dataset.colorMode = colorMode;
  }, [colorMode]);

  React.useEffect(() => {
    if (onReady && theme.isReady) onReady();
  }, [onReady, theme.isReady]);

  if ((!theme.isReady || showLoader) && loader !== false) {
    return (
      <>
        {!staticCSS && <WebThemeStyles theme={theme} />}
        <ThemeProviderLoader />
      </>
    );
  }

  return (
    <ThemeContext.Provider value={theme}>
      <ColorModeContext.Provider value={modeEffectif}>
        {!staticCSS && <WebThemeStyles theme={theme} />}
        {props.children}
      </ColorModeContext.Provider>
    </ThemeContext.Provider>
  );
};

export const useTheme = (): Theme => {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error('useTheme must be used inside ThemeProvider');
  return ctx;
};

/**
 * Le mode de couleur effectivement affiché, `system` résolu. Pour ce qui ne passe pas par les
 * variables CSS des jetons, comme une couleur calculée. Toujours `light` en natif.
 */
export const useColorMode = (): 'light' | 'dark' => useContext(ColorModeContext);
