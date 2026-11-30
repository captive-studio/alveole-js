import { useEffect } from 'react';

const STYLE_ID = 'alveole-chat-widget-motion';

/* Habillage web seulement : les animations passent par Tamagui (`animer` + `enterStyle`)
   pour tourner aussi en natif et sur tous les navigateurs. */
export const CHAT_MOTION_CSS = `
.alveole-chat-unread typography:first-child { font-weight: var(--typography-corps-de-texte-sm-bold-font-weight) !important; }
.alveole-chat-item typography:first-child {
  display: -webkit-box; -webkit-box-orient: vertical; -webkit-line-clamp: 2; overflow: hidden; overflow-wrap: anywhere;
}
.alveole-chat-bubble::before {
  content: ''; position: absolute; bottom: 0; width: 14px; height: 18px; background: inherit;
  clip-path: path('M 8 0 C 8 8 6 14 0 18 C 8 18 14 15 14 10 L 14 0 Z'); pointer-events: none;
}
.alveole-chat-bubble-operator::before { left: -6px; }
.alveole-chat-bubble-client::before { right: -6px; transform: scaleX(-1); }
.alveole-chat-composer form-control-text-input-inner { border: 0 !important; box-shadow: none !important; background: transparent !important; }
.alveole-chat-composer textarea { height: 56px !important; min-height: 56px !important; padding: 6px 8px !important; }
.alveole-chat-new-action::before {
  content: ''; position: absolute; inset: -24px 16px 0 0; z-index: -1; pointer-events: none;
  background: linear-gradient(to bottom, transparent, color-mix(in srgb, var(--background-default-grey) 65%, transparent) 80%);
  -webkit-backdrop-filter: blur(4px); backdrop-filter: blur(4px);
  -webkit-mask-image: linear-gradient(to bottom, transparent, black 40%); mask-image: linear-gradient(to bottom, transparent, black 40%);
}
.alveole-chat-text { min-width: 0; max-width: 100%; white-space: pre-wrap; overflow-wrap: anywhere; }

.alveole-chat-aurora {
  position: absolute; inset: -40% -20% auto; height: 260px; z-index: 0;
  background:
    radial-gradient(closest-side at 30% 60%, rgba(147, 134, 197, .45), transparent 70%),
    radial-gradient(closest-side at 75% 40%, rgba(159, 216, 180, .3), transparent 70%);
  filter: blur(20px);
}
.alveole-chat-panel > :not(.alveole-chat-aurora) { z-index: 1; }
`;

/** Injecte une seule fois la feuille du widget côté web ; sans effet en natif. */
export function useChatMotion() {
  useEffect(() => {
    if (typeof document === 'undefined' || document.getElementById(STYLE_ID)) return;
    const style = document.createElement('style');
    style.id = STYLE_ID;
    style.textContent = CHAT_MOTION_CSS;
    document.head.appendChild(style);
  }, []);
}
