import { Colors, makeStyles } from '@alveole/theme';

export const useStyles = makeStyles(({ color, text, radius }) => ({
  container: {
    width: '100%',
    display: 'flex',
    flexDirection: 'column',
  },
  pen: {
    color: color.light.text['default-grey'],
    // Blanc voulu : la signature exportée garde un fond blanc.
    backgroundColor: Colors.Neutre['1000'],
  },
  signatureWeb: {
    borderColor: color.light.border['default-grey'],
    borderWidth: 2,
    borderRadius: radius('lg'),
  },

  headerSignature: {
    display: 'flex',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },

  date: {
    ...text['Corps de texte'].XS.Regular,
  },
}));
