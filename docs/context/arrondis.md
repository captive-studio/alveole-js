# Arrondis

Vocabulaire des coins arrondis du thème.

## Termes

**Rayon** :
La courbure d'un coin, choisie dans l'échelle du thème (`sm`, `md`, `lg`, `full`). Une
application peut changer les valeurs de l'échelle, pas ses clés.
_À éviter_ : border radius quand on parle du token, arrondi pour la valeur.

**Élément arrondi** :
Un élément sans enfant arrondi : bouton, contrôle de saisie, badge, étiquette, image.
Son rayon se prend directement dans l'échelle.
_À éviter_ : feuille.

**Conteneur arrondi** :
Un élément arrondi qui contient un autre élément arrondi, séparé de lui par un écart
(carte, modale, groupe). Son rayon ne se prend pas dans l'échelle : il se déduit de
celui de l'enfant.

**Écart** :
La distance entre le bord du conteneur et celui de l'enfant : le padding du
conteneur, plus sa bordure s'il en a une.
_À éviter_ : gap (désigne l'espace entre enfants).

**Arrondis concentriques** :
Un conteneur et son enfant dont les courbes ont le même centre : rayon du conteneur =
rayon de l'enfant + écart. L'écart paraît alors aussi épais dans les coins que sur les
côtés.

## Relations

- Un **Conteneur arrondi** a le rayon de son enfant augmenté de l'**Écart** : jamais
  le même rayon que son enfant quand l'écart n'est pas nul.
- Deux rayons `full` imbriqués sont toujours **concentriques**.
- Si l'**Écart** dépasse le rayon voulu pour le conteneur, l'enfant n'est pas arrondi.
