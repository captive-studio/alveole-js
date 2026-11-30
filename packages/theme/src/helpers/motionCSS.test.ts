import { generateMotionCSS } from './motionCSS';

test('déclare les durées et les annule en mouvement réduit', () => {
  const css = generateMotionCSS();
  expect(css).toMatch(/^:root \{ .*--motion-fast: 150ms;/);
  expect(css).toContain('@media (prefers-reduced-motion: reduce) { :root { --motion-none: 0ms; --motion-instant: 0ms;');
});
