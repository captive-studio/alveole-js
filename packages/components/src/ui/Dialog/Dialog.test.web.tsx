import { fireEvent, renderOnDesktop, renderOnMobile, screen } from '@/__tests__/helpers/renderWeb';
import { Dialog } from './Dialog';
import type { DialogProps } from './Dialog.types';

const modale = (props: Partial<DialogProps> = {}) => (
  <Dialog open title="Inviter" onClose={() => undefined} {...props}>
    {props.children ?? <span>contenu</span>}
  </Dialog>
);

const echap = () => fireEvent.keyDown(document.body, { key: 'Escape' });

describe.each([
  ['fenêtre', renderOnDesktop],
  ['panneau glissant', renderOnMobile],
])('en %s', (_forme, rendre) => {
  test('est un dialogue nommé par son titre', () => {
    rendre(modale({ subtitle: 'Par courriel', footer: <span>pied</span> }));

    const texte = screen.getByRole('dialog', { name: 'Inviter' }).textContent;
    expect(texte).toContain('Par courriel');
    expect(texte).toContain('contenu');
    expect(texte).toContain('pied');
  });

  test('se ferme par la croix', () => {
    const onClose = jest.fn();
    rendre(modale({ onClose }));

    fireEvent.click(screen.getByRole('button', { name: 'Fermer' }));

    expect(onClose).toHaveBeenCalledTimes(1);
  });

  test('se ferme par Échap', () => {
    const onClose = jest.fn();
    rendre(modale({ onClose }));

    echap();

    expect(onClose).toHaveBeenCalledTimes(1);
  });

  test('retire la croix et ignore Échap quand la fermeture est bloquée', () => {
    const onClose = jest.fn();
    rendre(modale({ onClose, dismissible: false }));

    expect(screen.queryByRole('button', { name: 'Fermer' })).toBeNull();
    echap();

    expect(onClose).not.toHaveBeenCalled();
  });

  test('se ferme par Échap une fois débloquée, même après un Échap refusé', () => {
    const onClose = jest.fn();
    const { rerender } = rendre(modale({ onClose, dismissible: false }));
    echap();

    rerender(modale({ onClose }));
    echap();

    expect(onClose).toHaveBeenCalledTimes(1);
  });

  test('est décrit par son sous-titre', () => {
    rendre(modale({ subtitle: 'Par courriel' }));

    const description = screen.getByRole('dialog', { name: 'Inviter' }).getAttribute('aria-describedby');
    expect(document.getElementById(description ?? '')?.textContent).toBe('Par courriel');
  });
});

test('ne rend pas le contenu d une modale fermée', () => {
  renderOnDesktop(modale({ open: false }));

  expect(screen.queryByText('contenu')).toBeNull();
});

test('repart d une saisie vierge à chaque ouverture du panneau', () => {
  const saisie = (open: boolean) => modale({ open, children: <input aria-label="Nom" /> });
  const { rerender } = renderOnMobile(saisie(true));
  fireEvent.change(screen.getByLabelText('Nom'), { target: { value: 'Ada' } });

  rerender(saisie(false));
  rerender(saisie(true));

  expect(screen.queryByDisplayValue('Ada')).toBeNull();
});
