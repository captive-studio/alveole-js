import AxeBuilder from '@axe-core/playwright';
import type { Page } from '@playwright/test';
import type { Result } from 'axe-core';

const LOCAL_HOSTS = new Set(['localhost', '127.0.0.1']);

// La colonne du catalogue, identique d'une fiche à l'autre.
const NAVIGATION = 'nav';

// axe descend dans les iframes. Les stories qui en embarquent une vers un service tiers
// (Metabase) faisaient donc auditer du HTML distant : des violations qui ne sont pas les
// nôtres, et intermittentes selon que le chargement distant avait abouti avant le scan.
// L'iframe reste vide, mais les règles portant sur l'élément <iframe> lui-même, celui que
// le design system produit, restent évaluées. À installer une fois par page.
export async function blockThirdParties(page: Page): Promise<void> {
  await page.route('**/*', route =>
    LOCAL_HOSTS.has(new URL(route.request().url()).hostname) ? route.continue() : route.abort(),
  );
}

// L'app est hydratée côté client : au `load`, le document ne contient encore que la
// coquille, et auditer là ne verrait aucun composant. On attend le premier titre rendu
// plutôt qu'un délai fixe. Les pages d'index n'en ont pas : leur absence n'est pas une
// erreur, l'audit qui suit se chargera de constater ce qui est effectivement rendu.
export async function openRoute(page: Page, route: string): Promise<void> {
  await page.goto(route);
  await page
    .getByRole('heading')
    .first()
    .waitFor({ timeout: 10_000 })
    .catch(() => undefined);

  // Le titre rendu ne dit rien des images. expo-image passe par un placeholder puis une
  // transition avant de poser son <img> définitif, et le nombre d'éléments présents dans le
  // DOM dépend donc de l'avancement du chargement : la fiche Image comptait 5 violations
  // image-alt en local et 8 en CI. `complete` passe à vrai aussi bien sur une image chargée
  // que sur une image en échec, ce qui rend l'attente sûre malgré le trafic tiers coupé.
  // Une image `loading="lazy"` sous le pli ne se charge jamais, <main> défilant dans son
  // conteneur sans qu'on le fasse défiler : elle restait incomplète et les fiches Image et
  // Card épuisaient les 15 s (ALV-184). Elle passe donc en chargement immédiat, à chaque
  // sondage puisque expo-image pose ses <img> au fil de sa transition.
  await page
    .waitForFunction(
      () => {
        const images = Array.from(document.images);
        images.forEach(image => {
          image.loading = 'eager';
        });

        return images.every(image => image.complete);
      },
      null,
      { timeout: 15_000 },
    )
    .catch(() => undefined);
}

// axe détaille par défaut chaque nœud des règles passées et incomplètes, que l'audit ne lit
// jamais : il ne compare que les violations. `resultTypes` limite ce détail aux violations sans
// rien retirer des règles évaluées. Mesuré en local sur les 76 pages : 3,5 s d'axe par page
// sur ~6 s, ramenées à 1,9 s (ALV-184).
function violationsOnlyAxe(page: Page): AxeBuilder {
  return new AxeBuilder({ page }).options({ resultTypes: ['violations'] });
}

// La colonne liste les 75 fiches et pèse les deux tiers du DOM d'une fiche simple : la
// relire à chaque page revenait à payer 75 fois le même audit. Elle est auditée à part.
export async function auditPage(page: Page): Promise<Result[]> {
  const { violations } = await violationsOnlyAxe(page).exclude(NAVIGATION).analyze();

  return violations;
}

// La colonne n'est pas la même selon la page : elle marque l'entrée courante. L'auditer
// depuis une fiche couvre donc un état que la page d'index ne montre jamais.
export async function auditNavigation(page: Page): Promise<Result[]> {
  const { violations } = await violationsOnlyAxe(page).include(NAVIGATION).analyze();

  return violations;
}

// Une modale ouverte, seule : la fiche derrière elle est déjà auditée fermée.
export async function auditModale(page: Page, titre: string): Promise<Result[]> {
  const modale = page.getByRole('dialog', { name: titre, exact: true });
  await modale.evaluate(element => element.setAttribute('data-modale-auditee', ''));
  const { violations } = await violationsOnlyAxe(page).include('[data-modale-auditee]').analyze();

  return violations;
}

export async function auditRoute(page: Page, route: string): Promise<Result[]> {
  await openRoute(page, route);

  return auditPage(page);
}
