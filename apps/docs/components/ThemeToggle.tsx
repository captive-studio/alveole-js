import { ButtonIcon } from '@alveole/components';
import { CustomPalette } from '@alveole/theme';
import React from 'react';
import { Platform } from 'react-native';

type Mode = 'light' | 'dark';

const CLE = 'alveole-docs-color-mode';
const STYLE_ID = 'alveole-docs-dark';

// Les composants lisent les tokens light en `var(--categorie-token)` : redéfinir ces variables suffit.
export const cssSombre = () => {
  const lignes = Object.entries(CustomPalette.dark).flatMap(([categorie, jetons]) =>
    Object.entries(jetons).map(([jeton, valeur]) => `--${categorie}-${jeton}: ${valeur};`),
  );
  return `:root { ${lignes.join(' ')} color-scheme: dark; } body { background-color: ${CustomPalette.dark.background['default-grey']} !important; }`;
};

/** Mode forcé au clic, sinon `null` : la doc suit alors le système. */
const lireModeForce = (): Mode | null => {
  try {
    const mode = localStorage.getItem(CLE);
    return mode === 'light' || mode === 'dark' ? mode : null;
  } catch {
    return null;
  }
};

const appliquer = (sombre: boolean) => {
  document.getElementById(STYLE_ID)?.remove();
  if (!sombre) return;
  const style = document.createElement('style');
  style.id = STYLE_ID;
  style.textContent = cssSombre();
  document.head.appendChild(style);
};

/** Bascule clair/sombre de la doc. Suit le système tant qu'on n'a pas cliqué. Web uniquement. */
export const ThemeToggle = () => {
  const [force, setForce] = React.useState<Mode | null>(() => (Platform.OS === 'web' ? lireModeForce() : null));
  const [systemeSombre, setSystemeSombre] = React.useState(
    () => Platform.OS === 'web' && window.matchMedia('(prefers-color-scheme: dark)').matches,
  );

  React.useEffect(() => {
    if (Platform.OS !== 'web') return;
    const requete = window.matchMedia('(prefers-color-scheme: dark)');
    const maj = () => setSystemeSombre(requete.matches);
    requete.addEventListener('change', maj);
    return () => requete.removeEventListener('change', maj);
  }, []);

  const sombre = force ? force === 'dark' : systemeSombre;

  React.useEffect(() => {
    if (Platform.OS === 'web') appliquer(sombre);
  }, [sombre]);

  if (Platform.OS !== 'web') return null;

  const basculer = () => {
    const nouveau: Mode = sombre ? 'light' : 'dark';
    setForce(nouveau);
    try {
      localStorage.setItem(CLE, nouveau);
    } catch {
      // Stockage indisponible (navigation privée) : le choix vaut pour la session.
    }
  };

  return (
    <ButtonIcon
      variant="tertiary"
      icon={sombre ? 'Sun' : 'Moon'}
      accessibilityLabel={sombre ? 'Passer en mode clair' : 'Passer en mode sombre'}
      onPress={basculer}
    />
  );
};
