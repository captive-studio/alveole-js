import { useTheme } from '@alveole/theme';
import { Asset } from 'expo-asset';
import { Typography } from '../../core/Typography';
import type { DocumentEditorProps } from './DocumentEditor.types';

const loaderUri = Asset.fromModule(require('./assets/document-loader.svg')).uri;

type DocumentEditorLoadingProps = Pick<DocumentEditorProps, 'height' | 'language'>;

export function DocumentEditorLoading({ height, language = 'fr' }: DocumentEditorLoadingProps) {
  const { color, text } = useTheme();

  return (
    <div
      lang={language}
      role="status"
      style={{ display: 'grid', alignContent: 'center', justifyItems: 'center', gap: 8, width: '100%', height }}
    >
      <img src={loaderUri} alt="" width={120} height={120} />
      <Typography style={{ ...text['Corps de texte'].SM.Regular, color: color.light.text['mention-grey'] }}>
        {language === 'en' ? 'Loading the document...' : 'Chargement du document...'}
      </Typography>
    </div>
  );
}
