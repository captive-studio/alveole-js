import { useTheme } from '@alveole/theme';
import { Box } from '../../core/Box';
import type { Story } from '../../type/Story';
import { KeybindingHint } from './KeybindingHint';
import { useStyles } from './KeybindingHint.styles';

export default {
  title: 'KeybindingHint',
  tags: ['ui'],
  experimental: true,
  description:
    'Raccourci clavier affiché dans une touche, repris de Primer. `Mod` vaut ⌘ sur Mac et Ctrl ailleurs : « Mod+k » se lit « ⌘K » ou « Ctrl+K ».',
  component: KeybindingHint,
  styleFn: useStyles,
} satisfies Story;

export const Default = () => (
  <Box display="flex" flexDirection="row" gap="1W" style={{ alignItems: 'center' }}>
    <KeybindingHint keys="Mod+k" />
    <KeybindingHint keys="Shift+Enter" />
    <KeybindingHint keys="Escape" />
  </Box>
);

export const OnEmphasis = () => {
  const { color, spacing } = useTheme();

  return (
    <Box
      style={{
        alignSelf: 'flex-start',
        padding: spacing('1W'),
        backgroundColor: color.light.background['action-high-primary'],
      }}
    >
      <KeybindingHint keys="Mod+k" variant="onEmphasis" />
    </Box>
  );
};

export * as Sources from './KeybindingHint.stories.sources';
