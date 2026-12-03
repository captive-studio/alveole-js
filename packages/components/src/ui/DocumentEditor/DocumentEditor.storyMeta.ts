import type { Story } from '../../type';
import { DocumentEditor } from './DocumentEditor';

export const documentEditorStory = {
  title: 'DocumentEditor',
  tags: ['ui'],
  experimental: true,
  webOnly: true,
  description: [
    'Éditeur Word (.docx). Passez un fichier avec `document`, sinon l’éditeur ouvre un document vierge.',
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
      '- `canExportAsWord` ajoute Enregistrer (⌘/Ctrl+S) dans Fichier pour télécharger le .docx. Avec `onSave`, le fichier est passé à `onSave` au lieu d’être téléchargé.',
      '- `canExportAsPdf` ajoute Exporter en PDF dans Fichier.',
      '- Exemple : **Export**.',
    ].join('\n'),
  ].join('\n\n'),
  component: DocumentEditor,
  styleFn: () => ({}),
} satisfies Story;
