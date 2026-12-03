import { DocxEditor } from '@docx-editor.dev/react';
import { useCallback, useState } from 'react';
import { createPortal } from 'react-dom';

const Toolbar = DocxEditor.Toolbar;

export function DocumentEditorToolbar() {
  const [container, setContainer] = useState<HTMLElement | null>(null);

  const attach = useCallback((element: HTMLSpanElement | null) => {
    if (!element) return;
    // Le composant empaqueté expose le contexte de l’éditeur dans le titre.
    // Le portail réutilise ce contexte et place la barre à l’emplacement d’origine.
    const editor = element.closest('.alveole-document-editor');
    setContainer(editor?.querySelector('[data-testid="docx-toolbar"]')?.parentElement ?? null);
  }, []);

  return (
    <>
      <span ref={attach} hidden />
      {container &&
        createPortal(
          <Toolbar className="alveole-document-editor-toolbar">
            <Toolbar.FontSize hidden />
            <Toolbar.Group id="font-size" labelKey="fontSize.label" after="font" pinned>
              <Toolbar.FontSize />
            </Toolbar.Group>
            <Toolbar.Group id="alignment" pinned />
            <Toolbar.Group id="script" hidden />
            <Toolbar.Group id="format" hidden />

            <Toolbar.EditingMode hidden />
            <Toolbar.Comments hidden />
          </Toolbar>,
          container,
        )}
    </>
  );
}
