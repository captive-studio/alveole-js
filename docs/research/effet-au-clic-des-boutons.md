# Recherche : l'effet visuel au clic des boutons dans les références

Date : 2026-12-18. Sources primaires uniquement : code source lu par l'API `gh` (dépôts
`shadcn-ui/ui`, `radix-ui/themes`, `primer/react`, `Shopify/polaris`, `uber/baseweb`,
`microsoft/fluentui`, `material-components/material-web`, `androidx/androidx`, branche par
défaut au jour de la note), JSON servi par developer.apple.com (`/tutorials/data/...`).

Point de départ : le Button d'Alveole se tasse à 0.95 (natif) / 0.98 (web) au press
(`packages/components/src/ui/Button/RacineDuBouton*.tsx`, `retourAuToucher.ts`).

## Résumé

- **Aucune référence web lue n'applique de `scale` au bouton.** L'effet dominant est un
  **changement de couleur de fond** (token « pressed » / « active » dédié, ou voile sombre
  posé par-dessus), appliqué **instantanément** ou en 100 ms environ.
- Deuxième famille, minoritaire : un **déplacement de 1 px vers le bas** (shadcn styles
  2025, Polaris, Radix « classic » via le padding) qui imite un bouton enfoncé, sans rétrécir.
- Material 3 garde la **couche d'état à 12 %** et le **ripple** ; Material 3 Expressive
  ajoute un **morph de forme** au press (coins qui passent de « full » à « small »), sans
  rebond.
- Apple impose un état pressé (HIG) mais ne le chiffre pas dans les docs ; iOS 26 délègue
  l'effet au matériau Liquid Glass (`.interactive()`, `UIButton.Configuration.glass()`).
- Le tassement par `scale` n'apparaît donc dans aucune des sources primaires lues : c'est
  ce qui le fait paraître daté ou « jouet » face aux références.

## Détail par référence

### Apple HIG, SwiftUI, UIKit, iOS 26 / Liquid Glass

- HIG Buttons : « Always include a press state for a custom button. »
  (https://developer.apple.com/design/human-interface-guidelines/buttons, JSON
  `/tutorials/data/design/human-interface-guidelines/buttons.json`). Aucune valeur d'échelle
  ni d'opacité donnée.
