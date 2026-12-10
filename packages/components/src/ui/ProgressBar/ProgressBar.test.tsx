import { renderNative } from '@/__tests__/helpers/renderNative';
import { Animated } from 'react-native';
import { useMouvementReduit } from '../../core/animation/useMouvementReduit';
import { ProgressBar } from './ProgressBar';

jest.mock('../../core/animation/useMouvementReduit', () => ({ useMouvementReduit: jest.fn(() => false) }));
const mouvementReduit = jest.mocked(useMouvementReduit);

afterEach(() => {
  mouvementReduit.mockReturnValue(false);
  jest.restoreAllMocks();
});

describe.each([
  ['indeterminate', <ProgressBar key="i" mode="indeterminate" />],
  ['loop', <ProgressBar key="l" mode="loop" />],
  ['determinate', <ProgressBar key="d" value={0.4} />],
])('mode %s', (_mode, barre) => {
  it('anime au repos', async () => {
    const timing = jest.spyOn(Animated, 'timing');

    await renderNative(barre);

    expect(timing).toHaveBeenCalled();
  });

  it('ne lance aucune animation en mouvement réduit', async () => {
    mouvementReduit.mockReturnValue(true);
    const timing = jest.spyOn(Animated, 'timing');

    await renderNative(barre);

    expect(timing).not.toHaveBeenCalled();
  });
});
