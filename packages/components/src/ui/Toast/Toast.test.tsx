import { renderNative } from '@/__tests__/helpers/renderNative';
import { ToastView } from './Toast';

it('porte la croix de fermeture à 44 px de zone tactile', async () => {
  const { getByRole } = await renderNative(<ToastView title="Enregistré" />);

  expect(getByRole('button', { name: 'Fermer la notification' }).props.hitSlop).toEqual({
    top: 10,
    bottom: 10,
    left: 10,
    right: 10,
  });
});
