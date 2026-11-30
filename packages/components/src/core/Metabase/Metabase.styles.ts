import { makeStyles } from '@alveole/theme';
import { Platform } from 'react-native';

export const useStyles = makeStyles(({ radius }) => ({
  metabase: {
    height: Platform.OS === 'web' ? '100%' : 600,
    width: '100%',
    flex: 1,
    // eslint-disable-next-line no-restricted-syntax -- Le contenu Metabase intégré reste clair quel que soit le mode.
    backgroundColor: '#ffffff',
    borderRadius: radius('lg'),
    boxSizing: 'border-box',
  },
}));
