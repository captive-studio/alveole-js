import { useEffect, useState, type ComponentType } from 'react';
import type { DocumentEditorProps } from './DocumentEditor.types';
import { DocumentEditorLoading } from './DocumentEditorLoading.web';

export function DocumentEditor({ height = 600, language = 'fr', ...props }: DocumentEditorProps) {
  const [Surface, setSurface] = useState<ComponentType<DocumentEditorProps>>();
  const [loadError, setLoadError] = useState(false);

  useEffect(() => {
    let active = true;
    void import('./DocumentEditorSurface.web').then(
      ({ DocumentEditorSurface }) => {
        if (active) setSurface(() => DocumentEditorSurface);
      },
      () => {
        if (active) setLoadError(true);
      },
    );

    return () => {
      active = false;
    };
  }, []);

  if (Surface) return <Surface {...props} height={height} language={language} />;

  if (!loadError) return <DocumentEditorLoading height={height} language={language} />;

  return (
    <div lang={language} style={{ width: '100%', height }} role="alert">
      {language === 'en' ? 'Could not load the editor.' : 'Impossible de charger l’éditeur.'}
    </div>
  );
}
