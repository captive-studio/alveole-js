import { ActionMenu, Button } from '@alveole/components';
import { CustomPalette } from '@alveole/theme';
import React from 'react';
import { Platform } from 'react-native';

type Mode = 'light' | 'dark' | 'system';

const MODES: { mode: Mode; titre: string; icone: 'Sun' | 'Moon' | 'Monitor' }[] = [
  { mode: 'light', titre: 'Clair', icone: 'Sun' },
  { mode: 'dark', titre: 'Sombre', icone: 'Moon' },
  { mode: 'system', titre: 'Comme le navigateur', icone: 'Monitor' },
];

const CLE = 'alveole-docs-color-mode';
const STYLE_ID = 'alveole-docs-dark';

export const estSombre = (mode: Mode, navigateurSombre: boolean) =>
  mode === 'dark' || (mode === 'system' && navigateurSombre);

// Les composants lisent les tokens light en `var(--categorie-token)` : redéfinir ces variables suffit.
export const cssSombre = () => {
  const lignes = Object.entries(CustomPalette.dark).flatMap(([categorie, jetons]) =>
    Object.entries(jetons).map(([jeton, valeur]) => `--${categorie}-${jeton}: ${valeur};`),
  );
  return `:root { ${lignes.join(' ')} color-scheme: dark; } body { background-color: ${CustomPalette.dark.background['default-grey']} !important; }`;
};

const lireMode = (): Mode => {
  try {
    const mode = localStorage.getItem(CLE);
    return mode === 'light' || mode === 'dark' ? mode : 'system';
  } catch {
    return 'system';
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

/** Choix du mode de couleur de la doc, retenu dans le navigateur. Web uniquement. */
export const ThemeMenu = () => {
  const [mode, setMode] = React.useState<Mode>(() => (Platform.OS === 'web' ? lireMode() : 'light'));
  const [open, setOpen] = React.useState(false);

  React.useEffect(() => {
    if (Platform.OS !== 'web') return;
    const requete = window.matchMedia('(prefers-color-scheme: dark)');
    const maj = () => appliquer(estSombre(mode, requete.matches));
    maj();
    requete.addEventListener('change', maj);
    return () => requete.removeEventListener('change', maj);
  }, [mode]);

  if (Platform.OS !== 'web') return null;

  const choisir = (nouveau: Mode) => {
    setMode(nouveau);
    setOpen(false);
    try {
      localStorage.setItem(CLE, nouveau);
    } catch {
      // Stockage indisponible (navigation privée) : le choix vaut pour la session.
    }
  };

  const courant = MODES.find(m => m.mode === mode) ?? MODES[2];

  return (
    <ActionMenu
      open={open}
      setOpen={setOpen}
      renderTrigger={() => <Button variant="tertiary" title="Apparence" leading={courant.icone} />}
    >
      {MODES.map(m => (
        <ActionMenu.Item
          key={m.mode}
          title={m.titre}
          leading={m.icone}
          selected={m.mode === mode}
          onPress={() => choisir(m.mode)}
        />
      ))}
    </ActionMenu>
  );
};
