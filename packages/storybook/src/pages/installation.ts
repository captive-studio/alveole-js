import type { HighlightProps } from '@alveole/components';
import { ETAPES_D_OUTILLAGE } from './installationOutillage';

/**
 * Le texte de la page Installation. Comme la Philosophie, il est range en donnees : ajouter une
 * etape ne demande pas de toucher au JSX. Chaque etape doit pouvoir etre suivie telle quelle par
 * une personne ou par une IA, donc le code montre est complet et copiable.
 */
export type ExtraitDeCode = {
  langage: HighlightProps['language'];
  fichier?: string;
  source: string;
};

export type EtapeDInstallation = {
  titre: string;
  paragraphes: readonly string[];
  extraits?: readonly ExtraitDeCode[];
};

const ETAPES_DE_BASE: readonly EtapeDInstallation[] = [
  {
    titre: '1. Prérequis',
    paragraphes: [
      'Alveole s’installe dans une application Expo (Expo Router) qui utilise Tamagui 3. Les composants sont rendus sur iOS, Android et web.',
      'Les dépendances natives requises par @alveole/components (expo-router, expo-web-browser, react-native-svg, react-native-safe-area-context, tamagui et les paquets @tamagui/*…) sont déclarées en peerDependencies : les installer avec `npx expo install` pour obtenir les versions compatibles avec le SDK Expo.',
    ],
  },
  {
    titre: '2. Installer les paquets',
    paragraphes: [
      'Tous les paquets @alveole/* doivent avoir exactement le même numéro de version, sans ^ ni ~. Ils sont publiés ensemble et s’appuient les uns sur les autres : mélanger les versions provoque des erreurs de types ou de rendu difficiles à diagnostiquer.',
      'Pour monter de version, changer tous les paquets @alveole/* en même temps, y compris la clé allowScripts.',
      'Le script postinstall de @alveole/components copie pdf.min.mjs et pdf.worker.min.mjs dans public/ : le visualiseur PDF en a besoin sur le web. npm ne l’exécute que s’il est autorisé dans allowScripts, avec le même numéro de version que les paquets.',
      'Ces deux fichiers sont régénérés à chaque installation : les ajouter au .gitignore du projet.',
    ],
    extraits: [
      {
        langage: 'bash',
        source:
          'npm install --save-exact @alveole/components@2.0.0-alpha.39 @alveole/core@2.0.0-alpha.39 @alveole/storybook@2.0.0-alpha.39 @alveole/theme@2.0.0-alpha.39\nnpm install --save-dev --save-exact @alveole/eslint-config@2.0.0-alpha.39',
      },
      {
        langage: 'json',
        fichier: 'package.json',
        source: `{
  "dependencies": {
    "@alveole/components": "2.0.0-alpha.39",
    "@alveole/core": "2.0.0-alpha.39",
    "@alveole/storybook": "2.0.0-alpha.39",
    "@alveole/theme": "2.0.0-alpha.39"
  },
  "devDependencies": {
    "@alveole/eslint-config": "2.0.0-alpha.39"
  },
  "allowScripts": {
    "@alveole/components@2.0.0-alpha.39": true
  }
}`,
      },
      {
        langage: 'plaintext',
        fichier: '.gitignore',
        source: '# Copiés par le postinstall de @alveole/components\npublic/pdf.min.mjs\npublic/pdf.worker.min.mjs',
      },
    ],
  },
  {
    titre: '3. Configurer ESLint',
    paragraphes: [
      'L’application doit utiliser la configuration ESLint d’Alveole. Elle connaît les conventions des composants et évite les erreurs de lint qu’une configuration maison signalerait à tort. ESLint 9 ou 10 sont acceptés.',
    ],
    extraits: [
      {
        langage: 'typescript',
        fichier: 'eslint.config.js',
        source: `const { defineConfig } = require('eslint/config');
const alveoleConfig = require('@alveole/eslint-config');

module.exports = defineConfig([
  ...alveoleConfig,
  {
    settings: {
      react: {
        version: '19.2',
      },
    },
  },
]);`,
      },
    ],
  },
  {
    titre: '4. Configurer Tamagui',
    paragraphes: [
      'Les composants Alveole reposent sur Tamagui 3. L’application déclare sa configuration Tamagui à partir de @tamagui/config/v5 et y branche le pilote d’animation d’Alveole : il porte les durées et courbes du thème, choisit le pilote CSS sur le web et Animated sur natif, et coupe les animations quand le système demande de les réduire.',
      'Tamagui 3 n’a plus de plugin Babel : ne pas en déclarer.',
    ],
    extraits: [
      {
        langage: 'typescript',
        fichier: 'tamagui.config.ts',
        source: `import { animationsAlveole } from '@alveole/components/animations';
import { defaultConfig } from '@tamagui/config/v5';
import { createTamagui } from 'tamagui';

const config = createTamagui({
  ...defaultConfig,
  animations: animationsAlveole,
});

export type Conf = typeof config;

declare module 'tamagui' {
  interface TamaguiCustomConfig extends Conf {}
}

export default config;`,
      },
    ],
  },
  {
    titre: '5. Brancher l’AlveoleProvider',
    paragraphes: [
      'AlveoleProvider (@alveole/components) monte, dans l’ordre attendu par les composants, la pile obligatoire : zones sûres, thème Alveole (polices, couleurs, typographies), Tamagui, clavier et notifications. Il se place à la racine, dans app/_layout.tsx, et reçoit la config Tamagui de l’application.',
      'Par défaut, AlveoleProvider affiche un indicateur de chargement le temps de charger les polices. Une application qui a son propre splash screen passe loader={false} et masque son splash dans onReady.',
      'Les providers propres à l’application (PageMetaProvider pour les balises <meta> sur le web, AppUpdateProvider, LinkAccessContext) se placent sous AlveoleProvider. Une application qui monte déjà son propre KeyboardProvider passe keyboardProvider={false}.',
    ],
    extraits: [
      {
        langage: 'tsx',
        fichier: 'app/_layout.tsx',
        source: `import { AlveoleProvider, PageMetaProvider } from '@alveole/components';
import { Slot } from 'expo-router';
import tamaguiConfig from '../tamagui.config';
import config from '../alveole.config';

export default function RootLayout() {
  return (
    <AlveoleProvider tamaguiConfig={tamaguiConfig} palette={config.palette} radius={config.radius}>
      <PageMetaProvider meta={[]}>
        <Slot />
      </PageMetaProvider>
    </AlveoleProvider>
  );
}`,
      },
    ],
  },
  {
    titre: '6. Personnaliser les couleurs et les rayons',
    paragraphes: [
      'Les couleurs et les rayons se surchargent dans un fichier alveole.config.ts à la racine du projet, importé par le layout et passé à AlveoleProvider via les props palette et radius.',
      'La palette est partielle : seules les clés fournies remplacent celles d’Alveole. Les valeurs viennent de préférence des nuanciers exportés par @alveole/theme (Colors.RougeGroseille, Colors.BleuCaptive…) ; la rubrique Thème › Couleurs liste les clés disponibles.',
      'La clé light cible les jetons sémantiques du thème clair (artwork, background, border, text) ; les clés de premier niveau (primary, background.button, stepper…) ciblent les couleurs propres aux composants.',
      'La clé dark porte les mêmes jetons pour le mode sombre. La prop colorMode d’AlveoleProvider choisit le mode : light (défaut), dark, ou system pour suivre l’appareil. Web uniquement : le natif n’a pas encore de mode sombre. Voir la story AlveoleProvider.',
      "Ne pas écrire de blanc en dur (#fff, #ffffff, white) sur backgroundColor ou borderColor : il ne suit pas le mode de couleur. Passer par un jeton, par exemple color.light.background['default-grey']. La règle ESLint de @alveole/eslint-config le signale.",
      'Les rayons (sm, md, lg, full) sont eux aussi partiels : seules les clés fournies remplacent celles d’Alveole, en pixels, sur web et natif. La rubrique Thème › Variables CSS montre les valeurs par défaut.',
      'Avec staticCSS, les surcharges de couleurs et de rayons sont ignorées sur le web : retirer cette prop pour personnaliser le thème.',
    ],
    extraits: [
      {
        langage: 'typescript',
        fichier: 'alveole.config.ts',
        source: `import { Colors, type DeepPartial, type Palette, type RadiusValues } from '@alveole/theme';

const palette: DeepPartial<Palette> = {
  light: {
    background: {
      'action-high-primary': Colors.RougeGroseille['main-465'],
      'action-high-primary-hover': Colors.RougeGroseille['200'],
      'alt-primary': Colors.RougeGroseille['975'],
    },
    border: {
      'action-high-primary': Colors.RougeGroseille['main-465'],
    },
    text: {
      'title-primary': Colors.RougeGroseille['main-465'],
      'active-primary': Colors.RougeGroseille['main-465'],
    },
  },

  primary: Colors.RougeGroseille['main-465'],

  background: {
    button: {
      primary: {
        default: Colors.RougeGroseille['main-465'],
        hover: Colors.RougeGroseille['200'],
      },
    },
  },

  stepper: {
    current: Colors.RougeGroseille['625'],
    success: Colors.RougeGroseille['main-465'],
  },
};

const radius: Partial<RadiusValues> = {
  md: 12,
  lg: 16,
};

export default { palette, radius };`,
      },
      {
        langage: 'tsx',
        fichier: 'app/_layout.tsx',
        source: `<AlveoleProvider
  tamaguiConfig={tamaguiConfig}
  palette={config.palette}
  radius={config.radius}
  colorMode="system"
>
  <Stack />
</AlveoleProvider>`,
      },
    ],
  },
];

export const ETAPES_D_INSTALLATION: readonly EtapeDInstallation[] = [...ETAPES_DE_BASE, ...ETAPES_D_OUTILLAGE];
