import { render, screen } from '@testing-library/react-native';
import { Text } from 'react-native';

// Le projet natif simule le theme : la surcharge se verifie sur le vrai provider.
const { ThemeProvider, useTheme } = jest.requireActual<typeof import('@alveole/theme')>('@alveole/theme');

const Rayons = () => {
  const { radius } = useTheme();

  return <Text>{`${radius('md')} ${radius('lg')}`}</Text>;
};

// En natif il n'y a pas de variable CSS : la valeur surchargee sort directement de `radius`.
test('surcharge un rayon et garde les autres', async () => {
  await render(
    <ThemeProvider loader={false} radius={{ md: 12 }}>
      <Rayons />
    </ThemeProvider>,
  );

  expect(screen.getByText('12 10')).toBeTruthy();
});
