import { makeStyles, motionTransition, StyleValue, useTheme } from '@alveole/theme';
import { flexDuWeb } from '../../core/styleTamagui/flexDuWeb';
import { sansEstompage } from '../../core/styleTamagui/sansEstompage';

type Theme = ReturnType<typeof useTheme>;

// `satisfies` plutot qu'une annotation de retour : il redonne a chaque table le typage
// contextuel que `makeStyles` fournissait quand tout tenait dans un seul litteral. Une
// annotation, elle, effacerait les cles.
type Table = Record<string, StyleValue>;

const coque = ({ color, spacing }: Theme) =>
  ({
    container: {
      flex: 1,
      minHeight: 0,
      display: 'flex',
      flexDirection: 'column',
      gap: spacing('3V'),
    },
    tabs: {
      ...flexDuWeb(1),
      minHeight: 0,
      flexDirection: 'column',
    },
    tabsList: {
      borderBottomLeftRadius: spacing('0V'),
      borderBottomRightRadius: spacing('0V'),
      gap: spacing('3V'),
      boxSizing: 'border-box',
      borderColor: color.light.border['default-grey'],
      borderBottomWidth: 1,
      backgroundColor: 'transparent',
      position: 'relative',
      overflowX: 'scroll', // On ajoute un scroll horizontal pour les petits écrans
    },
    tabsContent: {
      ...flexDuWeb(1),
      minHeight: 0,
      overflow: 'hidden',
    },
  }) satisfies Table;

const onglet = ({ color, spacing, radius }: Theme) =>
  ({
    tabsTab: {
      appearance: 'none',
      backgroundColor: 'transparent',
      cursor: 'pointer',
      // L'onglet seul est desactive.
      ...sansEstompage,
      paddingTop: spacing('1W'),
      paddingBottom: spacing('1W'),
      paddingLeft: 0,
      paddingRight: 0,
      boxSizing: 'border-box',
      borderWidth: 0,
      borderBottomWidth: 2,
      borderBottomColor: 'transparent',
      display: 'flex',
      alignItems: 'center',
      gap: spacing('1W'),
      // La bague de focus, posee par le CSS du theme, epouse le `border-radius` de l'element
      // qu'elle entoure : sans rayon, elle dessinerait un rectangle sec autour de la pastille
      // arrondie (`wrapper`) qu'elle contient. Mais seulement les coins hauts : le souligne de
      // l'onglet actif est le `border-bottom` de ce meme element, et l'arrondir le transforme
      // en moignon recourbe au lieu du trait droit pleine largeur de Primer.
      borderTopLeftRadius: radius('md'),
      borderTopRightRadius: radius('md'),
    },
    // Le souligne de l'onglet actif : un seul trait pour toute la barre, qui glisse d'un onglet
    // a l'autre. Pose en absolu sur le bas de la liste, a l'endroit du `border-bottom`
    // transparent de chaque onglet, qui lui garde sa place.
    indicateur: {
      position: 'absolute',
      left: 0,
      bottom: 0,
      borderBottomWidth: 2,
      borderBottomColor: color.light.border['default-primary'],
    },
    wrapper: {
      display: 'flex',
      flexDirection: 'row',
      alignItems: 'center',
      ...motionTransition(['background-color']),
      gap: spacing('1W'),
      // Meme gabarit qu'un bouton tertiaire md (`control('md')` : hauteur 32, paddingInline 12).
      // A '025'/'050', l'onglet inactif tombait sur la hauteur sm (28) : a cote d'un bouton md
      // il se lisait comme un cran plus petit que les autres commandes de la page.
      paddingTop: spacing('1,5V'),
      paddingBottom: spacing('1,5V'),
      paddingLeft: spacing('3V'),
      paddingRight: spacing('3V'),
      borderRadius: radius('md'),
    },
    wrapperHover: {
      display: 'flex',
      flexDirection: 'row',
      alignItems: 'center',
      backgroundColor: color.light.background['transparent-hover'],
    },
  }) satisfies Table;

const contenuDeLOnglet = ({ color, text }: Theme) =>
  ({
    tabIcon: {
      color: color.light.text['mention-grey'],
    },
    tabIconHover: {
      color: color.light.text['default-grey'],
    },
    tabsLabel: {
      ...text['Corps de texte'].SM.Regular,
    },
    libelleSuperpose: {
      position: 'absolute',
      top: 0,
      left: 0,
      right: 0,
      alignItems: 'center',
    },
    tabsLabelActive: {
      ...text['Corps de texte'].SM.Bold,
    },
  }) satisfies Table;

export const useStyles = makeStyles(theme => ({ ...coque(theme), ...onglet(theme), ...contenuDeLOnglet(theme) }));
