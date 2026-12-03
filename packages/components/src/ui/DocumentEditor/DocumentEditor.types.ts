import type { CSSProperties } from 'react';

export type DocumentEditorMenuSection = 'file' | 'format' | 'insert';

export type DocumentEditorFileAction = 'pageSetup';

export type DocumentEditorMenuOptions = {
  /** Rubriques à afficher, dans cet ordre. Par défaut : Fichier, Format et Insérer. */
  sections?: readonly DocumentEditorMenuSection[];
  /** Actions du menu Fichier. Utiliser [] pour masquer la rubrique. */
  fileActions?: readonly DocumentEditorFileAction[];
};

export type DocumentEditorProps = {
  /** Contenu du fichier .docx. Par défaut, ouvre un document vierge. */
  document?: ArrayBuffer | 'blank';
  /** Nom du fichier pour le téléchargement. */
  title?: string;
  /** Langue de l’interface et format régional. Par défaut, français. */
  language?: 'fr' | 'en';
  /** Hauteur de l’éditeur. Pour utiliser 100 %, son conteneur doit avoir une hauteur définie. */
  height?: CSSProperties['height'];
  /** Affiche le titre et la barre d’outils de l’éditeur. */
  chrome?: boolean;
  /** Masque le menu avec false ou personnalise ses rubriques et les actions du menu Fichier. */
  menu?: boolean | DocumentEditorMenuOptions;
  /** Par défaut, suit le thème Alvéole actif. */
  colorMode?: 'light' | 'dark' | 'system';
  /** Ajoute Télécharger (⌘/Ctrl+S) dans Fichier pour télécharger le .docx. Par défaut, false. */
  canDownloadAsWord?: boolean;
  /** Ajoute Exporter › PDF dans Fichier. Par défaut, false. */
  canExportAsPdf?: boolean;
  /** Lancée au clic sur Exporter › PDF, avec le .docx. Fait l’export PDF (côté serveur ou navigateur). */
  onExport?: (document: ArrayBuffer) => void | Promise<void>;
  /** Avec `canDownloadAsWord`, reçoit le .docx via Télécharger au lieu de le télécharger. */
  onSave?: (document: ArrayBuffer) => void | Promise<void>;
};
