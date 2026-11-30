import { useTheme } from '@alveole/theme';
import { View } from 'react-native';
import { Story } from '../../type';
import { Button } from '../../ui/Button';
import { Tag } from '../../ui/Tag';
import { Box } from '../Box';
import { Typography } from '../Typography';
import { AlveoleProvider } from './AlveoleProvider';

export default {
  title: 'AlveoleProvider',
  tags: ['core'],
  experimental: true,
  webOnly: true,
  description:
    "Monte la pile Alveole. La prop `colorMode` choisit le mode de couleur : `light` (défaut), `dark`, ou `system` pour suivre l'appareil. Web uniquement.",
  component: AlveoleProvider,
  styleFn: () => ({}),
} satisfies Story;

const Apercu = ({ mode }: { mode: 'light' | 'dark' }) => {
  const { color, spacing, radius } = useTheme();

  return (
    // `data-color-mode` sur un élément change le mode de son seul sous-arbre : c'est ce que
    // `colorMode` pose sur <html> pour toute l'application.
    <Box
      data-color-mode={mode}
      style={{
        flex: 1,
        gap: spacing('2W'),
        padding: spacing('3W'),
        borderRadius: radius('lg'),
        borderWidth: 1,
        borderColor: color.light.border['default-grey'],
        backgroundColor: color.light.background['default-grey'],
      }}
    >
      <Typography style={{ color: color.light.text['title-grey'] }}>colorMode={`"${mode}"`}</Typography>
      <Typography style={{ color: color.light.text['mention-grey'] }}>
        Les composants lisent les mêmes jetons.
      </Typography>
      <View style={{ flexDirection: 'row', gap: spacing('1W') }}>
        <Button variant="primary" title="Valider" />
        <Button variant="secondary" title="Annuler" />
      </View>
      <View style={{ flexDirection: 'row', gap: spacing('1W') }}>
        <Tag size="sm">Tag</Tag>
        <Tag size="md">Autre tag</Tag>
      </View>
    </Box>
  );
};

/** `<AlveoleProvider tamaguiConfig={config} colorMode="system">` : clair à gauche, sombre à droite. */
export const ModeDeCouleur = () => {
  const { spacing } = useTheme();

  return (
    <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: spacing('2W') }}>
      <Apercu mode="light" />
      <Apercu mode="dark" />
    </View>
  );
};

export * as Sources from './AlveoleProvider.stories.sources';
