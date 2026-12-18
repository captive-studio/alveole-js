import { focusRingProps } from '@alveole/theme';
import { LayoutChangeEvent } from 'react-native';
import { Tabs as TamaguiTabs, TabsTabProps as TamaguiTabsTabProps, View } from 'tamagui';
import { useAnimer } from '../../core/animation/animer';
import { Box } from '../../core/Box';
import { Typography } from '../../core/Typography';
import { Counter } from '../Counter';
import { Leading, LeadingSlot } from '../Leading';
import { apparenceDeLOnglet, EtatDeLOnglet } from './Tabs.apparence';
import { useStyles } from './Tabs.styles';

export type TabsTabProps = {
  value: string;
  label: string;
  leading?: Leading;
  counter?: number;
  etat: EtatDeLOnglet;
  disabled: boolean;
  onHover: (value: string | null) => void;
  onInteraction: TamaguiTabsTabProps['onInteraction'];
  onLayout: (value: string, event: LayoutChangeEvent) => void;
};

export const TabsTab = (props: TabsTabProps) => {
  const { value, label, leading, counter, etat, disabled, onHover, onInteraction, onLayout } = props;
  const styles = useStyles();
  const { onglet, enveloppe, icone } = apparenceDeLOnglet(styles, etat);

  return (
    <TamaguiTabs.Tab
      unstyled
      onMouseEnter={() => onHover(value)}
      onMouseLeave={() => onHover(null)}
      onInteraction={onInteraction}
      onLayout={event => onLayout(value, event)}
      value={value}
      disabled={disabled}
      style={onglet}
      // La bague de focus vient du CSS du theme, pose sur `:focus-visible`. Le state React qui
      // vivait ici la montrait aussi au clic a la souris.
      {...focusRingProps()}
    >
      <Box style={enveloppe}>
        <LeadingSlot contenu={leading} apparence={{ size: 'sm', color: 'currentColor', style: icone }} />
        <LibelleDeLOnglet label={label} actif={etat.actif} />
        {counter !== undefined && counter > 0 && (
          <Counter variant={etat.actif ? 'primary' : 'default'} count={counter} />
        )}
      </Box>
    </TamaguiTabs.Tab>
  );
};

// Geist est chargee en fichiers statiques : le gras ne s'interpole pas. Les deux graisses sont
// donc superposees et l'on passe de l'une a l'autre en fondu. Le gras, dans le flux, fixe la
// largeur de l'onglet : elle ne saute plus a l'activation, ni les onglets voisins avec elle.
// La copie normale est masquee aux lecteurs d'ecran, pour que le libelle ne soit lu qu'une fois.
const LibelleDeLOnglet = ({ label, actif }: { label: string; actif: boolean }) => {
  const styles = useStyles();
  const animer = useAnimer();
  return (
    <View position="relative">
      <View opacity={actif ? 1 : 0} {...animer('fast')}>
        <Typography style={apparenceDeLOnglet(styles, { actif: true, survole: false }).libelle}>{label}</Typography>
      </View>
      <View aria-hidden style={styles.libelleSuperpose} opacity={actif ? 0 : 1} {...animer('fast')}>
        <Typography style={apparenceDeLOnglet(styles, { actif: false, survole: false }).libelle}>{label}</Typography>
      </View>
    </View>
  );
};
