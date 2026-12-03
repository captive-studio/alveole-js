import { Grilles, makeStyles } from '@alveole/theme';
import { Platform } from 'react-native';

// react-native-web pose min-width: 0 sur chaque View : sans plancher, un côté rétrécit sous son
// contenu et le centre passe par-dessus.
const cote = { flexGrow: 1, flexBasis: 0, minWidth: 'max-content' } as const;

const ligne = { display: 'flex', flexDirection: 'row', alignItems: 'center' } as const;

export const useStyles = makeStyles(({ color, text, spacing, spacingValue, radius, isVariant }) => ({
  container: {
    // Barre blanche, séparée du contenu par la seule hairline : c'est ce que font Primer
    // et Atlassian. Un fond gris sur une page blanche ajoute un second séparateur au
    // filet, et écrase tout ce qu'on pose dessus.
    backgroundColor: color.light.background['alt-grey'],
    borderBottomWidth: 1,
    borderBottomColor: color.light.border['default-grey'],
    position: Platform.OS === 'web' ? 'sticky' : 'relative',
    top: 0,
    zIndex: 100,
    width: '100%',
  },
  inner: {
    ...ligne,
    justifyContent: 'space-between',
    height: isVariant('mobile') ? spacingValue('8W') - spacingValue('1W') : spacingValue('8W'),
    gap: spacing('3W'),
    paddingLeft: spacing('2W'),
    paddingRight: spacing('2W'),
  },
  identity: {
    ...ligne,
    gap: spacing('1W'),
  },
  // Le lien d'identité est cliquable sans rien qui le dise : le lavis neutre au survol lui
  // donne la même affordance qu'aux items de navigation. Le padding fait respirer le lavis
  // autour du logo, sinon il colle au carré.
  identityLink: {
    paddingTop: spacingValue('1W'),
    paddingBottom: spacingValue('1W'),
    paddingLeft: spacingValue('1W'),
    paddingRight: spacingValue('1W'),
    borderRadius: radius('sm'),
  },
  identityLinkHover: {
    backgroundColor: color.light.background['transparent-hover'],
  },
  titleText: {
    ...text['Corps de texte'].MD.Bold,
    color: color.light.text['title-grey'],
    display: isVariant('mobile') ? ('none' as const) : ('flex' as const),
  },
  // Les deux côtés se partagent l'espace à parts égales : le centre reste au milieu de
  // l'en-tête, quelle que soit la largeur du titre ou des actions.
  left: {
    ...ligne,
    ...cote,
  },
  center: {
    ...ligne,
    gap: spacing('1W'),
    flexShrink: 1,
    flexBasis: Grilles['8 colonnes'],
    minWidth: 0,
  },
  right: {
    ...ligne,
    justifyContent: 'flex-end',
    ...cote,
  },
}));
