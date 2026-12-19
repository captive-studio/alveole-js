import { focusRingProps } from '@alveole/theme';
import React from 'react';
import { Square, Accordion as TamaguiAccordion } from 'tamagui';
import { useAnimer } from '../../core/animation/animer';
import { Box } from '../../core/Box';
import { Typography } from '../../core/Typography';
import { Leading, LeadingSlot } from '../Leading';
import { LucideIcon } from '../LucideIcon';
import { useStyles } from './Accordion.styles';

export type AccordionItemProps = {
  value: string;
  label: string;
  labelChildren?: React.ReactNode;
  afterLabel?: React.ReactNode;
  variant?: 'default' | 'alt' | 'outline';
  leading?: Leading;
  children?: React.ReactNode;
  noPadding?: boolean;
};

export const AccordionItem = (props: AccordionItemProps) => {
  const { children, label, labelChildren, leading, variant, noPadding, afterLabel, ...itemProps } = props;

  const styles = useStyles();
  const animer = useAnimer();

  const headerStyle = (open: boolean) => ({
    ...(variant === 'alt'
      ? styles.accordionItemHeaderAlt
      : variant === 'outline'
        ? styles.accordionItemHeaderOutline
        : styles.accordionItemHeader),
    ...(open ? styles.accordionItemHeaderOpen : {}),
    ...(afterLabel ? { paddingBottom: 4 } : {}),
  });

  return (
    <TamaguiAccordion.Item {...itemProps}>
      <TamaguiAccordion.Trigger style={styles.accordionItemTrigger} {...focusRingProps()}>
        {({ open }: { open: boolean }) => (
          <Box backgroundColor={headerStyle(open).backgroundColor}>
            <Box style={headerStyle(open)}>
              <LeadingSlot contenu={leading} apparence={{ size: 'md' }} />
              <Typography style={styles.accordionItemLabel} mr={labelChildren ? undefined : 'auto'}>
                {label}
              </Typography>
              {labelChildren && (
                <Box mr={'auto'} mt={'auto'} mb={'auto'}>
                  {labelChildren}
                </Box>
              )}
              <Square
                {...animer('instant')}
                rotate={open ? '180deg' : '0deg'}
                style={{ marginTop: 'auto', marginBottom: 'auto' }}
              >
                <LucideIcon name="ChevronDown" size="sm" />
              </Square>
            </Box>

            {afterLabel && (
              <Box style={styles.accordionAfterLabel}>
                <Box mr={'auto'} mt={'auto'} mb={'auto'}>
                  {afterLabel}
                </Box>
              </Box>
            )}
          </Box>
        )}
      </TamaguiAccordion.Trigger>
      <TamaguiAccordion.HeightAnimator {...animer('fast')} style={{ overflow: 'hidden', position: 'relative' }}>
        <TamaguiAccordion.Content
          {...animer('fast')}
          // Le contenu arrive en fondu et descend un peu ; la hauteur reste celle du HeightAnimator.
          opacity={{ default: 1, enter: 0 }}
          y={{ default: 0, enter: -4 }}
          style={{ ...styles.accordionItemContent, padding: noPadding ? 0 : undefined }}
        >
          {children}
        </TamaguiAccordion.Content>
      </TamaguiAccordion.HeightAnimator>
    </TamaguiAccordion.Item>
  );
};
