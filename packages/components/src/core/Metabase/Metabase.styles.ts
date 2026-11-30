import { Colors, makeStyles } from '@alveole/theme';
import { Platform } from 'react-native';

export const useStyles = makeStyles(({ radius }) => ({
  metabase: {
    height: Platform.OS === 'web' ? '100%' : 600,
    width: '100%',
    flex: 1,
    // Blanc voulu : le contenu Metabase intégré reste clair quel que soit le mode.
    backgroundColor: Colors.Neutre['1000'],
    borderRadius: radius('lg'),
    boxSizing: 'border-box',
  },
}));
