import { fireEvent, renderOnDesktop, screen } from '@/__tests__/helpers/renderWeb';
import { useState } from 'react';
import { QuickSearch, QuickSearchResult } from './QuickSearch';

const RESULTATS: QuickSearchResult[] = [
  { key: 'vesta', title: 'Vesta', description: 'Projet', icon: 'FolderKanban' },
  { key: 'junon', title: 'Junon', description: 'App', icon: 'AppWindow' },
];

const Recherche = ({ onSelect }: { onSelect: (r: QuickSearchResult) => void }) => {
  const [q, setQ] = useState('');
  return (
    <QuickSearch
      value={q}
      onChangeText={setQ}
      placeholder="Rechercher un projet"
      results={q ? RESULTATS : []}
      onSelect={onSelect}
    />
  );
};

it('⌘K ouvre la recherche ; ↓ puis Entree choisit le second resultat', async () => {
  const onSelect = jest.fn();
  renderOnDesktop(<Recherche onSelect={onSelect} />);

  fireEvent.keyDown(window, { key: 'k', metaKey: true });
  const champ = await screen.findByPlaceholderText('Rechercher un projet');
  fireEvent.change(champ, { target: { value: 've' } });
  expect(await screen.findByText('Vesta')).toBeTruthy();

  fireEvent.keyDown(champ, { key: 'ArrowDown' });
  fireEvent.keyDown(champ, { key: 'Enter' });

  expect(onSelect).toHaveBeenCalledWith(RESULTATS[1]);
});

it('annonce une saisie sans resultat', async () => {
  renderOnDesktop(<QuickSearch value="zzz" onChangeText={() => undefined} results={[]} onSelect={jest.fn()} />);

  fireEvent.keyDown(window, { key: 'k', ctrlKey: true });

  expect(await screen.findByText('Aucun résultat')).toBeTruthy();
});

// Le Popover pose ses props sur le declencheur (`asChild`) : sans elles, il s'ouvre sans position.
it('laisse le Popover piloter le champ ferme', async () => {
  renderOnDesktop(<Recherche onSelect={jest.fn()} />);

  fireEvent.keyDown(window, { key: 'k', metaKey: true });
  await screen.findByPlaceholderText('Rechercher un projet');

  expect(screen.getByRole('button', { name: /^Rechercher/ }).getAttribute('aria-haspopup')).toBe('dialog');
});
