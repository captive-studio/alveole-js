import { MotionDuration, MotionEasing } from '@alveole/theme';

const minute = (duration: number, easing: string = MotionEasing.standard) =>
  ({ type: 'timing', duration, easing }) as const;

/** Les presets de mouvement d'Alveole, communs aux pilotes web et natif. */
export const presetsAlveole = {
  none: minute(MotionDuration.none),
  instant: minute(MotionDuration.instant),
  fast: minute(MotionDuration.fast),
  base: minute(MotionDuration.base),
  slow: minute(MotionDuration.slow),
  enter: minute(MotionDuration.slow, MotionEasing.enter),
  exit: minute(MotionDuration.base, MotionEasing.exit),
} as const;

export type PresetAlveole = keyof typeof presetsAlveole;
