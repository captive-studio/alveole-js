import { Platform } from 'react-native';
import { Box } from '../../core/Box';
import { Typography } from '../../core/Typography';
import { useStyles } from './KeybindingHint.styles';

// API reprise de Primer : `keys` joint les touches par « + », et `Mod` vaut ⌘ sur Mac, Ctrl ailleurs.
const MAC = Platform.OS === 'ios' || (typeof navigator !== 'undefined' && /Mac|iPhone|iPad/.test(navigator.platform));

const SYMBOLES: Record<string, string> = {
  mod: MAC ? '⌘' : 'Ctrl',
  meta: '⌘',
  control: 'Ctrl',
  alt: MAC ? '⌥' : 'Alt',
  shift: '⇧',
  escape: 'Échap',
  enter: '↵',
  arrowup: '↑',
  arrowdown: '↓',
};

export const keyLabel = (key: string): string => SYMBOLES[key.toLowerCase()] ?? key.toUpperCase();

/** Un raccourci se lit d'un bloc, comme chez Primer : « ⌘K » sur Mac, « Ctrl+K » ailleurs. */
export const chordLabel = (keys: string): string =>
  keys
    .split('+')
    .map(keyLabel)
    .join(MAC ? '' : '+');

export type KeybindingHintProps = {
  keys: string;
  variant?: 'normal' | 'onEmphasis';
};

export const KeybindingHint = ({ keys, variant = 'normal' }: KeybindingHintProps) => {
  const styles = useStyles();
  const emphase = variant === 'onEmphasis';
  const libelle = chordLabel(keys);

  return (
    <Box style={{ ...styles.key, ...(emphase ? styles.keyOnEmphasis : {}) }} accessibilityLabel={libelle}>
      <Typography style={{ ...styles.label, ...(emphase ? styles.labelOnEmphasis : {}) }}>{libelle}</Typography>
    </Box>
  );
};
