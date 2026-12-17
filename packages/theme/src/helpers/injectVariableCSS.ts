import { Colors, CustomPalette, Spacings } from '../constants';
import { Elevations } from '../constants/Elevation';
import { FontWeightMap } from '../constants/Font';
import { RadiusList, RadiusValues } from '../constants/Radius';
import { CustomTypography } from '../constants/Typography';
import { Theme } from '../type';
import { generateFocusRingCSS } from './focusRingCSS';
import { generateLinkCSS } from './linkCSS';
import { generateMotionCSS } from './motionCSS';
import { sanitizeCSSKey } from './sanitizeCSSKey';
import { typographyVariableLines } from './typographyVariables';

/** Ce que la generation du CSS lit du theme : le theme par defaut n'a besoin de rien d'autre. */
type SourceDuCSS = {
  color: Pick<Theme['color'], '_constants' | '_rawLight'> & Partial<Pick<Theme['color'], '_rawDark'>>;
  /** Absents, les rayons d'Alveole s'appliquent. */
  _rawRadius?: RadiusValues;
};

const buildColorVarMap = (constants: Theme['color']['_constants']): Map<string, string> => {
  const map = new Map<string, string>();
  Object.entries(constants).forEach(([name, shades]) => {
    Object.entries(shades).forEach(([variant, value]) => {
      if (typeof value === 'string') {
        map.set(value, `--color-${name}-${variant}`);
      }
    });
  });
  return map;
};

const generateSemanticTokenLines = (category: string, tokens: object, colorVarMap: Map<string, string>): string[] => {
  const lines: string[] = [];
  Object.entries(tokens).forEach(([token, value]) => {
    if (typeof value !== 'string') return;
    const varRef = colorVarMap.get(value);
    lines.push(`  --${category}-${token}: ${varRef ? `var(${varRef})` : value};`);
  });
  return lines;
};

export const generateCSSVariables = (theme: SourceDuCSS): string => {
  const lines: string[] = [];
  const colorVarMap = buildColorVarMap(theme.color._constants);

  // Couleurs palette
  Object.entries(theme.color._constants).forEach(([key, colors]) => {
    Object.entries(colors).forEach(([variant, value]) => {
      lines.push(`  --color-${key}-${variant}: ${value};`);
    });
  });

  // Spacing
  Object.entries(Spacings).forEach(([key, value]) => {
    lines.push(`  --spacing-${sanitizeCSSKey(key)}: ${value}px;`);
  });

  // Radius
  Object.entries(theme._rawRadius ?? RadiusList).forEach(([key, value]) => {
    lines.push(`  --radius-${key}: ${value}px;`);
  });

  // Elevations
  Object.entries(Elevations).forEach(([key, value]) => {
    lines.push(`  --elevation-${key}: ${value.web};`);
  });

  // Font base variables + reverse map pour les tokens typographiques
  const fontReverseMap = new Map<string, string>();
  Object.entries(FontWeightMap).forEach(([key, { familyWithFallback, weight }]) => {
    fontReverseMap.set(`${familyWithFallback}__${weight}`, key);
    lines.push(`  --font-${key}-family: ${familyWithFallback};`);
    lines.push(`  --font-${key}-weight: ${weight};`);
  });

  // Semantic tokens typographiques (--typography-{...}-font-size, etc.)
  lines.push(...typographyVariableLines(CustomTypography, fontReverseMap));

  const semanticLines = (palette: object) =>
    Object.entries(palette).flatMap(([category, tokens]) =>
      typeof tokens === 'object' && tokens !== null ? generateSemanticTokenLines(category, tokens, colorVarMap) : [],
    );

  // Semantic tokens light (--{category}-{token}: var(--color-...))
  const lightLines = semanticLines(theme.color._rawLight);
  lines.push(...lightLines);

  const rootBlock = `:root {\n${lines.join('\n')}\n}`;
  if (!theme.color._rawDark) return rootBlock;

  // Mode de couleur : ThemeProvider pose data-color-mode sur <html>. Les variables héritant,
  // l'attribut posé sur un élément change aussi le mode de son seul sous-arbre.
  const lightBody = `${lightLines.join('\n')}\n  color-scheme: light;`;
  const darkBody = `${semanticLines(theme.color._rawDark).join('\n')}\n  color-scheme: dark;`;

  return [
    rootBlock,
    `[data-color-mode='light'] {\n${lightBody}\n}`,
    `[data-color-mode='dark'] {\n${darkBody}\n}`,
    `@media (prefers-color-scheme: dark) {\n  [data-color-mode='system'] {\n${darkBody}\n  }\n}`,
  ].join('\n');
};

export const injectVariableCSS = (theme: SourceDuCSS) => {
  if (typeof document === 'undefined') return;

  const styleId = 'theme-css-variables';
  const oldStyle = document.getElementById(styleId);
  if (oldStyle) oldStyle.remove();

  const styleTag = document.createElement('style');
  styleTag.id = styleId;
  styleTag.innerHTML = generateCSSVariables(theme);

  document.head.appendChild(styleTag);
};

export const generateFontFaceCSS = (): string => {
  const weightsByFamily = new Map<string, Set<string>>();
  Object.values(FontWeightMap).forEach(({ family, weight }) => {
    if (!weightsByFamily.has(family)) weightsByFamily.set(family, new Set());
    weightsByFamily.get(family)?.add(String(weight));
  });

  const families = Array.from(weightsByFamily.entries())
    .map(([family, weights]) => `family=${family.replace(/ /g, '+')}:wght@${Array.from(weights).sort().join(';')}`)
    .join('&');

  return `@import url('https://fonts.googleapis.com/css2?${families}&display=swap');`;
};

const DefaultTheme: SourceDuCSS = {
  color: {
    _constants: Colors,
    _rawLight: CustomPalette.light,
    _rawDark: CustomPalette.dark,
  },
};

/**
 * Le CSS que le paquet emet sur le web, en morceaux ordonnes. Les deux assembleurs
 * (le `<style>` de WebThemeStyles et le `dist/default.css` du script de build) passent
 * par ici : sans ce point unique, la liste serait tenue en phase a la main dans deux
 * fichiers dont l'un est un script que personne ne relit.
 */
export const generateThemeCSSParts = (theme: SourceDuCSS = DefaultTheme): string[] => [
  generateFontFaceCSS(),
  generateCSSVariables(theme),
  generateFocusRingCSS(),
  generateLinkCSS(),
  generateMotionCSS(),
];
