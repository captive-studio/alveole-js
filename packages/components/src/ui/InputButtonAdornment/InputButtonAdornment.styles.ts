import { makeStyles } from '@alveole/theme';

export const useStyles = makeStyles(({ color }) => ({
  textInput: {},
  controlStart: {
    borderRightWidth: 1,
    borderColor: color.light.border['default-grey'],
  },
  controlEnd: {
    borderColor: color.light.border['default-grey'],
    borderLeftWidth: 1,
  },
}));
