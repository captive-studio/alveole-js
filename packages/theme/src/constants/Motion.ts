/** Durées de mouvement, en millisecondes. `none` sert au mouvement réduit. */
export const MotionDuration = {
  none: 0,
  instant: 100,
  fast: 150,
  base: 200,
  slow: 300,
} as const;

/** Courbes CSS : une apparition décélère en arrivant, une disparition accélère en partant. */
export const MotionEasing = {
  standard: 'cubic-bezier(0.2, 0, 0, 1)',
  enter: 'cubic-bezier(0, 0, 0, 1)',
  exit: 'cubic-bezier(0.3, 0, 1, 1)',
} as const;

export type MotionKey = keyof typeof MotionDuration;

/**
 * La transition CSS d'un composant stylé par `makeStyles`, prise sur les jetons. Ne vaut que sur
 * le web, où react-native-web la passe au CSS : sur natif, ces propriétés sont ignorées.
 */
export const motionTransition = (
  proprietes: readonly string[],
  cle: MotionKey = 'fast',
  courbe: keyof typeof MotionEasing = 'standard',
) => ({
  transitionProperty: proprietes.join(', '),
  transitionDuration: `var(--motion-${cle}, ${MotionDuration[cle]}ms)`,
  transitionTimingFunction: MotionEasing[courbe],
});
