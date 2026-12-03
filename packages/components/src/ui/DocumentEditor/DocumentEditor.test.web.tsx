import { act, fireEvent, render, waitFor } from '@testing-library/react';
import { Children, isValidElement, type ReactElement, type ReactNode } from 'react';
import { renderWeb, screen } from '../../../__tests__/helpers/renderWeb';
import { DocumentEditor } from './DocumentEditor.web';
import { DocumentEditorSurface } from './DocumentEditorSurface.web';
import { DocumentEditorToolbar } from './DocumentEditorToolbar.web';

type MenuElement = ReactElement<{ children?: ReactNode; hidden?: boolean; onSelect?: () => void }>;

type EditorProps = Record<string, unknown> & {
  ref?: React.Ref<{ save: () => Promise<ArrayBuffer | null> }>;
  menu?: false | { children: MenuElement[] };
  onSave?: () => void;
};

const mockEditor: { props: EditorProps; save: jest.Mock<Promise<ArrayBuffer | null>, []> } = {
  props: {},
  save: jest.fn(),
};

// Le moteur DOCX ne tourne pas sous jsdom : le double garde les props reçues pour vérifier
// ce que le composant demande à l’éditeur (menu, enregistrement, langue).
jest.mock('@docx-editor.dev/react', () => {
  const part = (name: string) => {
    const Part = ({ children }: { children?: ReactNode }) => <div data-part={name}>{children}</div>;
    Part.displayName = name;
    return Part;
  };
  // Toute propriété en majuscule (Menu.File, Toolbar.Group…) rend une partie nommée.
  const withParts = <T extends object>(target: T) =>
    new Proxy(target, {
      get: (object, name) => (typeof name === 'string' && /^[A-Z]/.test(name) ? part(name) : Reflect.get(object, name)),
    });
  const Toolbar = withParts(({ children }: { children?: ReactNode }) => (
    <div data-testid="alveole-toolbar">{children}</div>
  ));
  const Menu = withParts({});

  function DocxEditor(props: EditorProps) {
    mockEditor.props = props;
    jest
      .requireActual<typeof import('react')>('react')
      .useImperativeHandle(props.ref, () => ({ save: mockEditor.save }));
    return <div data-testid="docx-editor" />;
  }

  return { DocxEditor: Object.assign(DocxEditor, { Toolbar, Menu }) };
});
jest.mock('./assets/document-loader.svg', () => 'document-loader.svg');
jest.mock('@docx-editor.dev/i18n/fr', () => ({ fr: { langue: 'fr' } }));
jest.mock('@docx-editor.dev/i18n/en', () => ({ en: { langue: 'en' } }));

const menuItems = () => {
  const { menu } = mockEditor.props;
  if (!menu) return [];
  return menu.children.flatMap(withDescendants);
};

const withDescendants = (element: MenuElement): MenuElement[] => [
  element,
  ...childrenOf(element).flatMap(withDescendants),
];

const childrenOf = (element: MenuElement): MenuElement[] =>
  Children.toArray(element.props.children).filter(child => isValidElement<MenuElement['props']>(child));

const item = (name: string) =>
  menuItems().find(({ type }) => typeof type === 'function' && 'displayName' in type && type.displayName === name);

const isHidden = (name: string) => item(name)?.props.hidden === true;

beforeEach(() => {
  mockEditor.props = {};
  mockEditor.save.mockReset();
});

