const normaliser = (texte: string) => texte.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();

/**
 * Les pages dont le titre contient la saisie, sans tenir compte des accents ni de la casse,
 * les plus proches d'abord : titre qui commence par la saisie, puis titre le plus court.
 * Sans ce tri, « Input » coupait TextInput derrière les premiers résultats alphabétiques.
 */
export const pagesCherchees = <T extends { title: string }>(pages: T[], saisie: string, limite = 8): T[] => {
  const q = normaliser(saisie.trim());
  if (q === '') return [];
  const ecart = (page: T) => {
    const titre = normaliser(page.title);
    return (titre.startsWith(q) ? 0 : 1000) + titre.length;
  };
  return pages
    .filter(page => normaliser(page.title).includes(q))
    .sort((a, b) => ecart(a) - ecart(b))
    .slice(0, limite);
};
