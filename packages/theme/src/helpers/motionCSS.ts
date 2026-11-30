import { MotionDuration } from '../constants/Motion';

const variables = (duree: (ms: number) => number) =>
  Object.entries(MotionDuration)
    .map(([cle, ms]) => `--motion-${cle}: ${duree(ms)}ms;`)
    .join(' ');

/**
 * Les durées de mouvement en variables CSS, ramenées à zéro quand le système demande de réduire
 * les animations. Seules les variables changent (ADR 0008) : aucun élément de l'application n'est visé.
 */
export const generateMotionCSS = (): string =>
  `:root { ${variables(ms => ms)} } @media (prefers-reduced-motion: reduce) { :root { ${variables(() => 0)} } }`;
