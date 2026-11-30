import { motionTransition } from './Motion';

test('assemble une transition CSS à partir des jetons', () => {
  expect(motionTransition(['background-color', 'color'])).toEqual({
    transitionProperty: 'background-color, color',
    transitionDuration: 'var(--motion-fast, 150ms)',
    transitionTimingFunction: 'cubic-bezier(0.2, 0, 0, 1)',
  });
});
