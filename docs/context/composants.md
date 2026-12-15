# Composants

**Contenu de tête** :
L'emplacement placé avant le libellé d'un composant (bouton, onglet, élément de
liste, étiquette, notification…). Il reçoit soit le nom d'une icône, cas le plus
courant, soit un élément quelconque : avatar, icône de réseau social. Sa taille est
fixe et égale à celle de l'icône que le composant afficherait ; un élément plus grand
déborde sans changer la hauteur du composant, l'appelant choisit sa taille.
Le composant ne lui impose pas de couleur.
_Éviter_ : icône de début, start icon, adornment.

**Contenu de fin** :
Le pendant du contenu de tête, placé après le libellé. Seul le bouton l'expose ;
les chevrons des autres composants leur appartiennent et ne sont pas un contenu de fin.
_Éviter_ : icône de fin, end icon.

**Lien externe** :
Un lien qui s'ouvre hors de la navigation de l'application : dans un nouvel onglet
sur le web, dans le navigateur intégré sur mobile. C'est le développeur qui le
déclare externe ; la forme de l'URL ne suffit pas, puisqu'une adresse absolue vers
l'application elle-même reste un lien interne.
_Éviter_ : lien sortant, URL externe (pour parler du lien).

**Box** :
La boîte générique d'Alveole, l'équivalent d'une `<div>`. Elle contient d'autres
éléments et ne porte que des réglages de boîte : espacement, fond, bordure, rayon,
disposition. Elle n'a ni sens, ni rôle, ni rendu propre.
_Éviter_ : View, div, conteneur, block.

**Pile obligatoire** :
L'ensemble des providers sans lesquels un composant Alveole ne fonctionne pas,
dans un ordre imposé. Le design system la fournit d'un bloc.
_Éviter_ : providers globaux, root providers.

**Provider d'application** :
Un provider qui porte une décision propre à l'application (mise à jour forcée,
droits d'accès aux liens, balises de page). L'application le compose elle-même,
sous la pile obligatoire.
_Éviter_ : provider optionnel.

**Marge extérieure** :
L'espace horizontal entre le bord de l'écran et le contenu : 16 px sur mobile,
24 px au-delà dans une application. Tout élément collé au bord de l'écran la
respecte sur mobile, pages du catalogue comprises.
_Éviter_ : padding externe, gouttière, marge de page.

**Modale** :
Une fenêtre posée au-dessus de l'écran, qui bloque le reste tant qu'elle est ouverte.
Sur mobile, elle prend la forme d'un panneau glissant. Le composant s'appelle `Dialog`.
_Alias_ : modal, popup.
