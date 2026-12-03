// `Text` de react-native ne suit ni la couleur par défaut ni le mode de couleur : `Typography` s'en charge.
/** @type {import('eslint').Linter.Config} */
const config = {
  files: ['**/*.{ts,tsx}'],
  // Highlight : ses Text imbriqués héritent la couleur de leur parent ; Typography l'écraserait.
  ignores: ['**/Typography/**', '**/Highlight/Highlight.tsx', '**/*.test.{ts,tsx}', '**/*.test.web.{ts,tsx}'],
  rules: {
    'no-restricted-imports': [
      'error',
      {
        paths: [
          {
            name: 'react-native',
            importNames: ['Text'],
            message:
              "Utiliser `Typography` d'`@alveole/components` : `Text` de react-native ne suit ni la couleur par défaut ni le mode de couleur.",
          },
        ],
      },
    ],
  },
};

module.exports = config;
