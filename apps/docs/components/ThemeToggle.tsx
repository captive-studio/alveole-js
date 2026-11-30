import { ButtonIcon } from '@alveole/components';
import type { ColorMode } from '@alveole/theme';
import React from 'react';
import { Platform, useColorScheme } from 'react-native';

type ModeForce = Exclude<ColorMode, 'system'>;

const CLE = 'alveole-docs-color-mode';

// Repli quand le stockage est indisponible (navigation privée) : le choix vaut pour la session.
let modeEnMemoire: ModeForce | null = null;
const abonnes = new Set<() => void>();
const sAbonner = (abonne: () => void) => {
  abonnes.add(abonne);
  return () => {
    abonnes.delete(abonne);
  };
};

/** Mode forcé au clic, sinon `null` : la doc suit alors le système. */
const lireModeForce = (): ModeForce | null => {
  try {
    const mode = localStorage.getItem(CLE);
    return mode === 'light' || mode === 'dark' ? mode : modeEnMemoire;
  } catch {
    return modeEnMemoire;
  }
};

const ecrireModeForce = (mode: ModeForce) => {
  modeEnMemoire = mode;
  try {
    localStorage.setItem(CLE, mode);
  } catch {
    // Stockage indisponible : le repli en mémoire suffit.
  }
  abonnes.forEach(abonne => abonne());
};

type Bascule = { sombre: boolean; basculer: () => void };

const BasculeContext = React.createContext<Bascule | null>(null);

/**
 * Mode de couleur de la doc, à passer à `AlveoleProvider colorMode`. Suit le système tant
 * qu'on n'a pas cliqué sur la bascule ; le choix est retenu dans le navigateur. Web uniquement.
 */
export const useDocsColorMode = () => {
  // Le mode de l'appareil vient de React Native ; sans DOM (export statique), il vaut `light`.
  const systemeSombre = useColorScheme() === 'dark';
  // Sans DOM, `localStorage` n'existe pas : l'instantané serveur vaut `null`, et React relit le
  // stockage après l'hydratation sans désaccord avec le HTML généré.
  const force = React.useSyncExternalStore(sAbonner, lireModeForce, () => null);

  const sombre = force ? force === 'dark' : systemeSombre;
  const basculer = React.useCallback(() => ecrireModeForce(sombre ? 'light' : 'dark'), [sombre]);

  const bascule = React.useMemo(() => ({ sombre, basculer }), [sombre, basculer]);
  const colorMode: ColorMode = force ?? 'system';

  return { colorMode, bascule };
};

export const BasculeProvider = BasculeContext.Provider;

/** Bouton Soleil/Lune : l'icône montre le mode vers lequel on bascule. */
export const ThemeToggle = () => {
  const bascule = React.useContext(BasculeContext);
  if (Platform.OS !== 'web' || !bascule) return null;

  return (
    <ButtonIcon
      variant="tertiary"
      icon={bascule.sombre ? 'Sun' : 'Moon'}
      accessibilityLabel={bascule.sombre ? 'Passer en mode clair' : 'Passer en mode sombre'}
      onPress={bascule.basculer}
    />
  );
};