describe('DocumentEditorSurface : menu', () => {
  it('affiche seulement Mise en page dans Fichier, et masque Révision et Aide, par défaut', () => {
    renderWeb(<DocumentEditorSurface title="Document.docx" />);

    expect(item('PageSetup')).toBeDefined();
    expect(item('Save')).toBeUndefined();
    expect(item('ExportPdf')).toBeUndefined();
    expect(isHidden('Review')).toBe(true);
    expect(isHidden('Help')).toBe(true);
    expect(mockEditor.props.locale).toBe('fr-FR');
  });

  it('affiche Télécharger avec canDownloadAsWord', () => {
    renderWeb(<DocumentEditorSurface canDownloadAsWord language="en" />);

    expect(item('Save')).toBeDefined();
    expect(mockEditor.props.locale).toBe('en-US');
  });

  it('sans onExport, garde l’export PDF de l’éditeur et son message renvoie vers onExport', () => {
    renderWeb(<DocumentEditorSurface canExportAsPdf />);

    expect(item('Submenu')).toBeDefined();
    expect(item('ExportPdf')).toBeDefined();
    expect(item('Save')).toBeUndefined();
    expect(mockEditor.props.i18n).toMatchObject({ toolbar: { exportPdfMissing: expect.stringContaining('onExport') } });
  });

  it('avec onExport, lui passe le .docx au clic sur PDF', async () => {
    const bytes = new ArrayBuffer(4);
    const onExport = jest.fn();
    mockEditor.save.mockResolvedValue(bytes);
    renderWeb(<DocumentEditorSurface canExportAsPdf onExport={onExport} />);

    expect(item('ExportPdf')).toBeUndefined();
    await act(async () => item('Row')?.props.onSelect?.());

    expect(onExport).toHaveBeenCalledWith(bytes);
  });

  it('signale l’échec de l’export', async () => {
    mockEditor.save.mockRejectedValue(new Error('échec'));
    renderWeb(<DocumentEditorSurface canExportAsPdf onExport={jest.fn()} />);

    await act(async () => item('Row')?.props.onSelect?.());

    expect(screen.getByRole('alert').textContent).toBe('Impossible d’exporter le document.');
  });

  it('ajoute Télécharger à un menu Fichier personnalisé', () => {
    renderWeb(<DocumentEditorSurface canDownloadAsWord menu={{ sections: ['file'], fileActions: [] }} />);

    expect(item('Save')).toBeDefined();
    expect(item('PageSetup')).toBeUndefined();
    expect(isHidden('File')).toBe(false);
  });

  it('masque Fichier quand il n’a plus aucune action', () => {
    renderWeb(<DocumentEditorSurface menu={{ sections: ['file', 'format'], fileActions: [] }} />);

    expect(isHidden('File')).toBe(true);
    expect(item('Format')).toBeDefined();
  });

  it.each([false, { sections: [] }] as const)('masque le menu avec %p', menu => {
    renderWeb(<DocumentEditorSurface menu={menu} />);

    expect(mockEditor.props.menu).toBe(false);
  });
});

describe('DocumentEditorSurface : enregistrement', () => {
  it('bloque Ctrl+S sans canDownloadAsWord', () => {
    renderWeb(<DocumentEditorSurface />);
    const editor = screen.getByTestId('docx-editor');

    expect(fireEvent.keyDown(editor, { key: 's', ctrlKey: true })).toBe(false);
    expect(fireEvent.keyDown(editor, { key: 'a', ctrlKey: true })).toBe(true);
  });

  it('laisse passer Ctrl+S avec canDownloadAsWord', () => {
    renderWeb(<DocumentEditorSurface canDownloadAsWord />);

    expect(fireEvent.keyDown(screen.getByTestId('docx-editor'), { key: 's', metaKey: true })).toBe(true);
  });

  it('transmet le .docx à onSave', async () => {
    const bytes = new ArrayBuffer(4);
    const onSave = jest.fn();
    mockEditor.save.mockResolvedValue(bytes);
    renderWeb(<DocumentEditorSurface onSave={onSave} />);

    await act(async () => mockEditor.props.onSave?.());

    expect(onSave).toHaveBeenCalledWith(bytes);
    expect(screen.queryByRole('alert')).toBeNull();
  });

  it('signale l’échec de l’enregistrement', async () => {
    mockEditor.save.mockRejectedValue(new Error('échec'));
    renderWeb(<DocumentEditorSurface onSave={jest.fn()} />);

    await act(async () => mockEditor.props.onSave?.());

    expect(screen.getByRole('alert').textContent).toBe('Impossible d’enregistrer le document.');
  });

  it('n’enregistre pas sans onSave', () => {
    renderWeb(<DocumentEditorSurface />);

    expect(mockEditor.props.onSave).toBeUndefined();
  });
});

describe('DocumentEditor', () => {
  // Jest refuse les import() dynamiques sans --experimental-vm-modules : le chargement de
  // l’éditeur échoue toujours ici, ce qui exerce la branche d’erreur.
  it('affiche le chargement, puis l’erreur si l’éditeur ne se charge pas', async () => {
    renderWeb(<DocumentEditor language="en" />);

    expect(screen.getByRole('status').textContent).toContain('Loading the document...');
    expect((await screen.findByRole('alert')).textContent).toBe('Could not load the editor.');
  });
});

describe('DocumentEditorToolbar', () => {
  it('remplace la barre de l’éditeur à son emplacement', async () => {
    const { container } = render(
      <div className="alveole-document-editor">
        <div>
          <div data-testid="docx-toolbar" />
        </div>
        <DocumentEditorToolbar />
      </div>,
    );

    await waitFor(() => expect(container.querySelector('[data-testid="alveole-toolbar"]')).not.toBeNull());
    expect(container.querySelector('[data-testid="alveole-toolbar"]')?.parentElement).toBe(
      container.querySelector('[data-testid="docx-toolbar"]')?.parentElement,
    );
  });
});
