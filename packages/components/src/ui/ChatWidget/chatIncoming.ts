import { useEffect, useRef, useState } from 'react';
import { Platform } from 'react-native';

type Options = {
  open: boolean;
  /** Son et titre de page, sur le web seulement. */
  notify: boolean;
  onIncoming?: (unreadCount: number) => void;
};

function playBeep() {
  try {
    if (typeof AudioContext === 'undefined') return;
    const ctx = new AudioContext();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.frequency.value = 880;
    gain.gain.setValueAtTime(0.15, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.25);
    osc.connect(gain).connect(ctx.destination);
    osc.onended = () => void ctx.close();
    osc.start();
    osc.stop(ctx.currentTime + 0.25);
  } catch {
    // Lecture bloquée sans interaction préalable : on reste silencieux.
  }
}

/**
 * Détecte un message entrant (hausse du total des non-lus après le montage), prévient
 * l'application et, si `notify`, sonne et fait clignoter le titre de l'onglet masqué.
 * Renvoie un compteur de hausses, pour rejouer le rebond du badge.
 */
export function useIncomingAlert(unreadCount: number, { open, notify, onIncoming }: Options) {
  const web = notify && Platform.OS === 'web' && typeof document !== 'undefined';
  const [previous, setPrevious] = useState(unreadCount);
  const [bumps, setBumps] = useState(0);
  const [blinking, setBlinking] = useState(false);
  // Comparaison au rendu précédent, faite pendant le rendu (pas d'effet en cascade).
  if (unreadCount !== previous) setPrevious(unreadCount);
  if (unreadCount > previous) {
    setBumps(bumps + 1);
    setBlinking(web && document.hidden);
  }

  const handled = useRef(0);
  useEffect(() => {
    if (bumps === handled.current) return;
    handled.current = bumps;
    onIncoming?.(unreadCount);
    if (web && (document.hidden || !open)) playBeep();
  }, [bumps, unreadCount, onIncoming, web, open]);

  const active = web && blinking && unreadCount > 0;

  useEffect(() => {
    if (!active) return;
    const original = document.title;
    const plural = unreadCount > 1 ? 'x' : '';
    const alert = `(${unreadCount}) Nouveau${plural} message${unreadCount > 1 ? 's' : ''}`;
    let showAlert = true;
    document.title = alert;
    const timer = setInterval(() => {
      showAlert = !showAlert;
      document.title = showAlert ? alert : original;
    }, 1000);
    const onVisible = () => !document.hidden && setBlinking(false);
    document.addEventListener('visibilitychange', onVisible);
    return () => {
      clearInterval(timer);
      document.removeEventListener('visibilitychange', onVisible);
      document.title = original;
    };
  }, [active, unreadCount]);

  return bumps;
}
