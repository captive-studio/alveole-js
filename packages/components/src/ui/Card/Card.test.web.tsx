import { renderWeb, screen } from '@/__tests__/helpers/renderWeb';
import { FOCUS_ATTRIBUTE } from '@alveole/theme';
import { Card } from './Card';

test('expose une seule cible de navigation avec le focus Alvéole', () => {
  const { container } = renderWeb(
    <Card.Link href="/projets/atlas" chevron>
      <Card.Header titre="Atlas" sousTitre="Projet" />
    </Card.Link>,
  );

  const link = screen.getByRole('link', { name: 'Atlas Projet' });
  expect(link.getAttribute('href')).toBe('/projets/atlas');
  expect(link.getAttribute(FOCUS_ATTRIBUTE)).toBe('ring');
  expect(screen.getAllByRole('link')).toHaveLength(1);
  expect(container.querySelector('svg')?.closest('[aria-hidden="true"]')).toBeTruthy();
});

test('conserve un rendu statique quand l’accès au lien est refusé', () => {
  renderWeb(
    <Card.Link href="/projets/atlas" canAccessHref={() => false}>
      <Card.Header titre="Atlas" />
    </Card.Link>,
  );
  expect(screen.queryByRole('link')).toBeNull();
  expect(screen.getByText('Atlas')).toBeTruthy();
});
