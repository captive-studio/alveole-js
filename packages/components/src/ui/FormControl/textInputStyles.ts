import React from 'react';
import { StyleProp, TextStyle } from 'react-native';
import { versStyleNatif } from '../../core/styleNatif/versStyleNatif';
import { FieldBorderState, fieldBorderState } from './fieldBorderState';
import { useStyles } from './FormControl.styles';
import { TextInputProps } from './TextInput.types';

type Styles = ReturnType<typeof useStyles>;

export type InputFrameState = FieldBorderState & {
  // `multiline` vient de TextInputProps, qui autorise `null` en plus de `undefined`.
  focus: boolean;
  startAdornment?: React.ReactNode;
  endAdornment?: React.ReactNode;
  multiline?: boolean | null;
};

/**
 * Le cadre visible du champ : bordure, fond, et etat. Les deux composants de saisie, celui
 * qui ecrit sur place et le miroir qui ouvre une modale, doivent presenter exactement le
 * meme cadre : sans ce point unique, la modale et la saisie inline divergeraient au premier
 * ajustement.
 *
 * Les annulations de rembourrage liees aux ornements n'ont aucun effet visible : le cadre
 * porte deja `padding: 0`, le retrait reel vit sur le champ enfant (cf. `inputTextStyle`).
 */
export const inputFrameStyle = (styles: Styles, state: InputFrameState) => ({
  ...styles.inputInner,
  ...(!state.multiline ? { alignItems: 'center' as const } : {}),
  ...fieldBorderState(styles, state),
  ...(state.endAdornment ? { paddingRight: 0 } : {}),
  ...(state.startAdornment ? { paddingLeft: 0 } : {}),
});

/**
 * Le texte reste aligne a gauche : seul le champ nombre, encadre de ses pas, le centre lui-meme.
 * Derriere un ornement de debut, le retrait de controle (12 / 16 px) eloignerait la saisie de
 * l'icone : il tombe a 0, le `gap` 1W du cadre suffisant.
 */
export const inputTextStyle = (
  styles: Styles,
  { resize, startAdornment }: Pick<TextInputProps, 'resize' | 'startAdornment'>,
) =>
  versStyleNatif<StyleProp<TextStyle>>({
    ...styles.input,
    ...(startAdornment ? { paddingLeft: 0 } : {}),
    ...(resize ? { resize } : {}),
  });
