import { A, Box, Divider, Header, LucideIcon, SidebarGroup, SidebarItem, Typography } from '@alveole/components';
import { makeStyles, useTheme } from '@alveole/theme';
import { usePathname } from 'expo-router';
import React from 'react';
import { Platform, Pressable, ScrollView, useWindowDimensions } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import type { UIKitColumnGroup } from './UIKitColumn';

export type UIKitTopBarItem = {
  key: string;
  label: string;
  /** Typé depuis `A` pour ne pas dépendre d'expo-router ici. */
  href: React.ComponentProps<typeof A>['href'];
};

export type UIKitTopBarProps = {
  activeKey: string;
  items: UIKitTopBarItem[];
  logo?: React.ReactNode;
  /**
   * Niveau 2 de la rubrique courante. Sur desktop il est rendu par la colonne ; sous 992px
   * la colonne se replie et son contenu descend ici, pour que le menu de la barre reste la
   * seule commande de navigation. Voir docs/adr/0007.
   */
  columnGroups?: UIKitColumnGroup[];
  /** Rendue avant les rubriques sur desktop, en tete du menu sur mobile. */
  search?: React.ReactNode;
  /** Rendues après les rubriques sur desktop, à côté du bouton de menu sur mobile. */
  actions?: React.ReactNode;
};

type NavItemProps = Omit<UIKitTopBarItem, 'key'> & {
  current: boolean;
  block?: boolean;
};

const useNavItemStyles = makeStyles(({ color, radius, spacingValue, text }) => {
  const activeLabelTypography = text['Corps de texte'].MD.Medium;

  return {
    container: {
      height: 32,
      paddingLeft: spacingValue('3V'),
      paddingRight: spacingValue('3V'),
      borderRadius: radius('md'),
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'center',
      transitionProperty: 'background-color',
      transitionDuration: '0.12s',
      transitionTimingFunction: 'ease-out',
    },
    containerHover: {
      backgroundColor: color.light.background['transparent-hover'],
    },
    label: {
      ...text['Corps de texte'].MD.Regular,
      color: color.light.text['mention-grey'],
    },
    labelCurrent: {
      ...activeLabelTypography,
      color: color.light.text['title-grey'],
    },
    // Copie invisible du libellé actif : elle réserve la largeur que prendra l'item
    // une fois courant, sinon toute la barre se décale au changement de page. Repris de
    // UnderlineTabbedInterface, chez Primer.
    labelGhost: {
      ...activeLabelTypography,
      height: 0,
      overflow: 'hidden',
    },
  };
});

/**
 * Item de navigation de la barre : aucun remplissage à l'état courant, qui se signale
 * par le contraste et la graisse seuls. Le fond neutre est réservé au survol.
 *
 * Bâti sur `A` pour obtenir une vraie ancre : clic milieu, ouverture en nouvel onglet et
 * aperçu de la cible dans la barre d'état ne s'obtiennent pas avec un `Pressable` seul.
 */
const NavItem = ({ label, href, current, block = false }: NavItemProps) => {
  const styles = useNavItemStyles();

  return (
    <A
      href={href}
      direction="replace"
      ariaCurrent={current ? 'page' : undefined}
      style={{ ...styles.container, alignItems: block ? 'flex-start' : 'center' }}
      backgroundColor={{ hover: styles.containerHover.backgroundColor }}
    >
      <Typography style={current ? styles.labelCurrent : styles.label}>{label}</Typography>
      <Box aria-hidden>
        <Typography style={styles.labelGhost}>{label}</Typography>
      </Box>
    </A>
  );
};

const MobileMenuItems = ({
  activeKey,
  items,
  columnGroups,
  search,
}: Required<Omit<UIKitTopBarProps, 'logo' | 'actions'>>) => (
  <>
    {search}
    {items.map(({ key, ...item }) => (
      <NavItem key={key} {...item} current={activeKey === key} block />
    ))}
    {columnGroups.length > 0 && <Divider />}
    {columnGroups.map(group => (
      <SidebarGroup key={group.title} title={group.title}>
        {group.items.map(item => (
          <SidebarItem key={item.key} title={item.title} href={item.href} />
        ))}
      </SidebarGroup>
    ))}
  </>
);

