import React from 'react';

/**
 * Dit à un composant qu'il est dans une modale, dont le corps défile et coupe ce qui déborde.
 * Un menu ouvert s'y signale : Échap et un clic au dehors le ferment lui, pas la modale.
 */
export type Modale = {
  estMenuOuvert: () => boolean;
  signalerMenu: (id: string, ouvert: boolean) => void;
  /** Demande la fermeture, sans effet si la modale la bloque. */
  fermer: () => void;
};

export const ContexteModale = React.createContext<Modale | null>(null);
