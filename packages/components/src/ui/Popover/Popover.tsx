import { useTheme } from '@alveole/theme';
import React from 'react';
import { ScrollView, Popover as TamaguiPopover, PopoverProps as TamaguiPopoverProps, YStack } from 'tamagui';
import { useAnimer } from '../../core/animation/animer';
import { margesDePopover } from './Popover.marges';
import { useStyles } from './Popover.styles';

export type PopoverStyles = { maxW?: number; maxH?: number };
export type PopoverProps = PopoverStyles &
  React.PropsWithChildren<{
    placement: TamaguiPopoverProps['placement'];
    renderTrigger: (context: { open: boolean }) => React.ReactNode;
    scrollable?: boolean;
    open?: boolean;
    setOpen?: (open: boolean) => void;
  }>;

// Le menu sort de son ancre : décalé de 4 px vers elle, il s'en détache en grandissant.
const apparitionDepuisLAncre = (placement: PopoverProps['placement']) => {
  const versLAncre = placement?.startsWith('top') ? 4 : placement?.startsWith('bottom') ? -4 : 0;
  return {
    opacity: '1 enter:0 exit:0',
    scale: '1 enter:0.96 exit:0.96',
    y: `0 enter:${versLAncre} exit:${versLAncre}`,
  } as const;
};

export const Popover = (props: PopoverProps) => {
  const {
    children,
    placement,
    renderTrigger,
    scrollable = true,
    open: controlledOpen,
    setOpen: controlledSetOpen,
    ...popoverStyles
  } = props;

  const [internalOpen, setInternalOpen] = React.useState(false);
  const isControlled = controlledOpen !== undefined;
  const open = isControlled ? controlledOpen : internalOpen;
  const setOpen = React.useCallback(
    (nextOpen: boolean) => {
      controlledSetOpen?.(nextOpen);
      if (!isControlled) {
        setInternalOpen(nextOpen);
      }
    },
    [controlledSetOpen, isControlled],
  );

  const styles = useStyles();
  const { spacing, spacingValue } = useTheme();

  const animer = useAnimer();
  const apparition = apparitionDepuisLAncre(placement);

  const spacings = { p: 0, ...margesDePopover(placement, spacing('1V')) };

  const maxH = popoverStyles.maxH ?? 500;
  const maxW = popoverStyles.maxW ?? '100%';

  return (
    <TamaguiPopover placement={placement} disableFocus open={open} onOpenChange={setOpen}>
      <TamaguiPopover.Trigger asChild>{renderTrigger({ open })}</TamaguiPopover.Trigger>

      <TamaguiPopover.Content
        trapFocus={false}
        disableFocusScope
        {...spacings}
        {...animer(open ? 'enter' : 'exit')}
        {...apparition}
        // {...styles.tamaguiPopoverContent}
        style={[{ maxHeight: scrollable ? maxH : undefined, maxWidth: scrollable ? maxW : undefined }, styles.content]}
      >
        {scrollable ? (
          <YStack style={{ overflow: 'hidden' }}>
            <ScrollView style={{ maxHeight: maxH - spacingValue('1V'), flexGrow: 0, flexShrink: 0 }}>
              {children}
            </ScrollView>
          </YStack>
        ) : (
          children
        )}
      </TamaguiPopover.Content>
    </TamaguiPopover>
  );
};
