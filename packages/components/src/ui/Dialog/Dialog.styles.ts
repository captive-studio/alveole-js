import { makeStyles } from '@alveole/theme';

export const largeurs = { sm: 480, md: 560, lg: 760 } as const;

export const useStyles = makeStyles(({ color, spacing, radius, text, shadows }) => ({
  overlay: {
    backgroundColor: color.alpha(color.background.inverse, 0.5),
  },
  fenetre: {
    maxWidth: '90%',
    maxHeight: '90%',
    padding: 0,
    overflow: 'hidden',
    borderRadius: radius('lg'),
    // Tamagui pose sinon la sienne, qui reste claire en thème sombre.
    borderWidth: 1,
    borderColor: color.light.border['default-grey'],
    backgroundColor: color.light.background['default-grey'],
    ...shadows('lifted'),
  },
  entete: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    flexShrink: 0,
    gap: spacing('2W'),
    paddingTop: spacing('3W'),
    paddingBottom: spacing('2W'),
    paddingHorizontal: spacing('3W'),
  },
  titres: {
    flex: 1,
    // La hauteur de la croix, pour que l'en-tête ne bouge pas quand elle disparaît.
    minHeight: spacing('4W'),
    gap: spacing('1V'),
  },
  titre: {
    ...text['Corps de texte'].MD.Medium,
    margin: 0,
    color: color.light.text['title-grey'],
  },
  sousTitre: {
    ...text['Corps de texte'].XS.Regular,
    margin: 0,
    color: color.light.text['mention-grey'],
  },
  corps: {
    flexGrow: 0,
    flexShrink: 1,
  },
  contenu: {
    padding: spacing('3W'),
  },
  contenuMobile: {
    paddingHorizontal: spacing('2W'),
    paddingBottom: spacing('2W'),
  },
  pied: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-end',
    flexShrink: 0,
    gap: spacing('3V'),
    paddingVertical: spacing('2W'),
    paddingHorizontal: spacing('3W'),
  },
}));
