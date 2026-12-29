import { renderWeb, screen } from '../../../__tests__/helpers/renderWeb';
import { DocumentViewer } from './DocumentViewer';

test.each(['image', 'pdf'] as const)(
  'garde le cadre et le contenu enfant pendant le chargement du document %s',
  type => {
    const { container } = renderWeb(
      <DocumentViewer title="Justificatifs" type={type}>
        <span>Formulaire</span>
      </DocumentViewer>,
    );

    expect(screen.getByText('Justificatifs')).toBeTruthy();
    expect(screen.getByText('Formulaire')).toBeTruthy();
    expect(container.querySelector(`document-viewer-${type}`)).toBeNull();
  },
);
