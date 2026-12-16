import { makeStyles, Spacings } from '@alveole/theme';

export const useStyles = makeStyles(({ spacing, text, color }) => ({
  container: {},
  sheetContainer: {
    marginBottom: spacing('3W'),
  },
  sheetBackground: {
    backgroundColor: color.light.background['default-grey'],
  },
  content: {
    backgroundColor: color.light.background['default-grey'],
    marginTop: spacing('2W'),
  },
  contentFull: {
    flex: 1,
    minHeight: 0,
  },
  header: {
    paddingLeft: spacing('2W'),
    paddingRight: spacing('2W'),
    display: 'flex',
    flexDirection: 'row',
  },
  handle: {
    width: '100%',
    margin: 0,
    height: Spacings['2W'],
    flexShrink: 0,
    backgroundColor: 'transparent',
  },
  overlay: {
    backgroundColor: color.alpha(color.background.inverse, 0.5),
  },
  // La hauteur de la croix, pour que l'en-tête ne bouge pas quand elle disparaît.
  headerSansCroix: {
    minHeight: spacing('5W'),
  },
  title: {
    ...text['Corps de texte'].LG.Medium,
    color: color.light.text['title-grey'],
    marginTop: 'auto',
    marginBottom: 'auto',
  },
  subtitle: {
    ...text['Corps de texte'].XS.Regular,
    color: color.light.text['mention-grey'],
    marginBottom: spacing('1W'),
  },
  footer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-end',
    flexShrink: 0,
    gap: spacing('3V'),
    padding: spacing('2W'),
  },
}));
