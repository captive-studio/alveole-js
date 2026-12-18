import type {
  Colors,
  CustomTypography,
  Fonts,
  Grilles,
  Palette,
  PaletteSource,
  Spacing,
  SpacingKey,
  Variant,
} from '../constants';
import type { ControlSize, ControlSizeKey } from '../constants/Control';
import type { PillSize, PillSizeKey } from '../constants/Pill';
import { Radius, RadiusKey, RadiusValues } from '../constants/Radius';
import { alpha } from '../helpers/alphaColor';
import { elevationStyle } from '../helpers/elevationStyle';
import type { Typography } from './Typography';

export interface Theme {
  // Spacing
  /** Retourne une CSS variable sur web, un nombre sur native. Ne pas utiliser dans des expressions arithmétiques. */
  spacing: (key: SpacingKey) => string | number;
  /** Retourne toujours la valeur numérique en pixels, indépendamment de la plateforme. À utiliser pour l'arithmétique. */
  spacingValue: (key: SpacingKey) => Spacing;
  /** Padding externe responsive : 100 sur mobile, 150 sur desktop */
  externalPadding: () => string | number;

  // Breakpoints
  variant: Variant;
  isVariant: (variant: Variant) => boolean;

  // Shadows
  shadows: typeof elevationStyle;

  // Radius
  /** `ecart` : padding (+ bordure) du conteneur ; renvoie le rayon concentrique à un enfant `key`. */
  radius: (key: RadiusKey, ecart?: number) => Radius;
  /** Rayons en pixels, surcharge comprise, utilisés par injectVariableCSS */
  _rawRadius: RadiusValues;

  // Dimensions des controles, selon la densite d'ecran
  control: (key: ControlSizeKey) => ControlSize;

  // Dimensions des puces (Tag, Badge, Counter) : densite unique, cf. Pill.ts
  pill: (key: PillSizeKey) => PillSize;

  // Grilles
  grilles: typeof Grilles;

  // Typographies
  text: Typography & typeof CustomTypography;

  // Fonts
  font: typeof Fonts;

  // Colors
  color: {
    /** @deprecated Utiliser la palette */
    _constants: typeof Colors;
    /** Palette light avec valeurs hex brutes, utilisée par injectVariableCSS */
    _rawLight: PaletteSource['light'];
    /** Palette dark avec valeurs hex brutes, utilisée par injectVariableCSS pour le mode sombre */
    _rawDark: PaletteSource['dark'];
  } & Palette & {
      alpha: typeof alpha;
    };
}
