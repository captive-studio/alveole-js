import React from 'react';
import { Platform } from 'react-native';
import type { QuickSearchProps, QuickSearchResult } from './QuickSearch.types';

// ⌘K / Ctrl+K ouvre la recherche depuis n'importe ou (web seulement).
const useRaccourci = (ouvrir: () => void) => {
  React.useEffect(() => {
    if (Platform.OS !== 'web') return undefined;
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        ouvrir();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [ouvrir]);
};

/** L'etat de la recherche : ouverture, selection, et ↑/↓/Entree/Echap dans le champ. */
export const useQuickSearch = <R extends QuickSearchResult>({
  results,
  onChangeText,
  onSelect,
}: QuickSearchProps<R>) => {
  const [open, setOpen] = React.useState(false);
  const [selection, setSelection] = React.useState(0);

  const ouvrir = React.useCallback(() => setOpen(true), []);
  useRaccourci(ouvrir);

  const changerOuverture = (next: boolean) => {
    setOpen(next);
    if (!next) {
      onChangeText('');
      setSelection(0);
    }
  };

  const choisir = (resultat: R | undefined) => {
    if (!resultat) return;
    changerOuverture(false);
    onSelect(resultat);
  };

  const saisir = (texte: string) => {
    onChangeText(texte);
    setSelection(0);
  };

  const onKeyPress = ({ nativeEvent: { key } }: { nativeEvent: { key: string } }) => {
    if (key === 'ArrowDown') setSelection(i => Math.min(i + 1, results.length - 1));
    else if (key === 'ArrowUp') setSelection(i => Math.max(i - 1, 0));
    else if (key === 'Enter') choisir(results[selection]);
    else if (key === 'Escape') changerOuverture(false);
  };

  return { open, ouvrir, changerOuverture, choisir, saisir, onKeyPress, selection };
};
