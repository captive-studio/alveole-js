import { fireEvent, renderWeb, screen } from '@/__tests__/helpers/renderWeb';
import { renderHook } from '@testing-library/react';
import React from 'react';
import { Card } from '../Card';
import { ContexteModale, type Modale } from '../Dialog/ContexteModale';
import { Select } from './Select';
import type { SelectOption } from './Select.types';
import { AU_DESSUS_DE_LA_MODALE, AU_DESSUS_DE_LA_PAGE, useMenuEnPortail } from './useMenuEnPortail';

const OPTIONS: SelectOption[] = [
  { value: 'main', label: 'main' },
  { value: 'master', label: 'master' },
];

const openMenu = () => fireEvent.keyDown(screen.getByRole('combobox'), { key: 'ArrowDown' });

/** Le conteneur que react-select pose dans `body`, autour de la liste. */
const portailDuMenu = () => {
  const liste = screen.getByRole('listbox');
  let noeud: HTMLElement = liste;
  while (noeud.parentElement && noeud.parentElement !== document.body) noeud = noeud.parentElement;
  return noeud;
};

// Une carte coupe ce qui déborde : la liste en sortirait tronquée.
test('rend la liste dans body hors modale', () => {
  renderWeb(
    <Card>
      <Select sheetTitle="Branche" value={null} options={OPTIONS} />
    </Card>,
  );

  openMenu();

  expect(portailDuMenu().contains(screen.getByRole('combobox'))).toBe(false);
});

test('laisse choisir une option de la liste rendue dans body', () => {
  const onChange = jest.fn();
  renderWeb(
    <Card>
      <Select sheetTitle="Branche" value={null} options={OPTIONS} onChange={onChange} />
    </Card>,
  );

  openMenu();
  fireEvent.click(screen.getByText('master'));

  expect(onChange).toHaveBeenCalledWith('master');
});

test('signale la liste ouverte à la modale', () => {
  const modale: Modale = { estMenuOuvert: () => true, signalerMenu: jest.fn(), fermer: jest.fn() };
  renderWeb(
    <ContexteModale.Provider value={modale}>
      <Select sheetTitle="Branche" value={null} options={OPTIONS} />
    </ContexteModale.Provider>,
  );

  openMenu();

  expect(modale.signalerMenu).toHaveBeenCalledWith(expect.any(String), true);
});

const zIndexDuPortail = (modale: Modale | null) => {
  const wrapper = ({ children }: { children: React.ReactNode }) => (
    <ContexteModale.Provider value={modale}>{children}</ContexteModale.Provider>
  );
  const { result } = renderHook(() => useMenuEnPortail({}), { wrapper });
  return result.current.styles?.menuPortal?.({}, { offset: 0, position: 'fixed', rect: { left: 0, width: 0 } })?.zIndex;
};

test('pose la liste au-dessus de la page hors modale', () => {
  expect(zIndexDuPortail(null)).toBe(AU_DESSUS_DE_LA_PAGE);
});

test('pose la liste au-dessus de la modale dans une modale', () => {
  expect(zIndexDuPortail({ estMenuOuvert: () => false, signalerMenu: jest.fn(), fermer: jest.fn() })).toBe(
    AU_DESSUS_DE_LA_MODALE,
  );
});
