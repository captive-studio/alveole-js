import { useState } from 'react';
import { BottomSheet } from '../BottomSheet';
import { Button } from '../Button';
import { DocumentEditor } from './DocumentEditor';
import { useSampleDocument } from './DocumentEditor.demo.document';
import { DocumentEditorLoading } from './DocumentEditorLoading.web';

export { documentEditorStory as default } from './DocumentEditor.storyMeta';

export const PageEntiere = () => <DocumentEditor title="Document.docx" height="90dvh" />;

export const DansUneModale = () => {
  const [open, setOpen] = useState(false);

  return (
    <>
      <Button variant="primary" title="Ouvrir l’éditeur" onPress={() => setOpen(true)} />
      <BottomSheet open={open} setOpen={setOpen} points={[100]} title="Modifier le document Word">
        {open && <DocumentEditor title="Document.docx" height="100%" />}
      </BottomSheet>
    </>
  );
};

export const AvecUnDocument = () => {
  const document = useSampleDocument();

  return document ? (
    <DocumentEditor title="Exemple.docx" document={document} height="90dvh" />
  ) : (
    <DocumentEditorLoading height={240} />
  );
};

export const MenuPersonnalise = () => (
  <DocumentEditor title="Document.docx" menu={{ sections: ['file', 'format'], fileActions: ['pageSetup'] }} />
);

export const Export = () => (
  <DocumentEditor
    title="Document.docx"
    canDownloadAsWord
    canExportAsPdf
    onExport={document => {
      // Envoyez le .docx à votre service de conversion PDF.
      window.alert(`Export PDF de ${document.byteLength} octets`);
    }}
  />
);

export const EnAnglais = () => <DocumentEditor title="Document.docx" language="en" />;

export const Chargement = () => <DocumentEditorLoading height={240} />;

export * as Sources from './DocumentEditor.web.stories.sources';
