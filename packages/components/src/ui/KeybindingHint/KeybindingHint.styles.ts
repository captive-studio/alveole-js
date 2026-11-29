import { makeStyles } from '@alveole/theme';

export const useStyles = makeStyles(({ color, spacing, radius, text, pill }) => ({
  key: {
    minWidth: pill('sm').height,
    paddingHorizontal: spacing('1V'),
    borderWidth: 1,
    borderRadius: radius('sm'),
    alignItems: 'center',
    borderColor: color.light.border['default-grey'],
  },
  keyOnEmphasis: { borderColor: color.light.border['contrast-grey'] },
  label: { ...text['Corps de texte'].XS.Regular, color: color.light.text['mention-grey'] },
  labelOnEmphasis: { color: color.light.text['inverted-grey'] },
}));
