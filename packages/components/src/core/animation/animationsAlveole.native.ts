import { createAnimations } from '@tamagui/animations-react-native';
import { presetsAlveole } from './presets';

// Les transitions CSS n'existent pas sur natif : même presets, pilote Animated.
export const animationsAlveole = createAnimations(presetsAlveole);
