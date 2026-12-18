import { Platform } from 'react-native';
import { RadiusList } from '../constants/Radius';
import { rayonsDuTheme } from './rayonsDuTheme';

jest.mock('react-native', () => ({ Platform: { OS: 'ios' } }));

afterEach(() => {
  Platform.OS = 'ios';
});

it('garde les rayons d Alveole sans surcharge', () => {
  expect(rayonsDuTheme()._rawRadius).toEqual(RadiusList);
});

it('rend la valeur surchargée en natif et garde les autres', () => {
  const { radius } = rayonsDuTheme({ md: 12, lg: undefined });

  expect([radius('md'), radius('lg')]).toEqual([12, 10]);
});

it('accepte un rayon nul', () => {
  expect(rayonsDuTheme({ md: 0 }).radius('md')).toBe(0);
});

it('rend la variable CSS sur le web, la valeur restant dans _rawRadius', () => {
  Platform.OS = 'web';
  const { radius, _rawRadius } = rayonsDuTheme({ md: 12 });

  expect(radius('md')).toBe('var(--radius-md)');
  expect(_rawRadius.md).toBe(12);
});

it('ajoute l écart au rayon en natif', () => {
  expect(rayonsDuTheme({ md: 12 }).radius('md', 16)).toBe(28);
});

it('ajoute l écart par calc sur le web, sans calc pour un écart nul', () => {
  Platform.OS = 'web';
  const { radius } = rayonsDuTheme();

  expect([radius('md', 16), radius('md', 0)]).toEqual(['calc(var(--radius-md) + 16px)', 'var(--radius-md)']);
});
