/**
 * Le texte de la page Arrondis. La section qui nomme `demo` est suivie, sur la page,
 * de deux conteneurs rendus avec les rayons du thème : l'un concentrique, l'autre faux.
 */
export type SectionDArrondis = {
  titre: string;
  markdown: string;
  demo?: boolean;
};

export const SECTIONS_D_ARRONDIS: readonly SectionDArrondis[] = [
  {
    titre: 'Principe',
    markdown: `Quand un élément arrondi est posé dans un conteneur arrondi, les deux courbes doivent avoir
le **même centre**. Sinon l'écart entre les deux bords paraît plus épais dans les coins que sur les côtés.

**Rayon du conteneur = rayon de l'enfant + écart**, l'écart étant le padding du conteneur, plus sa
bordure s'il en a une. Exemple : enfant 24 px + padding 16 px = conteneur 40 px.`,
    demo: true,
  },
  {
    titre: 'Échelle',
    markdown: `L'échelle s'applique aux **éléments arrondis** (sans enfant arrondi). Valeurs par défaut,
qu'une application peut surcharger :

| Rayon | Défaut | Pour |
| --- | --- | --- |
| \`sm\` | 4 px | badges, tags, étiquettes |
| \`md\` | 6 px | boutons, contrôles de saisie |
| \`lg\` | 10 px | images, surfaces |
| \`full\` | 99999 px | pilules, avatars |

Un rayon trop grand pour la taille de l'élément le transforme en pilule ; trop petit sur une grande
surface, il ne se voit plus.`,
  },
  {
    titre: 'Conteneurs',
    markdown: `Un **conteneur arrondi** (carte, modale, groupe) ne prend pas un rayon fixe de l'échelle :
il se déduit de celui de l'enfant. Le second argument de \`radius\` est l'écart :

\`\`\`tsx
const useStyles = makeStyles(({ radius, spacing, spacingValue }) => ({
  conteneur: {
    padding: spacing('2W'),
    borderWidth: 1,
    // enfant en md, 16 px de padding, 1 px de bordure
    borderRadius: radius('md', spacingValue('2W') + 1),
  },
}));
\`\`\`

En natif \`radius('md', 16)\` vaut 6 + 16 ; sur le web \`calc(var(--radius-md) + 16px)\`. \`spacingValue\` donne l'espacement en nombre (\`spacing\` renvoie une variable CSS sur le web). Le calcul
reste juste quand l'application change les valeurs de l'échelle.`,
  },
  {
    titre: 'Cas particuliers',
    markdown: `- **Jamais le même rayon** au conteneur et à l'enfant quand un écart les sépare.
- **\`full\` dans \`full\`** : toujours concentrique, une pilule dans une pilule.
- **Enfant collé au bord** (écart nul, par exemple une image en haut d'une carte avec \`overflow: hidden\`) :
  le découpage du conteneur suffit, l'enfant n'arrondit pas ses coins intérieurs.
- **Écart plus grand que le rayon voulu pour le conteneur** : l'enfant n'est pas arrondi (rayon 0).
- **Plusieurs niveaux** : les écarts s'additionnent vite (6 + 16 + 24 = 46 px). Au-delà de deux niveaux,
  mettre l'enfant intermédiaire à 0 ou séparer le conteneur extérieur par un fond ou une ombre.
- **Anneau de focus** : un contour décalé de 2 px suit le même calcul, \`radius('md', 2)\`.`,
  },
];
