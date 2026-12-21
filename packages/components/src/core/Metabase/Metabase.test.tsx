import { renderNative, screen } from '@/__tests__/helpers/renderNative';
import { StyleSheet } from 'react-native';
import { Metabase } from './Metabase';

// Le module natif de la WebView n'existe pas sous Jest : une View garde ses props lisibles.
jest.mock('react-native-webview', () => {
  const { View } = jest.requireActual('react-native');
  return { __esModule: true, default: View };
});

test("construit l'URL d'embed avec ou sans slash final sur l'URL d'instance", async () => {
  await renderNative(<Metabase token="jeton" instanceUrl="https://metabase.exemple.test/" />);

  expect(screen.getByLabelText('Tableau de bord Metabase').props.source.uri).toBe(
    'https://metabase.exemple.test/embed/dashboard/jeton#bordered=true&titled=true',
  );
});

test('applique le style et le titre fournis', async () => {
  await renderNative(<Metabase source="https://exemple.test/dashboard" title="Ventes" style={{ height: 300 }} />);

  expect(StyleSheet.flatten(screen.getByLabelText('Ventes').props.style).height).toBe(300);
});
