export const RadiusList = {
  sm: 4,
  md: 6,
  lg: 10,
  full: 99999,
} as const;

// helpers
export type RadiusKey = keyof typeof RadiusList;
/** Valeurs en pixels, celles d'Alveole ou celles d'une application qui les surcharge. */
export type RadiusValues = Record<RadiusKey, number>;
export type Radius = number | `var(--radius-${RadiusKey})` | `calc(var(--radius-${RadiusKey}) + ${number}px)`;
