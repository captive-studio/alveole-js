import { useState } from 'react';
import { Typography } from '../../core/Typography';
import { Story } from '../../type';
import { ActionMenu } from '../ActionMenu';
import { Avatar } from '../Avatar';
import { Button } from '../Button';
import { Sidebar } from './Sidebar';
import { useStyles } from './Sidebar.styles';
import { SidebarDivider } from './SidebarDivider';
import { SidebarGroup } from './SidebarGroup';
import { SidebarItem } from './SidebarItem';
import { useSidebar } from './useSidebar';

export default {
  title: 'Sidebar',
  tags: ['ui'],
  experimental: false,
  webOnly: true,
  figmaURL: 'https://www.figma.com/design/xJz8Z6vfrnZPKTtRbuT2W8/Alveole---Composants?node-id=1328-725',
  description:
    "SideNav est un composant de navigation primaire qui permet d'accéder aux principales sections d'une application. Navigation coté droit, se transformant en menu burger sur mobile. Uitliser `<SidebarItem>` et `<SidebarGroup>`.",
  shortDescription:
    'Navigation primaire latérale. Se transforme en menu burger sur mobile. À utiliser avec SidebarItem et SidebarGroup.',
  component: Sidebar,
  styleFn: useStyles,
} satisfies Story;

// Les items pressables ne menent a aucune URL : la story garde l'item courant et le donne a
// chacun, pour qu'un clic le selectionne comme une navigation le ferait.
const useItemCourant = (initial: string) => {
  const [courant, setCourant] = useState(initial);
  return (title: string) => ({ title, selected: courant === title, onPress: () => setCourant(title) });
};

export const ExampleUsage = () => {
  const controller = useSidebar();
  const item = useItemCourant('Item 1');

  return (
    <Sidebar
      controller={controller}
      logo={
        <Typography fontSize={16} style={{ fontWeight: '700' }}>
          Mon Application
        </Typography>
      }
      footer={<SidebarItem pressable leading="LogOut" title="Se déconnecter" onPress={console.log} />}
    >
      <SidebarItem pressable {...item('Item 1')} />
      <SidebarItem pressable {...item('Item 2')} counter={3} />
      <SidebarItem pressable {...item('Item 3')} counter={5} counterVariant="primary" />
      <SidebarItem pressable {...item('Item 4')} counter={2} counterVariant="warning" />

      <SidebarGroup title="Groupe">
        <SidebarItem pressable {...item('Item group 1')} />
        <SidebarItem pressable {...item('Item group 2')} />
      </SidebarGroup>
    </Sidebar>
  );
};

// Faute de logo publie pour Alveole, une forme generee tient lieu de logo.
const organisations = [
  { nom: 'Alveole', logo: 'https://api.dicebear.com/9.x/shapes/png?seed=Alveole&size=64' },
  { nom: 'Captive', logo: 'https://www.google.com/s2/favicons?domain=captive.fr&sz=64' },
  { nom: 'Bonne Gueule', logo: 'https://www.google.com/s2/favicons?domain=bonnegueule.fr&sz=64' },
];

const LogoDOrganisation = ({ nom }: { nom: string }) => (
  <Avatar size="xs" carre src={organisations.find(o => o.nom === nom)?.logo} fallbackText={nom} />
);

export const AvecHeaderEtFooter = () => {
  const [orga, setOrga] = useState('Alveole');
  const item = useItemCourant('Tableau de bord');

  const logo = (
    <ActionMenu
      placement="bottom-start"
      renderTrigger={() => (
        <Button
          variant="tertiary"
          size="md"
          contentAlign="start"
          title={orga}
          leading={<LogoDOrganisation nom={orga} />}
          trailing="ChevronDown"
        />
      )}
    >
      {organisations.map(({ nom }) => (
        <ActionMenu.Item
          key={nom}
          title={nom}
          leading={<LogoDOrganisation nom={nom} />}
          selected={nom === orga}
          onPress={() => setOrga(nom)}
        />
      ))}
    </ActionMenu>
  );

  const footer = (
    <ActionMenu
      placement="top-start"
      renderTrigger={() => (
        <Button
          variant="tertiary"
          size="lg"
          contentAlign="start"
          title="Clément Prod'homme"
          leading={<Avatar size="sm" src="https://www.loremfaces.net/96/id/1.jpg" fallbackText="Clément Prod'homme" />}
        />
      )}
    >
      <ActionMenu.Item title="Mon profil" leading="User" />
      <ActionMenu.Item title="Paramètres" leading="Settings" />
      <ActionMenu.Item title="Aide" leading="HelpCircle" />
      <ActionMenu.Item title="Se déconnecter" leading="LogOut" />
    </ActionMenu>
  );

  return (
    <Sidebar logo={logo} footer={footer}>
      <SidebarItem pressable leading="LayoutDashboard" {...item('Tableau de bord')} />
      <SidebarItem pressable leading="Users" {...item('Utilisateurs')} />
      <SidebarItem pressable leading="FileText" {...item('Rapports')} />

      <SidebarDivider />

      <SidebarItem pressable leading="Settings" {...item('Configuration')} />
      <SidebarItem pressable leading="Bell" {...item('Notifications')} />
    </Sidebar>
  );
};

export * as Sources from './Sidebar.stories.sources';
