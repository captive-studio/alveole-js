import { useTheme } from '@alveole/theme';
import { usePathname } from 'expo-router';
import React from 'react';
import { Pressable } from 'react-native';
import { View } from 'tamagui';
import { A, AProps } from '../../core/A';
import { useAnimer } from '../../core/animation/animer';
import { Box } from '../../core/Box';
import { fondAuSurvol } from '../../core/styleTamagui/fondAuSurvol';
import { Typography } from '../../core/Typography';
import { Counter, CounterProps } from '../Counter';
import { Leading, LeadingSlot } from '../Leading';
import { useStyles } from './Sidebar.styles';

type SidebarItemCompteur = {
  counter?: number;
  counterVariant?: CounterProps['variant'];
};

export type SidebarItemNavigable = SidebarItemCompteur & {
  pressable?: undefined;
  title: string;
  leading?: Leading;
  href: AProps['href'];
  direction?: AProps['direction'];
  routeName?: string;
};

export type SidebarItemPressable = SidebarItemCompteur & {
  pressable: true;
  title: string;
  leading?: Leading;
  onPress: () => void;
  /**
   * Marque l'item comme courant. Un item pressable ne mene a aucune URL : sa selection ne peut
   * pas se deduire de la route, c'est au parent de la dire.
   */
  selected?: boolean;
};

export type SidebarItemProps = SidebarItemNavigable | SidebarItemPressable;

// Un item mène quelque part ou déclenche quelque chose : dans un cas c'est un lien, dans
// l'autre un bouton. Ce choix ne dépend pas de la mise en page, et les variantes desktop et
// mobile le refaisaient chacune de leur côté, avec le même code.
const SidebarItemEnveloppe = ({
  item,
  isCurrentPage,
  children,
}: React.PropsWithChildren<{ item: SidebarItemProps; isCurrentPage: boolean }>) =>
  item.pressable ? (
    <Pressable accessibilityRole="button" aria-current={isCurrentPage ? 'page' : undefined} onPress={item.onPress}>
      {children}
    </Pressable>
  ) : (
    // L'état courant se signalait par le fond, la graisse et le filet bleu : trois indices
    // visuels et aucun sémantique. Sans `aria-current`, un lecteur d'écran annonce la page
    // affichée comme un lien de navigation ordinaire.
    <A href={item.href} direction={item.direction} ariaCurrent={isCurrentPage ? 'page' : undefined}>
      {children}
    </A>
  );

const useEstPageCourante = (item: SidebarItemProps) => {
  const pathname = usePathname();
  return item.pressable ? !!item.selected : pathname === item.href;
};

// Toujours monte, pour pouvoir animer son apparition : le trait grandit depuis le centre de la
// ligne quand elle devient courante, et se replie quand elle cesse de l'etre.
const IndicateurPageCourante = ({ visible }: { visible: boolean }) => {
  const styles = useStyles();
  const animer = useAnimer();
  return (
    <Box tag="sidebar-item-indicator" style={styles.sidebarItemSelectedIndicator} pointerEvents="none">
      <View
        style={styles.sidebarItemSelectedIndicatorContent}
        // Le trait reste monte pour s'animer : seul cet identifiant dit, en test, s'il est affiche.
        testID={visible ? 'filet-courant' : 'filet-masque'}
        scaleY={visible ? 1 : 0}
        opacity={visible ? 1 : 0}
        {...animer('base')}
      />
    </Box>
  );
};

// Un compteur à zéro ne compte rien : on ne l'affiche pas.
const CompteurDItem = ({ counter, counterVariant = 'default' }: SidebarItemCompteur) =>
  counter != null && counter > 0 ? (
    <Box mt="auto" mb="auto">
      <Counter variant={counterVariant} count={counter} />
    </Box>
  ) : null;

const SidebarItemDesktop = (props: SidebarItemProps) => {
  const { title, leading } = props;

  const styles = useStyles();
  const isCurrentPage = useEstPageCourante(props);

  const { forme, fond } = fondAuSurvol(
    isCurrentPage ? styles.sidebarItemSelectedDesktop : {},
    styles.sidebarItemHover.backgroundColor,
  );
  const titleStyleSelected = isCurrentPage ? styles.sidebarItemTitleSelectedDesktop : {};

  return (
    <SidebarItemEnveloppe item={props} isCurrentPage={isCurrentPage}>
      <Box style={styles.sidebarItemContainerDesktop}>
        <IndicateurPageCourante visible={isCurrentPage} />
        <Box
          tag="sidebar-item"
          style={{ ...styles.sidebarItemDesktop, ...forme }}
          // La ligne courante se survole comme ses voisines : elle est un lien au même titre, et
          // lui réserver une teinte propre n'ajoutait qu'un cas particulier. Son fond de repos
          // étant plus sombre, le survol commun l'éclaircit - la direction que prend Primer.
          backgroundColor={fond}
        >
          {/* 16px et non 24 : c'est l'icône qui fixerait la hauteur de la ligne, et une icône de
            24 rendrait l'item à 36px là où la maquette le veut à 32. */}
          <LeadingSlot contenu={leading} apparence={{ size: 'sm' }} />
          {/* Le titre prend la place restante et se tronque avant le compteur ; aligné à gauche car un
            item pressable est un <button>, qui centre son texte. */}
          <Typography
            style={{ ...styles.sidebarItemTitleDesktop, ...titleStyleSelected, flex: 1, textAlign: 'left' }}
            numberOfLines={1}
          >
            {title}
          </Typography>
          <CompteurDItem {...props} />
        </Box>
      </Box>
    </SidebarItemEnveloppe>
  );
};

const SidebarItemMobile = (props: SidebarItemProps) => {
  const { title, leading } = props;

  const styles = useStyles();
  const isCurrentPage = useEstPageCourante(props);

  const { forme, fond } = fondAuSurvol(
    isCurrentPage ? styles.sidebarItemSelectedMobile : {},
    styles.sidebarItemHover.backgroundColor,
  );
  // Comme le fond, la couleur du titre courant porte repos et survol sur sa seule prop.
  const { color: couleurDuTitre, ...titre } = {
    ...styles.sidebarItemTitleMobile,
    ...(isCurrentPage ? styles.sidebarItemTitleSelectedMobile : {}),
  };
  const couleurAuSurvol = isCurrentPage ? styles.sidebarItemTitleCurrentHoverMobile.color : undefined;

  return (
    <SidebarItemEnveloppe item={props} isCurrentPage={isCurrentPage}>
      <Box>
        <IndicateurPageCourante visible={isCurrentPage} />
        <Box tag="sidebar-item" style={{ ...styles.sidebarItemMobile, ...forme }} backgroundColor={fond}>
          <LeadingSlot
            contenu={leading}
            apparence={{
              size: 'md',
              color: isCurrentPage
                ? styles.sidebarItemTitleSelectedMobile.color
                : styles.sidebarItemTitleSelectedMobile.stroke,
            }}
          />
          <Typography
            style={{ ...titre, flex: 1, textAlign: 'left' }}
            color={{ default: couleurDuTitre, hover: couleurAuSurvol }}
            numberOfLines={1}
          >
            {title}
          </Typography>
          <CompteurDItem {...props} />
        </Box>
      </Box>
    </SidebarItemEnveloppe>
  );
};

export const SidebarItem = (props: SidebarItemProps) => {
  const { isVariant } = useTheme();
  const mobileOrTablet = React.useMemo(() => isVariant('mobile') || isVariant('tablet'), [isVariant]);
  return mobileOrTablet ? <SidebarItemMobile {...props} /> : <SidebarItemDesktop {...props} />;
};
