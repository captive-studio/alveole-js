import { Pressable } from 'react-native';
import { Typography } from '../../core/Typography';
import { KeybindingHint } from '../KeybindingHint';
import { LucideIcon } from '../LucideIcon';
import { useStyles } from './QuickSearch.styles';

/** Le champ ferme : il a l'air d'un TextInput, mais n'ouvre que le panneau. */
export const QuickSearchTrigger = ({
  label,
  clavier,
  onPress,
}: {
  label: string;
  clavier: boolean;
  onPress?: () => void;
}) => {
  const styles = useStyles();

  return (
    <Pressable
      style={[styles.trigger, !clavier && styles.triggerMobile]}
      onPress={onPress}
      accessibilityRole="search"
      accessibilityLabel={label}
    >
      <LucideIcon name="Search" size={clavier ? 'sm' : 'md'} />
      <Typography style={{ ...styles.placeholder, ...(clavier ? {} : styles.placeholderMobile) }}>{label}</Typography>
      {clavier && <KeybindingHint keys="Mod+k" />}
    </Pressable>
  );
};
