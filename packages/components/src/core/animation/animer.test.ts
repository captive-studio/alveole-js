import { animer } from './animer';

test('produit la prop de transition de Tamagui', () => {
  expect(animer('fast')).toEqual({ transition: 'fast' });
});

test('retarde la transition quand un délai est donné', () => {
  expect(animer('base', 200)).toEqual({ transition: { preset: 'base', delay: 200 } });
});

test('coupe le mouvement et le délai quand le système demande de réduire les animations', () => {
  expect(animer('slow', 200, true)).toEqual({ transition: 'none' });
});

test('retarde la transition quand un délai est donné', () => {
  expect(animer('medium', 200)).toEqual({ transition: { preset: 'medium', delay: 200 } });
});
