import { creerUseSouligne } from './souligne';

// Tamagui enveloppe l'onglet dans des `span` en `display: contents` : son `layout.x` part alors
// du bord de la page. On le mesure depuis la liste, avec le rectangle de l'onglet que Tamagui
// passe en `nativeEvent.target`.
export const useSouligne = creerUseSouligne((event, liste) => {
  const rect: unknown = Reflect.get(event.nativeEvent, 'target');
  if (!(liste instanceof HTMLElement) || !(rect instanceof DOMRectReadOnly)) return event.nativeEvent.layout.x;
  return rect.left - liste.getBoundingClientRect().left + liste.scrollLeft;
});
