import React from 'react';
import { Pressable, PressableProps, StyleProp, ViewStyle } from 'react-native';
import { Typography } from '../../core/Typography';
import { KeybindingHint } from '../KeybindingHint';
import { LucideIcon } from '../LucideIcon';
import { useStyles } from './QuickSearch.styles';

/** Le champ ferme : il a l'air d'un TextInput, mais n'ouvre que le panneau. */
type PressableInstance = React.ComponentRef<typeof Pressable>;
// Nomme le type de la ref, que la declaration publiee ne peut pas deduire seule.
export interface QuickSearchTriggerElement extends PressableInstance {}

type QuickSearchTriggerProps = Omit<PressableProps, 'style'> & {
  label: string;
  clavier: boolean;
  style?: StyleProp<ViewStyle>;
};

/**
 * Le Popover le pose en `asChild` : il lui faut la ref et les props qu'il ajoute (pression,
 * mesure), faute de quoi le panneau s'ouvre sans position, donc invisible.
 */
export const QuickSearchTrigger = React.forwardRef<QuickSearchTriggerElement, QuickSearchTriggerProps>(
  function QuickSearchTrigger({ label, clavier, style, ...pressableProps }, ref) {
    const styles = useStyles();

    return (
      <Pressable
        ref={ref}
        {...pressableProps}
        style={[styles.trigger, !clavier && styles.triggerMobile, style]}
        accessibilityRole="search"
        accessibilityLabel={label}
      >
        <LucideIcon name="Search" size={clavier ? 'sm' : 'md'} />
        <Typography style={{ ...styles.placeholder, ...(clavier ? {} : styles.placeholderMobile) }}>{label}</Typography>
        {clavier && <KeybindingHint keys="Mod+k" />}
      </Pressable>
    );
  },
);
