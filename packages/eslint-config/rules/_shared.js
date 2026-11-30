const blancEnDur = require('./blanc-en-dur');
const flashListPlugin = {
  rules: {
    'prefer-flash-list': {
      meta: {
        type: 'suggestion',
        fixable: 'code',
        docs: {
          description: 'Interdit FlatList (react-native) et impose FlashList (@shopify/flash-list).',
        },
        messages: {
          preferFlashList:
            'N’utilisez pas FlatList depuis react-native. Utilisez FlashList depuis @shopify/flash-list.',
        },
        schema: [],
      },
      create(context) {
        const sourceCode = context.sourceCode;

        return {
          ImportDeclaration(node) {
            if (node.source.value !== 'react-native') {
              return;
            }

            const flatListSpecifier = node.specifiers.find(
              specifier =>
                specifier.type === 'ImportSpecifier' &&
                specifier.imported &&
                specifier.imported.type === 'Identifier' &&
                specifier.imported.name === 'FlatList',
            );

            if (!flatListSpecifier) {
              return;
            }

            context.report({
              node: flatListSpecifier,
              messageId: 'preferFlashList',
              fix(fixer) {
                const program = node.parent;
                if (!program || program.type !== 'Program') {
                  return null;
                }

                const importDeclarations = program.body.filter(statement => statement.type === 'ImportDeclaration');
                const flashListImport = importDeclarations.find(
                  statement => statement.source.value === '@shopify/flash-list',
                );
                const hasFlashListAlready =
                  !!flashListImport &&
                  flashListImport.specifiers.some(
                    specifier =>
                      specifier.type === 'ImportSpecifier' &&
                      specifier.imported &&
                      specifier.imported.type === 'Identifier' &&
                      specifier.imported.name === 'FlashList',
                  );

                const fixes = [];

                if (node.specifiers.length === 1) {
                  if (hasFlashListAlready) {
                    fixes.push(fixer.remove(node));
                  } else {
                    fixes.push(fixer.replaceText(node, "import { FlashList } from '@shopify/flash-list';"));
                  }
                  return fixes;
                }

                let [start, end] = flatListSpecifier.range;
                const tokenBefore = sourceCode.getTokenBefore(flatListSpecifier);
                const tokenAfter = sourceCode.getTokenAfter(flatListSpecifier);

                if (tokenAfter && tokenAfter.value === ',') {
                  end = tokenAfter.range[1];
                } else if (tokenBefore && tokenBefore.value === ',') {
                  start = tokenBefore.range[0];
                }

                fixes.push(fixer.removeRange([start, end]));

                if (!hasFlashListAlready) {
                  if (flashListImport) {
                    const hasNamedSpecifiers = flashListImport.specifiers.some(
                      specifier => specifier.type === 'ImportSpecifier',
                    );

                    if (hasNamedSpecifiers) {
                      const namedSpecifiers = flashListImport.specifiers.filter(
                        specifier => specifier.type === 'ImportSpecifier',
                      );
                      const lastNamedSpecifier = namedSpecifiers[namedSpecifiers.length - 1];
                      fixes.push(fixer.insertTextAfter(lastNamedSpecifier, ', FlashList'));
                    } else if (flashListImport.specifiers.length > 0) {
                      const lastSpecifier = flashListImport.specifiers[flashListImport.specifiers.length - 1];
                      fixes.push(fixer.insertTextAfter(lastSpecifier, ', { FlashList }'));
                    } else {
                      fixes.push(
                        fixer.replaceText(flashListImport, "import { FlashList } from '@shopify/flash-list';"),
                      );
                    }
                  } else {
                    fixes.push(fixer.insertTextAfter(node, "\nimport { FlashList } from '@shopify/flash-list';"));
                  }
                }

                return fixes;
              },
            });
          },
        };
      },
    },
  },
};

/** @type {import('eslint').Linter.Config} */
const config = {
  files: ['**/*.{ts,tsx}'],
  plugins: {
    flashList: flashListPlugin,
  },
  rules: {
    'no-restricted-syntax': [
      'error',
      blancEnDur,
      {
        selector:
          'JSXAttribute[name.name=/^(justifyContent|justifyItems|justifySelf|alignItems|alignContent|alignSelf)$/]',
        message: "Cette prop CSS ne fonctionne pas directement sur Box. Passer par style={{ justifyContent: '...' }}.",
      },
      {
        selector:
          "JSXOpeningElement[name.name='NumberInput'] > JSXAttribute[name.name='placeholder']:matches([value.value='0'], [value.expression.value='0'], [value.expression.value=0])",
        message: 'Pas de placeholder à 0 sur NumberInput : il se confond avec une valeur saisie.',
      },
      {
        // Une double assertion `x as unknown as T` (ou `as any as T`) passe par un type qui
        // accepte tout, donc TypeScript ne verifie plus rien entre `x` et `T` : on peut lui
        // faire affirmer n'importe quoi. C'est exactement ce qui a laisse passer un faux
        // `ResizeObserver` a la signature fausse sans que le typecheck bronche. La regle ne
        // l'interdit pas absolument - elle le fait remonter en revue : chaque contournement du
        // typage doit etre un choix visible, jamais un reflexe. Les neuf occurrences du catalogue
        // venaient toutes d'un meme type menteur (`StoryModule`) : avant de contourner, verifier
        // que ce n'est pas le type qu'il faut corriger.
        selector: 'TSAsExpression > TSAsExpression[typeAnnotation.type=/^TS(Unknown|Any)Keyword$/]',
        message:
          'Double assertion `as unknown as` / `as any as` : elle desactive la verification de type sur cette expression. Preferer une valeur correctement typee ; si le contournement est indispensable, le justifier en revue.',
      },
    ],
    'no-redeclare': 'off',
    '@typescript-eslint/no-redeclare': ['error', { ignoreDeclarationMerge: true }],
    'flashList/prefer-flash-list': 'error',
    'no-restricted-properties': [
      'error',
      {
        object: 'window',
        property: 'open',
        message: 'N’utilisez pas window.open. Utilisez Linking.openURL (expo) à la place.',
      },
    ],
    // Les cycles d'imports cassent silencieusement le runtime (modules partiellement
    // initialisés, `undefined` au lieu d'un composant) et ne se voient ni au typecheck ni
    // au build. La règle verrouille le travail de décyclage déjà fait.
    // disableScc: le graphe de composantes fortement connexes fait tomber la règle en
    // TypeError quand un chemin n'est pas résolvable (no-cycle.js lit `scc[myPath]` sans
    // vérifier le null retourné par scc.js), et coûte ici deux fois plus cher qu'il ne
    // rapporte. Sans lui la détection est identique, mesurée sur un cycle réintroduit.
    'import/no-cycle': ['error', { maxDepth: 6, ignoreExternal: true, disableScc: true }],
    'no-unused-vars': 'off',
    '@typescript-eslint/no-unused-vars': [
      'error',
      {
        argsIgnorePattern: '^_',
        varsIgnorePattern: '^_',
        caughtErrorsIgnorePattern: '^_',
        ignoreRestSiblings: true,
      },
    ],
  },
};

module.exports = config;
