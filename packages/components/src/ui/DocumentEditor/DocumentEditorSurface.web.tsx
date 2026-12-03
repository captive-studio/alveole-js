import { useColorMode } from '@alveole/theme';
import '@docx-editor.dev/core/styles/editor.css';
import { en } from '@docx-editor.dev/i18n/en';
import { fr } from '@docx-editor.dev/i18n/fr';
import { DocxEditor, type DocxEditorProps, type DocxEditorRef } from '@docx-editor.dev/react';
import { useRef, useState } from 'react';
import type { DocumentEditorMenuOptions, DocumentEditorMenuSection, DocumentEditorProps } from './DocumentEditor.types';
import { DocumentEditorLoading } from './DocumentEditorLoading.web';

import './DocumentEditorSurface.css';
import { DocumentEditorToolbar } from './DocumentEditorToolbar.web';

const Menu = DocxEditor.Menu;

// Icône « file_download » de l’éditeur, que le sous-menu Exporter reconstruit ne reçoit pas seul.
const DOWNLOAD_ICON = [
  'M480-320 280-520l56-58 104 104v-326h80v326l104-104 56 58-200 200ZM240-160q-33 0-56.5-23.5T160-240v-120h80v120h480v-120h80v120q0 33-23.5 56.5T720-160H240Z',
];

type FileExports = { canExportAsWord: boolean; canExportAsPdf: boolean };

function fileMenu(
  fileActions: DocumentEditorMenuOptions['fileActions'],
  { canExportAsWord, canExportAsPdf }: FileExports,
) {
  const showPageSetup = fileActions?.includes('pageSetup') ?? true;
  const fileItems = [
    canExportAsWord && <Menu.Save key="save" />,
    canExportAsPdf && (
      <Menu.Submenu key="export" labelKey="toolbar.export" paths={DOWNLOAD_ICON}>
        <Menu.ExportPdf />
      </Menu.Submenu>
    ),
    showPageSetup && <Menu.PageSetup key="pageSetup" />,
  ].filter(Boolean);

  return (
    <Menu.File key="file" preset={false} hidden={fileItems.length === 0}>
      {fileItems}
    </Menu.File>
  );
}

function editorMenu(
  menu: DocumentEditorProps['menu'],
  fileName: string | undefined,
  exports: FileExports,
): DocxEditorProps['menu'] {
  if (menu === false) return false;

  const { sections, fileActions } = typeof menu === 'object' ? menu : {};
  if (sections?.length === 0) return false;

  const file = fileMenu(fileActions, exports);

  const format = (
    <Menu.Format key="format">
      <Menu.Item slotId="format.painter" hidden />
      <Menu.Item slotId="format.clear" hidden />
    </Menu.Format>
  );

  const insert = (
    <Menu.Insert key="insert" preset={false}>
      <Menu.ImageInsert />
      <Menu.Item slotId="insert.textBox" />
    </Menu.Insert>
  );

  // Rubriques du preset que le composant n’affiche pas.
  const review = <Menu.Review key="review" hidden />;
  const help = <Menu.Help key="help" hidden />;

  const menuSections = {
    file,
    format,
    insert,
  } satisfies Record<DocumentEditorMenuSection, React.ReactElement>;

  return {
    fileName,
    preset: sections === undefined,
    children: sections ? sections.map(section => menuSections[section]) : [file, format, insert, review, help],
  };
}

// Sans canExportAsWord, le raccourci d’enregistrement de l’éditeur téléchargerait quand même le .docx.
function blockSaveShortcut(event: React.KeyboardEvent) {
  if ((event.metaKey || event.ctrlKey) && !event.altKey && event.key.toLowerCase() === 's') {
    event.preventDefault();
    event.stopPropagation();
  }
}

const EDITOR_LANGUAGES = {
  fr: { i18n: fr, locale: 'fr-FR' },
  en: { i18n: en, locale: 'en-US' },
} as const;

// Transmet le .docx à onSave, sans appel concurrent, et signale l’échec.
function useDocumentSave(editor: React.RefObject<DocxEditorRef | null>, onSave: DocumentEditorProps['onSave']) {
  const saving = useRef(false);
  const [saveError, setSaveError] = useState(false);

  const save = async () => {
    if (!onSave || saving.current) return;
    saving.current = true;
    setSaveError(false);

    try {
      const bytes = await editor.current?.save();
      if (bytes) await onSave(bytes);
    } catch {
      setSaveError(true);
    } finally {
      saving.current = false;
    }
  };

  return { save, saveError };
}

export function DocumentEditorSurface({
  height,
  onSave,
  menu,
  title,
  colorMode,
  language = 'fr',
  document = 'blank',
  canExportAsWord = false,
  canExportAsPdf = false,
  ...options
}: DocumentEditorProps) {
  const themeMode = useColorMode();
  const editor = useRef<DocxEditorRef>(null);
  const { save, saveError } = useDocumentSave(editor, onSave);

  return (
    <div
      className="alveole-document-editor"
      lang={language}
      data-color-mode={colorMode}
      style={{ display: 'flex', flexDirection: 'column', minWidth: 0, width: '100%', height }}
      onKeyDownCapture={canExportAsWord ? undefined : blockSaveShortcut}
    >
      {saveError && (
        <p role="alert">
          {language === 'en' ? 'Could not save the document.' : 'Impossible d’enregistrer le document.'}
        </p>
      )}
      <div style={{ flex: 1, minHeight: 0 }}>
        <DocxEditor
          {...options}
          ref={editor}
          document={document}
          colorMode={colorMode ?? themeMode}
          {...EDITOR_LANGUAGES[language]}
          title=""
          menu={editorMenu(menu, title, { canExportAsWord, canExportAsPdf })}
          mode="edit"
          fontNotice={false}
          renderTitleBarRight={() => <DocumentEditorToolbar />}
          loadingIndicator={<DocumentEditorLoading language={language} />}
          onSave={onSave ? () => void save() : undefined}
        />
      </div>
    </div>
  );
}
