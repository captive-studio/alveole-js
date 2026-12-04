// Entrée CommonJS volontaire : l’entrée ESM de @docx-editor.dev/react importe celle de
// @docx-editor.dev/core, dont l’await au niveau du module (HarfBuzz) casse le bundle web de Metro.
// Le `require` évite à chaque app consommatrice de forcer `isESMImport: false` dans sa config Metro.
const docxEditorReact: typeof import('@docx-editor.dev/react') = require('@docx-editor.dev/react');

export const { DocxEditor } = docxEditorReact;
