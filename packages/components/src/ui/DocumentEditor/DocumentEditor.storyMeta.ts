import type { Story } from '../../type';
import { DocumentEditor } from './DocumentEditor';

export const documentEditorStory = {
  title: 'DocumentEditor',
  tags: ['ui'],
  experimental: true,
  webOnly: true,
  shortDescription: 'Éditeur de documents Word (.docx) avec menu, téléchargement et export PDF. Web uniquement.',
  description: [
    'Éditeur Word (.docx). Passez un fichier avec `document`, sinon l’éditeur ouvre un document vierge (exemple **AvecUnDocument**).',
    'L’interface est en français. `language="en"` l’affiche en anglais (exemple **EnAnglais**).',
    '**Menu**',
    [
      '- Par défaut : Fichier (Mise en page), Format et Insérer.',
      '- `menu.sections` choisit les rubriques et leur ordre : `file`, `format`, `insert`.',
      "- `menu.fileActions` : `['pageSetup']` garde seulement Mise en page dans Fichier, `[]` masque Fichier.",
      '- `menu={false}` masque le menu. Exemple : **MenuPersonnalise**.',
    ].join('\n'),
    '**Export**',
    [
      '- `canDownloadAsWord` ajoute Télécharger (⌘/Ctrl+S) dans Fichier pour télécharger le .docx. Avec `onSave`, le fichier est passé à `onSave` au lieu d’être téléchargé.',
      '- `canExportAsPdf` ajoute Exporter › PDF dans Fichier. Au clic, `onExport` reçoit le .docx et produit le PDF, côté serveur ou navigateur. Sans `onExport`, un message demande de l’implémenter.',
      '- Exemple : **Export**.',
    ].join('\n'),
  ].join('\n\n'),
  component: DocumentEditor,
  styleFn: () => ({}),
} satisfies Story;
