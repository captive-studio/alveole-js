import { makeStyles, motionTransition } from '@alveole/theme';

export const useStyles = makeStyles(({ color, text, radius, pill }) => ({
  counter: {
    height: pill('sm').height,
    paddingRight: pill('sm').paddingInline,
    paddingLeft: pill('sm').paddingInline,
    backgroundColor: color.light.background['contrast-grey'],
    borderRadius: radius('full'),
    // Un onglet qui devient actif fait passer son compteur en `primary` : sans transition, la
    // pastille changeait de couleur d'un coup, pendant que le souligne et le libelle glissent.
    ...motionTransition(['background-color', 'color']),
    ...text['Corps de texte'].XS.Bold,
  },
  counterPrimary: {
    backgroundColor: color.light.background['action-high-primary'],
    color: color.light.text['inverted-primary'],
  },
  counterWarning: {
    backgroundColor: color.light.background['contrast-warning'],
    color: color.light.text['default-warning'],
  },
}));
