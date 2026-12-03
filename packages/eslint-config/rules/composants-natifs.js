// Les composants natifs de react-native ne suivent ni les couleurs du thème ni le mode de couleur :
// leurs équivalents Alveole s'en chargent.
const texte = {
  name: 'react-native',
  importNames: ['Text'],
  message:
    "Utiliser `Typography` d'`@alveole/components` : `Text` de react-native ne suit ni la couleur par défaut ni le mode de couleur.",
};
const indicateur = {
  name: 'react-native',
  importNames: ['ActivityIndicator'],
  message:
    "Utiliser `Spinner` d'`@alveole/components` : `ActivityIndicator` de react-native ne suit ni la couleur du thème ni le mode de couleur.",
};

const interdire = (...paths) => ({ 'no-restricted-imports': ['error', { paths }] });

// Une règle répétée sur un même fichier est remplacée, pas fusionnée : chaque exception
// redéclare donc les interdits qui la concernent encore.
/** @type {import('eslint').Linter.Config[]} */
module.exports = [
  { files: ['**/*.{ts,tsx}'], rules: interdire(texte, indicateur) },
  {
    // Typography enveloppe Text. Highlight : ses Text imbriqués héritent la couleur de leur
    // parent ; Typography l'écraserait.
    files: ['**/Typography/**/*.{ts,tsx}', '**/Highlight/Highlight.tsx'],
    rules: interdire(indicateur),
  },
  {
    // Affiché avant que le thème existe, dans un paquet qui ne dépend pas de @alveole/components.
    files: ['**/ThemeProviderLoader.tsx'],
    rules: interdire(texte),
  },
  { files: ['**/*.test.{ts,tsx}', '**/*.test.web.{ts,tsx}'], rules: { 'no-restricted-imports': 'off' } },
];
