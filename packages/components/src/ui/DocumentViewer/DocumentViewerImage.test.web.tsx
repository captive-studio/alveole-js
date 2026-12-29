import { elementDuType } from '@/__tests__/helpers/elementDuType';
import { act, fireEvent } from '@testing-library/react';
import { renderWeb, screen } from '../../../__tests__/helpers/renderWeb';
import { DocumentViewerImage } from './DocumentViewerImage';

const rendreLeCadre = (rotation: 0 | 90 | 180 | 270 = 0) => {
  const { container } = renderWeb(<DocumentViewerImage source="https://exemple.test/image.png" rotation={rotation} />);
  const cadre = elementDuType(container.querySelector('document-viewer-image'), HTMLElement);
  cadre.getBoundingClientRect = () => new DOMRect(0, 0, 200, 100);

  return { container, cadre };
};

const molette = (cadre: HTMLElement, init: WheelEventInit) => {
  const event = new WheelEvent('wheel', { bubbles: true, cancelable: true, clientX: 50, clientY: 75, ...init });
  act(() => {
    cadre.dispatchEvent(event);
  });
  return event;
};

test('zoome sous le pointeur avec Ctrl + molette, sans laisser zoomer le navigateur', () => {
  const { container, cadre } = rendreLeCadre();

  const event = molette(cadre, { deltaY: -100, ctrlKey: true });

  expect(event.defaultPrevented).toBe(true);
  expect(container.innerHTML).toContain('transform-origin: 25% 75%');
});

test('laisse la molette seule faire defiler la page', () => {
  const { container, cadre } = rendreLeCadre();

  const event = molette(cadre, { deltaY: -100 });

  expect(event.defaultPrevented).toBe(false);
  expect(container.innerHTML).not.toContain('transform-origin: 25% 75%');
});

test('affiche le raccourci au défilement et le masque après un zoom', () => {
  const { cadre } = rendreLeCadre();

  molette(cadre, { deltaY: 0 });
  expect(screen.queryByText(/molette pour zoomer/)).toBeNull();

  molette(cadre, { deltaY: 100 });
  expect(screen.getByText(/molette pour zoomer/)).toBeTruthy();

  molette(cadre, { deltaY: -100, metaKey: true });
  expect(screen.queryByText(/molette pour zoomer/)).toBeNull();
});

test('permet de zoomer, dézoomer et revenir à la taille normale sans molette', () => {
  rendreLeCadre();
  const agrandir = screen.getByRole('button', { name: 'Zoom avant' });
  const reduire = screen.getByRole('button', { name: 'Zoom arrière' });
  const reinitialiser = screen.getByRole('button', { name: 'Revenir à la taille normale' });

  expect(reduire.hasAttribute('disabled')).toBe(true);
  fireEvent.click(agrandir);
  fireEvent.click(agrandir);
  expect(reduire.hasAttribute('disabled')).toBe(false);

  fireEvent.click(reduire);
  expect(reinitialiser.hasAttribute('disabled')).toBe(false);

  fireEvent.click(reinitialiser);
  expect(reduire.hasAttribute('disabled')).toBe(true);

  for (let cran = 0; cran < 8; cran += 1) fireEvent.click(agrandir);
  expect(agrandir.hasAttribute('disabled')).toBe(true);
});

test.each([
  [90, '75% 75%'],
  [180, '75% 25%'],
  [270, '25% 25%'],
] as const)('conserve le point de zoom après rotation à %s degrés', (rotation, origine) => {
  const { container, cadre } = rendreLeCadre(rotation);
  molette(cadre, { deltaY: -100, ctrlKey: true });

  expect(container.innerHTML).toContain(`transform-origin: ${origine}`);

  fireEvent.dblClick(cadre);
  expect(screen.getByRole('button', { name: 'Zoom arrière' }).hasAttribute('disabled')).toBe(true);
});
