import WebView from 'react-native-webview';
import { aplatirStyle } from '../styleTamagui/aplatirStyle';
import { MetabaseProps } from './Metabase.props';
import { useStyles } from './Metabase.styles';

export const Metabase = (props: MetabaseProps) => {
  const styles = useStyles();
  const { style } = props;
  const title = props.title ?? 'Tableau de bord Metabase';
  const metabaseStyle = { ...styles.metabase, ...aplatirStyle(style) };

  if ('source' in props && props.source) {
    return <WebView source={{ uri: props.source }} style={metabaseStyle} accessibilityLabel={title} />;
  }

  if ('token' in props && 'instanceUrl' in props) {
    const { token, instanceUrl } = props;

    const embedUrl = `${instanceUrl.replace(/\/+$/, '')}/embed/dashboard/${encodeURIComponent(token)}#bordered=true&titled=true`;
    return <WebView source={{ uri: embedUrl }} style={metabaseStyle} accessibilityLabel={title} />;
  }

  return null;
};
