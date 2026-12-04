import { useColorMode } from '@alveole/theme';
import '@docx-editor.dev/core/styles/editor.css';
import { en } from '@docx-editor.dev/i18n/en';
import { fr } from '@docx-editor.dev/i18n/fr';
import type { DocxEditorProps, DocxEditorRef } from '@docx-editor.dev/react';
import { useRef, useState } from 'react';
import type { DocumentEditorMenuOptions, DocumentEditorMenuSection, DocumentEditorProps } from './DocumentEditor.types';
import { DocumentEditorLoading } from './DocumentEditorLoading.web';
import { DocxEditor } from './docxEditorReact.web';

import './DocumentEditorSurface.css';
import { DocumentEditorToolbar } from './DocumentEditorToolbar.web';

const Menu = DocxEditor.Menu;

// Icône « file_download » de l’éditeur, que le sous-menu Exporter reconstruit ne reçoit pas seul.
const DOWNLOAD_ICON = [
  'M480-320 280-520l56-58 104 104v-326h80v326l104-104 56 58-200 200ZM240-160q-33 0-56.5-23.5T160-240v-120h80v120h480v-120h80v120q0 33-23.5 56.5T720-160H240Z',
];

type FileExports = { canDownloadAsWord: boolean; canExportAsPdf: boolean; onExportPdf?: () => void };

const DownloadIcon = () => (
  <svg viewBox="0 -960 960 960" width={18} height={18} aria-hidden="true" focusable="false">
    <path d={DOWNLOAD_ICON[0]} fill="currentColor" />
  </svg>
);

function fileMenu(
  fileActions: DocumentEditorMenuOptions['fileActions'],
  { canDownloadAsWord, canExportAsPdf, onExportPdf }: FileExports,
) {
  const showPageSetup = fileActions?.includes('pageSetup') ?? true;
  const fileItems = [
    canDownloadAsWord && <Menu.Save key="save" />,
    canExportAsPdf && (
      <Menu.Submenu key="export" labelKey="toolbar.export" paths={DOWNLOAD_ICON}>
        {onExportPdf ? (
          <Menu.Row icon={<DownloadIcon />} onSelect={onExportPdf}>
            PDF (.pdf)
          </Menu.Row>
        ) : (
          <Menu.ExportPdf />
        )}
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
      <Menu.Entry entry={{ kind: 'item', slot: 'table.insert', picker: 'tableGrid' }} />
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

// Sans canDownloadAsWord, le raccourci d’enregistrement de l’éditeur téléchargerait quand même le .docx.
function blockSaveShortcut(event: React.KeyboardEvent) {
  if ((event.metaKey || event.ctrlKey) && !event.altKey && event.key.toLowerCase() === 's') {
    event.preventDefault();
    event.stopPropagation();
  }
}

// « Enregistrer » télécharge le fichier : il s’appelle Télécharger. Sans onExport, l’export PDF
// de l’éditeur échoue : son message renvoie vers onExport plutôt que vers un serveur Node.js.
const EDITOR_LANGUAGES = {
  fr: {
    i18n: {
      ...fr,
      toolbar: {
        ...fr.toolbar,
        save: 'Télécharger',
        exportPdfMissing: 'Pour exporter en PDF, passez une fonction onExport au composant DocumentEditor.',
      },
    },
    locale: 'fr-FR',
  },
  en: {
    i18n: {
      ...en,
      toolbar: {
        ...en.toolbar,
        save: 'Download',
        exportPdfMissing: 'To export as PDF, pass an onExport function to the DocumentEditor component.',
      },
    },
    locale: 'en-US',
  },
} as const;

const ERROR_MESSAGES = {
  fr: { save: 'Impossible d’enregistrer le document.', export: 'Impossible d’exporter le document.' },
  en: { save: 'Could not save the document.', export: 'Could not export the document.' },
} as const;

type DocumentAction = (document: ArrayBuffer) => void | Promise<void>;

// Passe le .docx à l’action, sans appel concurrent, et signale l’échec.
function useDocumentAction(editor: React.RefObject<DocxEditorRef | null>, action: DocumentAction | undefined) {
  const running = useRef(false);
  const [failed, setFailed] = useState(false);

  const run = async () => {
    if (!action || running.current) return;
    running.current = true;
    setFailed(false);

    try {
      const bytes = await editor.current?.save();
      if (bytes) await action(bytes);
    } catch {
      setFailed(true);
    } finally {
      running.current = false;
    }
  };

  return { run: action ? () => void run() : undefined, failed };
}

function failedAction(saveFailed: boolean, exportFailed: boolean) {
  if (saveFailed) return 'save';
  if (exportFailed) return 'export';
  return undefined;
}

export function DocumentEditorSurface({
  height,
  onSave,
  onExport,
  menu,
  title,
  colorMode,
  language = 'fr',
  document = 'blank',
  canDownloadAsWord = false,
  canExportAsPdf = false,
  ...options
}: DocumentEditorProps) {
  const themeMode = useColorMode();
  const editor = useRef<DocxEditorRef>(null);
  const saving = useDocumentAction(editor, onSave);
  const exporting = useDocumentAction(editor, onExport);
  const failure = failedAction(saving.failed, exporting.failed);

  return (
    <div
      className="alveole-document-editor"
      lang={language}
      data-color-mode={colorMode}
      style={{ display: 'flex', flexDirection: 'column', minWidth: 0, width: '100%', height }}
      onKeyDownCapture={canDownloadAsWord ? undefined : blockSaveShortcut}
    >
      {failure && <p role="alert">{ERROR_MESSAGES[language][failure]}</p>}
      <div style={{ flex: 1, minHeight: 0 }}>
        <DocxEditor
          {...options}
          ref={editor}
          document={document}
          colorMode={colorMode ?? themeMode}
          {...EDITOR_LANGUAGES[language]}
          title=""
          menu={editorMenu(menu, title, { canDownloadAsWord, canExportAsPdf, onExportPdf: exporting.run })}
          mode="edit"
          fontNotice={false}
          renderTitleBarRight={() => <DocumentEditorToolbar />}
          loadingIndicator={<DocumentEditorLoading language={language} />}
          onSave={saving.run}
        />
      </div>
    </div>
  );
}
