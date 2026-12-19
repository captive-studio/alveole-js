import { makeStyles, motionTransition } from '@alveole/theme';
import { sansEstompage } from '../../core/styleTamagui/sansEstompage';

export const useStyles = makeStyles(({ text, color, spacing }) => ({
  switchContainer: {},
  switch: {
    display: 'flex',
    flexDirection: 'row',
    gap: spacing('1W'),
    paddingRight: spacing('1W'),
  },
  switchButton: {
    borderColor: color.light.border['default-grey'],
    backgroundColor: color.background.default,
    cursor: 'pointer',
    padding: 1,
    marginTop: 'auto',
    marginBottom: 'auto',
    // Le rail change de teinte en meme temps que la pastille glisse.
    ...motionTransition(['background-color', 'border-color']),
  },
  switchButtonChecked: {
    backgroundColor: color.light.background['default-grey-hover'],
  },
  switchButtonDisabled: {
    backgroundColor: color.light.background['disabled-grey'],
    cursor: 'not-allowed',
    ...sansEstompage,
  },
  switchThumb: {
    borderWidth: 1,
    borderColor: color.light.border['default-grey'],
    backgroundColor: color.light.background['default-grey-hover'],
    // Tamagui v3 ombre son pouce ; celui d'Alveole est plat.
    boxShadow: 'none',
  },
  switchThumbChecked: {
    backgroundColor: color.light.background['action-high-primary'],
  },
  switchThumbDisabled: {
    backgroundColor: color.light.background['disabled-grey'],
    cursor: 'not-allowed',
    borderColor: color.light.background['default-grey'],
  },
  switchLabel: {
    cursor: 'pointer',
    marginTop: 'auto',
    marginBottom: 'auto',
    marginRight: 60,
    ...text['Corps de texte'].SM.Regular,
    color: color.light.text['label-grey'],
  },
  switchLabelChecked: {},
  switchLabelDisabled: {
    cursor: 'not-allowed',
  },
}));
