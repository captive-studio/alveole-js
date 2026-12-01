import { makeStyles, StyleValue, useTheme } from '@alveole/theme';
import { Platform } from 'react-native';
import { sansEstompage } from '../../core/styleTamagui/sansEstompage';

type Theme = ReturnType<typeof useTheme>;

// `satisfies` plutot qu'une annotation de retour : il redonne a chaque table le typage
// contextuel que `makeStyles` fournissait quand tout tenait dans un seul litteral. Une
// annotation, elle, effacerait les cles.
type Table = Record<string, StyleValue>;

const coque = ({ spacing }: Theme) =>
  ({
    checkboxContainer: {
      display: 'flex',
      flexDirection: 'column',
    },
    container: {
      display: 'flex',
      flexDirection: 'row',
      gap: spacing('1W'),
    },
  }) satisfies Table;

const caseACocher = ({ color, spacingValue, radius }: Theme) =>
  ({
    checkbox: {
      flexShrink: 0,
      height: spacingValue('3W'),
      width: spacingValue('3W'),
      backgroundColor: 'transparent',
      borderColor: color.light.border['action-high-primary'],
      borderRadius: radius('md'),
    },
    checkboxSm: {
      height: spacingValue('2W'),
      width: spacingValue('2W'),
      borderRadius: radius('sm'),
    },
    checkboxDisabled: {
      borderColor: color.light.border['disabled-grey'],
      backgroundColor: 'transparent',
      ...sansEstompage,
    },
    checkboxError: {
      borderColor: color.light.border['plain-error'],
    },
    checkboxSuccess: {
      borderColor: color.light.border['plain-success'],
    },
    indicator: {
      height: spacingValue('3W'),
      width: spacingValue('3W'),
      backgroundColor: color.light.background['action-high-primary'],
      borderRadius: radius('md'),
    },
    indicatorDisabled: {
      backgroundColor: color.light.background['disabled-grey'],
    },
  }) satisfies Table;

const libelle = ({ text, color }: Theme) =>
  ({
    label: {
      ...(Platform.OS === 'web' && { width: '100%' as const }),
      ...text['Corps de texte'].MD.Regular,
      cursor: 'pointer',
      color: color.light.text['label-grey'],
    },
    labelSm: {
      ...text['Corps de texte'].SM.Regular,
    },
    labelDisabled: {
      cursor: 'not-allowed',
      color: color.light.text['disabled-grey'],
    },
    labelError: {
      color: color.light.text['default-error'],
    },
    labelSuccess: {
      color: color.light.text['default-success'],
    },
  }) satisfies Table;

export const useStyles = makeStyles(theme => ({ ...coque(theme), ...caseACocher(theme), ...libelle(theme) }));
