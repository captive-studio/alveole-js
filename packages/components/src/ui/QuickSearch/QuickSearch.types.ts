import type { StyleProp, ViewStyle } from 'react-native';
import type { IconProps } from '../LucideIcon';

export type QuickSearchResult = {
  key: string;
  title: string;
  description?: string;
  icon: IconProps['name'];
};

export type QuickSearchProps<R extends QuickSearchResult> = {
  /** La saisie : l'appelant la tient, et en tire les resultats (requete, filtre, delai). */
  value: string;
  onChangeText: (value: string) => void;
  results: R[];
  onSelect: (result: R) => void;
  label?: string;
  placeholder?: string;
  /** Affiche quand la saisie ne donne rien ; tant que `loading`, rien n'est affiche. */
  emptyLabel?: string;
  loading?: boolean;
  /** Le champ ferme suit un SidebarItem ; hors d'une Sidebar, l'appelant reprend ses marges. */
  style?: StyleProp<ViewStyle>;
};
