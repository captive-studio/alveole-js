import { creerUseSouligne } from './souligne';

// Sur natif, `layout.x` part deja du bord de la liste, parent direct de l'onglet.
export const useSouligne = creerUseSouligne(event => event.nativeEvent.layout.x);
