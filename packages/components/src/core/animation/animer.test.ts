import { animer } from './animer';

test('produit la prop de transition de Tamagui', () => {
  expect(animer('quicker')).toEqual({ transition: 'quicker' });
});

test('retarde la transition quand un délai est donné', () => {
  expect(animer('medium', 200)).toEqual({ transition: { preset: 'medium', delay: 200 } });
});
