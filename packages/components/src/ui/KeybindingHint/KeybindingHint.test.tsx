import { renderNative, screen } from '@/__tests__/helpers/renderNative';
import { chordLabel, KeybindingHint, keyLabel } from './KeybindingHint';

it('traduit les touches nommees et met les lettres en capitales', () => {
  expect(['Mod', 'k', 'Escape', 'shift'].map(keyLabel)).toEqual([expect.stringMatching(/⌘|Ctrl/), 'K', 'Échap', '⇧']);
});

it('lit un raccourci en un seul bloc', () => {
  expect(chordLabel('Mod+k')).toMatch(/^(⌘K|Ctrl\+K)$/);
});

it('affiche le raccourci dans une seule touche', async () => {
  await renderNative(<KeybindingHint keys="Escape" />);

  expect(screen.getByText('Échap')).toBeTruthy();
});
