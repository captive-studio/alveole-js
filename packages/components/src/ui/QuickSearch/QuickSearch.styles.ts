import { makeStyles } from '@alveole/theme';

// Les mesures d'un SidebarItem : icone 8 px apres le bord, sur 32 px de haut, bordure de 1 px
// comprise. Le champ n'a aucune marge : c'est a l'appelant de le placer.
const RETRAIT_ICONE = 7;
const HAUTEUR_ITEM = 32;
const HAUTEUR_ITEM_MOBILE = 56;

export const useStyles = makeStyles(({ color, spacing, radius, text }) => ({
  // Le champ ferme : il a l'air d'un TextInput, mais n'ouvre que le panneau.
  trigger: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing('1W'),
    height: HAUTEUR_ITEM,
    paddingHorizontal: RETRAIT_ICONE,
    borderWidth: 1,
    borderRadius: radius('lg'),
    borderColor: color.light.border['default-grey'],
    // Comme un TextInput, le champ ferme reste blanc sur un fond teinte (barre, Sidebar).
    backgroundColor: color.light.background['default-grey'],
    cursor: 'pointer',
    // Serre par ses voisins, le champ rogne son contenu plutot que de passer dessous.
    overflow: 'hidden',
  },
  // Sur mobile, un SidebarItem prend toute la largeur, sur 56 px, icone de 24 px a 16 px du bord.
  triggerMobile: {
    height: HAUTEUR_ITEM_MOBILE,
    paddingHorizontal: 15,
    borderRadius: 10,
  },
  placeholder: {
    ...text['Corps de texte'].SM.Regular,
    flex: 1,
    textAlign: 'left',
    color: color.light.text['mention-grey'],
  },
  placeholderMobile: { ...text['Corps de texte'].MD.Regular },
  pleinEcran: {
    flex: 1,
    padding: spacing('2W'),
    gap: spacing('1V'),
    backgroundColor: color.light.background['default-grey'],
  },
  liste: { gap: spacing('1V') },
  entete: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  titre: { ...text['Corps de texte'].LG.Bold, color: color.light.text['title-grey'] },
  // Le Popover porte deja son retrait interieur.
  panel: { gap: spacing('1V') },
  // Le cadre du TextInput n'a pas de retrait : l'ornement de fin le prend lui-meme.
  echap: { marginRight: spacing('1W') },
  selected: { backgroundColor: color.light.background['default-grey-hover'], borderRadius: radius('lg') },
  empty: { ...text['Corps de texte'].SM.Regular, color: color.light.text['mention-grey'], padding: spacing('1W') },
}));
