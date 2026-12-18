import { View } from 'tamagui';
import { useAnimer } from '../../core/animation/animer';
import { useStyles } from './Tabs.styles';

/** Le souligne de l'onglet actif, un seul pour toute la barre : il glisse d'un onglet a l'autre. */
export const TabsSouligne = ({ position }: { position?: { x: number; width: number } }) => {
  const styles = useStyles();
  const animer = useAnimer();
  if (!position) return null;
  return (
    <View pointerEvents="none" style={styles.indicateur} x={position.x} width={position.width} {...animer('base')} />
  );
};
