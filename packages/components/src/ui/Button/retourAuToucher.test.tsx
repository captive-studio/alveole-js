import { renderNative } from '@/__tests__/helpers/renderNative';
import { fireEvent } from '@testing-library/react-native';
import { Button } from './Button';
import { hitSlopCarre, hitSlopPour } from './retourAuToucher';

it('élargit la zone de toucher jusqu à 44 px sans rien ajouter au-delà', () => {
  expect(hitSlopPour(32)).toEqual({ top: 6, bottom: 6 });
  expect(hitSlopPour(40)).toEqual({ top: 2, bottom: 2 });
  expect(hitSlopPour(48)).toBeUndefined();
});

it('pose le hitSlop sur le bouton natif et garde les gestes de l appelant', async () => {
  const onPressIn = jest.fn();
  const onPressOut = jest.fn();
  const { getByRole } = await renderNative(
    <Button variant="primary" size="sm" title="Valider" onPressIn={onPressIn} onPressOut={onPressOut} />,
  );
  const bouton = getByRole('button');

  expect(bouton.props.hitSlop).toEqual(expect.objectContaining({ top: expect.any(Number) }));
  fireEvent(bouton, 'pressIn');
  fireEvent(bouton, 'pressOut');
  expect(onPressIn).toHaveBeenCalledTimes(1);
  expect(onPressOut).toHaveBeenCalledTimes(1);
});

it('élargit une cible carrée sur ses quatre côtés', () => {
  expect(hitSlopCarre(24)).toEqual({ top: 10, bottom: 10, left: 10, right: 10 });
  expect(hitSlopCarre(44)).toBeUndefined();
});
