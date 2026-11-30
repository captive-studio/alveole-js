import { ButtonIcon } from '@alveole/components';
import type { ColorMode } from '@alveole/theme';
import React from 'react';
import { Platform } from 'react-native';

type ModeForce = Exclude<ColorMode, 'system'>;

const CLE = 'alveole-docs-color-mode';

/** Mode forcé au clic, sinon `null` : la doc suit alors le système. */
const lireModeForce = (): ModeForce | null => {
  try {
    const mode = localStorage.getItem(CLE);
    return mode === 'light' || mode === 'dark' ? mode : null;
  } catch {
    return null;
  }
};

type Bascule = { sombre: boolean; basculer: () => void };

const BasculeContext = React.createContext<Bascule | null>(null);

/**
 * Mode de couleur de la doc, à passer à `AlveoleProvider colorMode`. Suit le système tant
 * qu'on n'a pas cliqué sur la bascule ; le choix est retenu dans le navigateur. Web uniquement.
 */
export const useDocsColorMode = () => {
  const web = Platform.OS === 'web';
  const [force, setForce] = React.useState<ModeForce | null>(() => (web ? lireModeForce() : null));
  const [systemeSombre, setSystemeSombre] = React.useState(
    () => web && window.matchMedia('(prefers-color-scheme: dark)').matches,
  );

  React.useEffect(() => {
    if (!web) return;
    const requete = window.matchMedia('(prefers-color-scheme: dark)');
    const maj = () => setSystemeSombre(requete.matches);
    requete.addEventListener('change', maj);
    return () => requete.removeEventListener('change', maj);
  }, [web]);

  const sombre = force ? force === 'dark' : systemeSombre;
  const basculer = React.useCallback(() => {
    const nouveau: ModeForce = sombre ? 'light' : 'dark';
    setForce(nouveau);
    try {
      localStorage.setItem(CLE, nouveau);
    } catch {
      // Stockage indisponible (navigation privée) : le choix vaut pour la session.
    }
  }, [sombre]);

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
