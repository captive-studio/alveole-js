import { makeStyles, motionTransition } from '@alveole/theme';

export const useStyles = makeStyles(() => ({
  container: {},
  link: {
    color: 'inherit',
  },
  pressable: {
    cursor: 'pointer',
    color: 'inherit',
    ...motionTransition(['color', 'background-color', 'border-color', 'opacity']),
  },
  // Dans une `Grid.Column`, le lien remplit la cellule, pour que la carte qu'il porte aussi.
  fill: {
    flexGrow: 1,
  },
}));
