import { tamaguiTestConfig } from '@/__tests__/helpers/tamaguiTestConfig';
import { toast } from '@tamagui/toast';
import { act, render, screen } from '@testing-library/react';
import { Pressable, Text } from 'react-native';
import { useToast } from '../../ui/Toast';
import { Box } from '../Box';
import { AlveoleProvider } from './AlveoleProvider';

afterEach(() => {
  toast.dismiss();
});

function Declencheur() {
  const toast = useToast();
  return (
    <Pressable accessibilityRole="button" onPress={() => toast.present('Enregistré')}>
      <Text>Notifier</Text>
    </Pressable>
  );
}

// La pile se monte seule, sans le wrapper de test : c'est son contrat.
test.each([true, false])('monte la pile obligatoire (keyboardProvider=%s)', async keyboardProvider => {
  render(
    <AlveoleProvider tamaguiConfig={tamaguiTestConfig} loader={false} staticCSS keyboardProvider={keyboardProvider}>
      <Declencheur />
    </AlveoleProvider>,
  );

  await act(async () => screen.getByRole('button', { name: 'Notifier' }).click());

  expect(await screen.findByText('Enregistré')).toBeTruthy();
});

test('surcharge un rayon du theme, que Box suit', () => {
  render(
    <AlveoleProvider tamaguiConfig={tamaguiTestConfig} loader={false} radius={{ md: 12 }}>
      <Box testID="box" borderRadius="md" />
    </AlveoleProvider>,
  );

  const css = Array.from(document.querySelectorAll('style'), style => style.textContent).join('\n');
  expect(css).toContain('--radius-md: 12px;');
  expect(css).toContain('--radius-lg: 10px;');
  // Tamagui hache la valeur dans le nom de classe : seule la regle emise la porte en clair.
  const regles = Array.from(document.styleSheets).flatMap(sheet => Array.from(sheet.cssRules, regle => regle.cssText));
  const classe = Array.from(screen.getByTestId('box').classList).find(nom => nom.startsWith('_br-'));
  expect(regles.find(regle => regle.includes(`${classe}`))).toContain('var(--radius-md)');
});