const BoutonMenu = ({ open, onPress }: { open: boolean; onPress: () => void }) => {
  const { color } = useTheme();

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={open ? 'Fermer le menu' : 'Ouvrir le menu'}
      accessibilityState={{ expanded: open }}
      onPress={onPress}
      style={{ padding: 8 }}
    >
      <LucideIcon name={open ? 'X' : 'Menu'} size="md" color={color.light.text['title-grey']} />
    </Pressable>
  );
};

/** La barre mobile garde sa commande visible et fait défiler le menu sous celle-ci. */
const BarreMobile = ({ activeKey, items, columnGroups, logo, search, actions }: Required<UIKitTopBarProps>) => {
  const { color, spacingValue } = useTheme();
  const { height } = useWindowDimensions();
  const { top, bottom } = useSafeAreaInsets();
  const [barHeight, setBarHeight] = React.useState(0);
  const [menuOpen, setMenuOpen] = React.useState(false);
  const toggleMenu = () => setMenuOpen(open => !open);
  // En natif, le menu remplit le bas de l'écran, zone de l'indicateur d'accueil comprise.
  const menuHeight = Math.max(0, height - top - barHeight - (Platform.OS === 'web' ? bottom : 0));

  const header = (
    <Header
      logo={logo}
      right={
        <Box style={{ flexDirection: 'row', alignItems: 'center' }}>
          {actions}
          <BoutonMenu open={menuOpen} onPress={toggleMenu} />
        </Box>
      }
    />
  );

  return (
    <>
      <Box
        style={{ position: Platform.OS === 'web' ? 'sticky' : 'relative', top: 0, zIndex: 100, flexShrink: 0 }}
        onLayout={event => setBarHeight(event.nativeEvent.layout.height)}
      >
        {header}
      </Box>
      {menuOpen && (
        <Box
          style={{
            position: Platform.OS === 'web' ? 'sticky' : 'relative',
            top: Platform.OS === 'web' ? 64 : 0,
            left: 0,
            right: 0,
            zIndex: 99,
            backgroundColor: color.light.background['default-grey'],
            borderBottomWidth: 1,
            borderBottomColor: color.light.border['default-grey'],
            flexShrink: 0,
          }}
        >
          <ScrollView
            style={{ ...(Platform.OS === 'web' ? { maxHeight: menuHeight } : { height: menuHeight }), flexGrow: 0 }}
            contentContainerStyle={{ padding: spacingValue('2W'), gap: spacingValue('1W') }}
            keyboardShouldPersistTaps="handled"
          >
            <MobileMenuItems activeKey={activeKey} items={items} columnGroups={columnGroups} search={search} />
          </ScrollView>
        </Box>
      )}
    </>
  );
};

export const UIKitTopBar = ({
  activeKey,
  items,
  columnGroups = [],
  logo = null,
  search = null,
  actions = null,
}: UIKitTopBarProps) => {
  const { isVariant } = useTheme();
  const pathname = usePathname();

  if (isVariant('mobile')) {
    // Toute nouvelle fiche repart avec un menu fermé, y compris dans la même rubrique.
    return (
      <BarreMobile
        key={pathname}
        activeKey={activeKey}
        items={items}
        columnGroups={columnGroups}
        logo={logo}
        search={search}
        actions={actions}
      />
    );
  }

  const right = (
    <Box display="flex" flexDirection="row" flexWrap="wrap" gap="1W" style={{ alignItems: 'center' }}>
      {search}
      {items.map(({ key, ...item }) => (
        <NavItem key={key} {...item} current={activeKey === key} />
      ))}
      {actions}
    </Box>
  );

  return <Header logo={logo} title="Alveole UI Kit" right={right} />;
};
