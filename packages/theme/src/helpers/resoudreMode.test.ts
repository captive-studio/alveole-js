import { Platform } from 'react-native';
import { resoudreMode } from './resoudreMode';

jest.mock('react-native', () => ({ Platform: { OS: 'web' } }));

test('system suit le réglage de l appareil', () => {
  expect(resoudreMode('system', 'dark')).toBe('dark');
  expect(resoudreMode('system', 'light')).toBe('light');
  expect(resoudreMode('system', null)).toBe('light');
});

test('light et dark forcent le mode', () => {
  expect(resoudreMode('dark', 'light')).toBe('dark');
  expect(resoudreMode('light', 'dark')).toBe('light');
});

test('le natif reste en clair', () => {
  Platform.OS = 'ios';
  expect(resoudreMode('dark', 'dark')).toBe('light');
  Platform.OS = 'web';
});
