import { makeStyles } from '@alveole/theme';

export const useStyles = makeStyles(({ color, text, radius, spacing }) => ({
  list: {
    display: 'flex',
    flexDirection: 'column',
    width: '100%',
    gap: spacing('1V'),
  },
  entete: {
    paddingTop: spacing('1V'),
    paddingBottom: spacing('1V'),
  },
  enteteTitle: {
    ...text['Corps de texte'].SM.Medium,
    color: color.light.text['label-grey'],
  },
  items: {
    borderRadius: radius('md'),
  },
  itemsWithWhiteBackground: {
    backgroundColor: color.light.background['default-grey'],
  },
  withBorder: {
    borderWidth: 1,
    borderColor: color.light.border['default-grey'],
    borderLeftWidth: 1,
    borderRightWidth: 1,
  },
  noBorder: {
    borderWidth: 0,
    borderLeftWidth: 0,
    borderRightWidth: 0,
  },
  loader: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: spacing('4W'),
  },
}));
