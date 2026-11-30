import { renderWeb, screen } from '@/__tests__/helpers/renderWeb';
import { Avatar } from './Avatar';

test('conserve l’initiale dans les deux variantes de repli', () => {
  renderWeb(
    <>
      <Avatar size="md" fallbackText="Ada" />
      <Avatar size="md" fallbackText="Camille" fallbackVariant="tinted" />
    </>,
  );

  expect(screen.getByText('C')).toBeTruthy();
  expect(screen.getByText('A')).toBeTruthy();
});
