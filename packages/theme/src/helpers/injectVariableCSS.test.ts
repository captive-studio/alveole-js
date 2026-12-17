import { Colors, CustomPalette, RadiusList } from '../constants';
import { FOCUS_ATTRIBUTE } from '../constants/Focus';
import { LINK_ATTRIBUTE } from '../constants/Link';
import { generateThemeCSSParts, injectVariableCSS } from './injectVariableCSS';
import { generateLinkCSS } from './linkCSS';

jest.mock('react-native', () => ({ Platform: { OS: 'web', select: (obj: Record<string, unknown>) => obj.web } }));

describe('generateThemeCSSParts', () => {
  // L'@import doit rester en tete : une regle CSS placee avant lui rendrait la feuille
  // invalide et le navigateur ignorerait l'import des polices.
  it('reunit les morceaux de CSS du paquet, les polices en tete', () => {
    const parts = generateThemeCSSParts();

    expect(parts[0]).toMatch(/^@import/);
    expect(parts.some(part => part.includes(':root {'))).toBe(true);
  });

  // ThemeProvider pose data-color-mode : le mode sombre ne tient qu'à ces deux sélecteurs.
  it('redéfinit les jetons en sombre quand le mode est forcé ou suit le système', () => {
    const css = generateThemeCSSParts().join('\n');
    const forced = css.slice(css.indexOf("[data-color-mode='dark']"));

    expect(forced).toMatch(/^\[data-color-mode='dark'\] \{[^}]*--background-default-grey: var\(--color-Neutre-50\);/);
    expect(css).toMatch(/@media \(prefers-color-scheme: dark\) \{\s*\[data-color-mode='system'\]/);
  });

  // La frontiere du paquet, cf. docs/adr/0008 : il expose des variables, charge les polices,
  // et ne peint que ce qui lui appartient. Un morceau qui ciblerait `body`, `a` ou `button`
  // imposerait un rendu a l'application cliente au lieu de le lui laisser.
  //
  // Les regles marquees sont la troisieme forme admise, et la seule qui cible des elements :
  // la bague de focus et l'ecart du soulignement ne s'appliquent qu'a ceux qui portent
  // `FOCUS_ATTRIBUTE` ou `LINK_ATTRIBUTE`, c'est-a-dire que le kit a marques lui-meme. C'est
  // ce qui les distingue d'un style global et ce qui les rend compatibles avec l'ADR :
  // l'application cliente ne voit changer aucun de ses elements.
  it('ne peint que ce qui appartient au kit, jamais un element de l application', () => {
    const parts = generateThemeCSSParts();

    expect(
      parts.every(
        part =>
          part.startsWith('@import') ||
          part.startsWith(':root {') ||
          part.startsWith(`[${FOCUS_ATTRIBUTE}`) ||
          part.startsWith(`[${LINK_ATTRIBUTE}`),
      ),
    ).toBe(true);
  });
});

// Sans cette règle dans la feuille émise, la marque posée par `Link` ne produirait rien : le
// soulignement resterait collé aux lettres, comme constaté en navigateur.
it('émet l écart du soulignement des liens du kit', () => {
  expect(generateThemeCSSParts()).toContain(generateLinkCSS());
});

// Filet du refactoring de `collectTypographyLines`. Chaque ligne manquante ici est une
// variable CSS que le navigateur ne trouvera plus : la regle qui l'utilise retombe en
// silence sur son heritage, sans erreur ni avertissement nulle part.
describe('variables de typographie', () => {
  const typographyLines = () =>
    generateThemeCSSParts()[1]
      .split('\n')
      .filter(line => line.includes('--typography-'));

  it('emet exactement les memes variables qu avant le refactoring', () => {
    expect(typographyLines()).toMatchSnapshot();
  });
});

// La bague doit voyager avec le theme : les deux assembleurs (le `<style>` de
// `WebThemeStyles` et le `dist/default.css` du script de build) passent par ici, et une
// regle qui ne serait posee que par l'un des deux manquerait a la moitie des applications.
describe('bague de focus', () => {
  it('emet la regle de focus avec le reste du CSS du paquet', () => {
    expect(generateThemeCSSParts().some(part => part.includes(':focus-visible'))).toBe(true);
  });
});

it('émet les rayons surchargés par l application', () => {
  const color = { _constants: Colors, _rawLight: CustomPalette.light };
  const css = generateThemeCSSParts({ color, _rawRadius: { ...RadiusList, md: 12 } }).join('\n');

  expect(css).toContain('--radius-md: 12px;');
  expect(css).toContain('--radius-lg: 10px;');
});

describe('injectVariableCSS', () => {
  afterEach(() => {
    Reflect.deleteProperty(globalThis, 'document');
  });

  it('ne fait rien sans DOM', () => {
    expect(() => injectVariableCSS({ color: { _constants: Colors, _rawLight: CustomPalette.light } })).not.toThrow();
  });

  // Une seule balise : la réinjection remplace la précédente au lieu de les empiler.
  it('remplace la balise de style déjà injectée', () => {
    const ancienne = { remove: jest.fn() };
    const balise: { id?: string; innerHTML?: string } = {};
    const appendChild = jest.fn();
    Object.defineProperty(globalThis, 'document', {
      configurable: true,
      value: { getElementById: () => ancienne, createElement: () => balise, head: { appendChild } },
    });

    injectVariableCSS({ color: { _constants: Colors, _rawLight: CustomPalette.light, _rawDark: CustomPalette.dark } });

    expect(ancienne.remove).toHaveBeenCalled();
    expect(balise.id).toBe('theme-css-variables');
    expect(balise.innerHTML).toContain("[data-color-mode='dark']");
    expect(appendChild).toHaveBeenCalledWith(balise);
  });
});