- HIG Materials : un contrôle du calque de contenu « takes on a Liquid Glass appearance to
  emphasize its interactivity when a person activates it »
  (https://developer.apple.com/design/human-interface-guidelines/materials).
- SwiftUI : `ButtonStyleConfiguration.isPressed` expose l'état, l'effet est libre
  (https://developer.apple.com/documentation/swiftui/buttonstyleconfiguration/ispressed).
  `GlassButtonStyle` / `GlassProminentButtonStyle` appliquent un rendu verre « based on the
  button's context » ; `Glass.interactive(_:)` rend le verre réactif au toucher
  (https://developer.apple.com/documentation/swiftui/glass/interactive(_:)).
- UIKit : `UIButton.Configuration.glass()` « Creates a configuration for a button that has
  a Liquid Glass style »
  (https://developer.apple.com/documentation/uikit/uibutton/configuration-swift.struct/glass()).
- Non trouvé dans les docs : la nature exacte de l'animation de `.interactive()` (échelle,
  reflet, rebond), ni durée ni courbe. Rien n'est affirmé ici au-delà des citations.
- visionOS : retour sonore car « the system doesn't play haptics » (HIG Buttons). Haptique
  iOS : non vérifiée pour les boutons standards.

### Material 3 et Material 3 Expressive

- Couche d'état pressée à **12 %** de la couleur de contenu, survol à 8 % :
  `material-web` `tokens/versions/v0_192/_md-sys-state.scss:19-20`.
- Ripple web : `ripple/internal/ripple.ts:17-18` (`PRESS_GROW_MS = 450`,
  `MINIMUM_PRESS_MS = 225`), `:88` (`TOUCH_DELAY_MS = 150` au toucher), courbe
  `EASING.STANDARD` (`:370-371`) ; fondu du voile pressé en 105 ms, disparition en 375 ms
  linéaire (`ripple/internal/_ripple.scss:78,87-90`).
- Expressive (Compose) : la forme du bouton est animée entre forme au repos et
  `pressedShape` selon `pressed` (`androidx` `compose/material3/.../Button.kt:253-260`,
  `shapeByInteraction`). Pour le petit bouton, `PressedContainerShape = CornerSmall` contre
  `ContainerShapeRound = CornerFull` (`tokens/ButtonSmallTokens.kt:25-35`). Le ressort
  utilisé est `MotionSchemeKeyTokens.DefaultEffects`, choisi « to prevent any bounce in
  this component » (`Button.kt:253-255`).
- Aucun `scale` du conteneur dans ces fichiers.

### shadcn/ui

- Style historique `new-york-v4` : aucun état `active:`, seulement `hover:bg-primary/90`
  (`apps/v4/registry/new-york-v4/ui/button.tsx:10`).
- Styles 2025 (`nova`, `luma`, `vega`, `maia`, `mira`, `lyra`...) :
  `active:not-aria-[haspopup]:translate-y-px`, un déplacement de 1 px vers le bas
  (`apps/v4/registry/styles/style-nova.css:150`, `style-luma.css:72`).

### Radix Themes

- Variantes `solid` et `classic` : `filter: brightness(0.92) saturate(1.1)` en clair,
  `brightness(1.08)` en sombre (`packages/radix-ui-themes/src/components/_internal/base-button.css:85,105,253,259,276-278`).
- Classic : ombres internes inversées et `padding-top` augmenté de 1 à 2 px au press,
  donc contenu qui descend (`base-button.css:43-58,221-227`).
- Écran tactile (`pointer: coarse`) : halo `outline: 0.5em solid var(--accent-a4)` qui
  remplace le `-webkit-tap-highlight-color` (`base-button.css:160-164`).

### GitHub Primer (`primer/react`)

- Au press : tokens `--button-*-bgColor-active` / `borderColor-active` par variante
  (`packages/react/src/Button/ButtonBase.module.css:310-321,363-377,454-457,538-539`).
- `&:active { transition: none; }` : le changement est instantané (`ButtonBase.module.css:40-42`).
- Aucun `transform`.

### Shopify Polaris

- Fond `--pc-button-bg_active` et ombre `box-shadow_active`, pour le primaire une ombre
  **interne** `--p-shadow-button-primary-inset` (`polaris-react/src/components/Button/Button.module.css:79-83,120-121`).
- Enfants décalés : `.pressable:active > * { transform: translate3d(0, 1px, 0); }`, hors
  variantes tertiaire et plain (`Button.module.css:337-340`).

### Uber Base Web

- Voile plein par ombre interne : `inset 999px 999px 0px rgba(0, 0, 0, 0.08)` ou
  `buttonPrimaryActiveOverlay` (`src/button/styled-components.ts:475-476,505-506`), alias de
  `semanticColors.pressedOverlayInverseAlpha`
  (`src/themes/light-theme/color-component-tokens.ts:37`).

### Fluent 2 (Microsoft)

- Tokens `*Pressed` de fond, bordure et texte (`colorNeutralBackground1Pressed`,
  `colorBrandBackgroundPressed`...) sur `:hover:active` et `:active:focus-visible`
  (`packages/react-components/react-button/library/src/components/Button/useButtonStyles.styles.ts:55-58,147-163`).
- Transition `background, border, color` en `durationFaster` (100 ms) et `curveEasyEase`
  `cubic-bezier(0.33,0,0.67,1)` (`useButtonStyles.styles.ts:73-75`,
  `packages/tokens/src/global/durations.ts:5`, `curves.ts:11`), réduite à 0.01 ms en
  mouvement réduit (`:78`).

### Non vérifiés (sources inaccessibles ou fermées)

- **Vercel Geist**, **Linear**, **Stripe** : pas de code source public du bouton trouvé ;
  rien affirmé.
- **Tailwind UI / Catalyst** : code sous licence payante, non lu.
- **Atlassian** : code non sur GitHub (Bitbucket), non lu dans cette passe.

## Tableau comparatif

| Référence            | Échelle               | Couleur au press      | Déplacement        | Forme               | Ripple      | Durée                         |
| -------------------- | --------------------- | --------------------- | ------------------ | ------------------- | ----------- | ----------------------------- |
| Alveole (actuel)     | 0.95 natif / 0.98 web | -                     | -                  | -                   | -           | -                             |
| Material 3           | non                   | couche 12 %           | non                | -                   | oui, 450 ms | voile 105 ms                  |
| M3 Expressive        | non                   | couche 12 %           | non                | coins full -> small | oui         | ressort sans rebond           |
| Apple iOS 26         | non chiffré           | non chiffré           | -                  | -                   | -           | Liquid Glass `.interactive()` |
| shadcn (styles 2025) | non                   | non                   | 1 px bas           | -                   | -           | `transition-all`              |
| Radix Themes         | non                   | `brightness(0.92)`    | 1-2 px (classic)   | -                   | -           | -                             |
| Primer               | non                   | token `-active`       | non                | -                   | -           | instantané                    |
| Polaris              | non                   | token + ombre interne | 1 px bas (contenu) | -                   | -           | -                             |
| Base Web             | non                   | voile noir 8 %        | non                | -                   | -           | -                             |
| Fluent 2             | non                   | token `Pressed`       | non                | -                   | -           | 100 ms                        |

## Pistes pour Alveole

1. **Remplacer le `scale` par un fond pressé** (voie Primer / Fluent / Base Web) : un token
   de couleur `pressed` par variante, ou un voile noir à 8-12 % (Base Web 8 %, M3 12 %),
   appliqué instantanément ou en 100 ms. C'est le consensus, sur web et natif.
2. **Ajouter, en option, l'enfoncement de 1 px** (shadcn 2025, Polaris) en plus du fond :
   donne du relief sans rétrécir le bouton ni bouger ses voisins visuellement.
3. **Sur natif, s'aligner sur la plateforme** : laisser le press à la couleur, et suivre
   M3 Expressive (morph des coins) sur Android ou Liquid Glass sur iOS seulement si on veut
   un effet signature ; ni l'un ni l'autre ne passe par un `scale` documenté.
