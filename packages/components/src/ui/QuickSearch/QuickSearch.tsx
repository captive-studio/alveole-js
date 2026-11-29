import { useTheme } from '@alveole/theme';
import { View, useWindowDimensions } from 'react-native';
import { Typography } from '../../core/Typography';
import { TextInput } from '../FormControl';
import { KeybindingHint } from '../KeybindingHint';
import { ListItem } from '../ListItem';
import { Popover } from '../Popover';
import { useStyles } from './QuickSearch.styles';
import type { QuickSearchProps, QuickSearchResult } from './QuickSearch.types';
import { QuickSearchModal } from './QuickSearchModal';
import { QuickSearchTrigger } from './QuickSearchTrigger';
import { useQuickSearch } from './useQuickSearch';

export * from './QuickSearch.types';

const LARGEUR = 420;
// Retrait (8 px) et bordure (1 px) de chaque cote du contenu d'un Popover.
const CADRE_POPOVER = 18;
// Marge laissee de chaque cote quand l'ecran est plus etroit que le panneau.
const MARGE = 16;

type ContenuProps<R extends QuickSearchResult> = QuickSearchProps<R> & {
  clavier: boolean;
  recherche: ReturnType<typeof useQuickSearch<R>>;
};

const Contenu = <R extends QuickSearchResult>(props: ContenuProps<R>) => {
  const { value, results, placeholder, emptyLabel = 'Aucun résultat', loading, clavier, recherche } = props;
  const styles = useStyles();

  return (
    <>
      <TextInput
        autoFocus
        spellCheck={false}
        autoCorrect={false}
        value={value}
        placeholder={placeholder}
        onChangeText={recherche.saisir}
        onKeyPress={recherche.onKeyPress}
        endAdornment={
          clavier ? (
            <View style={styles.echap}>
              <KeybindingHint keys="Escape" />
            </View>
          ) : undefined
        }
      />
      {results.length === 0 && value.trim() !== '' && !loading && (
        <Typography style={styles.empty}>{emptyLabel}</Typography>
      )}
      {results.map((r, i) => (
        <ListItem
          key={r.key}
          title={r.title}
          description={r.description}
          IconProps={{ name: r.icon }}
          showSeparateur={false}
          onPress={() => recherche.choisir(r)}
          style={i === recherche.selection ? styles.selected : undefined}
        />
      ))}
    </>
  );
};

/**
 * Recherche facon Vercel : un champ ferme aux mesures d'un SidebarItem, ⌘K pour l'ouvrir, un
 * Popover sur ordinateur et une Modal plein ecran sur mobile ou tablette. Le composant ne cherche
 * rien : il recoit la saisie, les resultats et le callback de selection.
 */
export const QuickSearch = <R extends QuickSearchResult>(props: QuickSearchProps<R>) => {
  const { label = 'Rechercher', placeholder = label, style } = props;
  const styles = useStyles();
  const { isVariant } = useTheme();
  const clavier = !(isVariant('mobile') || isVariant('tablet'));
  const largeur = Math.min(LARGEUR, useWindowDimensions().width - 2 * MARGE) - CADRE_POPOVER;
  const recherche = useQuickSearch(props);
  const contenu = <Contenu {...props} placeholder={placeholder} clavier={clavier} recherche={recherche} />;

  if (!clavier) {
    return (
      <>
        <QuickSearchTrigger label={label} clavier={false} onPress={recherche.ouvrir} style={style} />
        <QuickSearchModal open={recherche.open} label={label} onClose={() => recherche.changerOuverture(false)}>
          {contenu}
        </QuickSearchModal>
      </>
    );
  }

  return (
    <Popover
      placement="bottom-start"
      open={recherche.open}
      setOpen={recherche.changerOuverture}
      maxH={480}
      renderTrigger={() => <QuickSearchTrigger label={label} clavier style={style} />}
    >
      <View style={[styles.panel, { width: largeur }]}>{contenu}</View>
    </Popover>
  );
};
