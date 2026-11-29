import { useState } from 'react';
import { Typography } from '../../core/Typography';
import type { Story } from '../../type/Story';
import { QuickSearch, QuickSearchResult } from './QuickSearch';
import { useStyles } from './QuickSearch.styles';

export default {
  title: 'QuickSearch',
  tags: ['ui'],
  experimental: true,
  description: `Recherche rapide à placer en tête de Sidebar, aux mesures d'un \`SidebarItem\`. ⌘K (Ctrl+K) l'ouvre : un Popover sur ordinateur, une Modal plein écran sur mobile et tablette. ↑/↓ déplacent la sélection, Entrée la choisit, Échap ferme.

Le composant ne cherche rien lui-même : il reçoit la saisie, les résultats et un callback de sélection.`,
  component: QuickSearch,
  styleFn: useStyles,
} satisfies Story;

const PAGES: QuickSearchResult[] = [
  { key: 'accueil', title: 'Accueil', description: 'Page', icon: 'House' },
  { key: 'membres', title: 'Membres', description: 'Page', icon: 'Users' },
  { key: 'parametres', title: 'Paramètres', description: 'Page', icon: 'Settings' },
];

export const Default = () => {
  const [q, setQ] = useState('');
  const [choix, setChoix] = useState<string>();
  const results = PAGES.filter(p => p.title.toLowerCase().includes(q.trim().toLowerCase()));

  return (
    <>
      <QuickSearch
        value={q}
        onChangeText={setQ}
        placeholder="Rechercher une page"
        results={results}
        onSelect={r => setChoix(r.title)}
      />
      {choix ? <Typography>Choisi : {choix}</Typography> : null}
    </>
  );
};

export * as Sources from './QuickSearch.stories.sources';
