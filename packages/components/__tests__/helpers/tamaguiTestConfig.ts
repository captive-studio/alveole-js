import { defaultConfig } from '@tamagui/config/v5';
import { createTamagui } from 'tamagui';
import { animationsAlveole } from '../../src/core/animation/animationsAlveole';

// Config v5 figée, seule à survivre en Tamagui v3. Elle n'embarque plus de driver
// d'animation : on déclare celui d'Alveole, comme les applications (`fast`, `slow`…).
// Ses réglages stricts (`onlyAllowShorthands`, valeurs de style
// restreintes) sont écartés au profit de ceux de la v3, pour des rendus identiques.
export const tamaguiTestConfig = createTamagui({
  ...defaultConfig,
  animations: animationsAlveole,
  settings: {
    mediaQueryDefaultActive: defaultConfig.settings.mediaQueryDefaultActive,
    defaultFont: 'body',
    fastSchemeChange: true,
    shouldAddPrefersColorThemes: true,
  },
});
