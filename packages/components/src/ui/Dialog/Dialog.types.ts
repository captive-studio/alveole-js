import type React from 'react';

export type DialogSize = 'sm' | 'md' | 'lg';

export type DialogProps = {
  open: boolean;
  /** Appelé par la croix, le voile et Échap, et par le glissement vers le bas sur mobile. */
  onClose: () => void;
  /** Titre affiché, qui nomme aussi la modale pour les lecteurs d'écran. */
  title: string;
  /** Précision sous le titre. */
  subtitle?: string;
  children: React.ReactNode;
  /** Pied toujours visible, aligné à droite : en général les boutons d'action. */
  footer?: React.ReactNode;
  /** Largeur de la fenêtre, sans effet sur mobile. */
  size?: DialogSize;
  /** `false` retire la croix et bloque toutes les fermetures de l'utilisateur, le temps d'un traitement par exemple. */
  dismissible?: boolean;
};

/** Ce que reçoivent les deux vues, en plus des props publiques. */
export type DialogVueProps = DialogProps & {
  /** Vrai quand Échap doit rester sans effet. */
  estRetenue: () => boolean;
  /** Vrai quand un clic hors de la modale doit rester sans effet. */
  estClicRetenu: () => boolean;
};
