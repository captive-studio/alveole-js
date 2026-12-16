import { expect, test, type Page } from '@playwright/test';
import { blockThirdParties, openRoute } from './audit';

// Ce que jsdom ne sait pas établir sur la modale : sa forme selon la largeur, ce qui défile, les
// clics sur le voile, et le menu d'un Select qui sort du corps (ALV-160).

const MOBILE = { width: 390, height: 844 };

const ouvrir = async (page: Page, bouton: string, titre: string) => {
  await openRoute(page, '/components/Dialog');
  await page.getByRole('main').getByRole('button', { name: bouton, exact: true }).click();
  const modale = page.getByRole('dialog', { name: titre, exact: true });
  await expect(modale).toBeInViewport();
  return modale;
};

// L'animation d'ouverture déplace la modale : on attend que sa boîte ne bouge plus.
const boiteStable = async (page: Page, titre: string) => {
  const modale = page.getByRole('dialog', { name: titre, exact: true });
  let precedente = '';
  await expect
    .poll(async () => {
      const boite = JSON.stringify(await modale.boundingBox());
      const stable = boite === precedente;
      precedente = boite;
      return stable;
    })
    .toBe(true);
  return (await modale.boundingBox())!;
};

test.beforeEach(async ({ page }) => {
  await blockThirdParties(page);
});

test('centre la fenêtre sur bureau et la ferme au clic sur le voile', async ({ page }) => {
  const modale = await ouvrir(page, 'Ouvrir la modale', 'Proposition commerciale');
  const { x, width } = await boiteStable(page, 'Proposition commerciale');
  expect(width).toBe(560);
  expect(x + width / 2).toBeCloseTo(page.viewportSize()!.width / 2, 0);

  await page.mouse.click(5, 5);
  await expect(modale).toBeHidden();
});

test('colle le panneau au bas de l’écran sur mobile et le ferme au clic sur le voile', async ({ page }) => {
  await page.setViewportSize(MOBILE);
  const modale = await ouvrir(page, 'Ouvrir la modale', 'Proposition commerciale');
  const { y, width } = await boiteStable(page, 'Proposition commerciale');
  expect(width).toBe(MOBILE.width);
  expect(y).toBeGreaterThan(MOBILE.height / 2);

  await page.mouse.click(5, 5);
  await expect(modale).not.toBeInViewport();
});

for (const [forme, taille] of [
  ['la fenêtre', { width: 1280, height: 720 }],
  ['le panneau', MOBILE],
] as const) {
  test(`fait défiler le corps seul dans ${forme}`, async ({ page }) => {
    await page.setViewportSize(taille);
    const modale = await ouvrir(page, 'Ouvrir un contenu long', 'Conditions générales');
    await boiteStable(page, 'Conditions générales');
    const dernier = modale.getByText('Article 60', { exact: true });
    await expect(dernier).not.toBeInViewport();

    await modale.getByText('Article 5', { exact: true }).hover();
    await page.mouse.wheel(0, 5000);

    await expect(dernier).toBeInViewport();
    await expect(modale.getByText('Conditions générales', { exact: true })).toBeInViewport({ ratio: 1 });
    await expect(modale.getByRole('button', { name: 'J’ai lu' })).toBeInViewport({ ratio: 1 });
  });

  test(`résiste au voile et à Échap quand la fermeture est bloquée dans ${forme}`, async ({ page }) => {
    await page.setViewportSize(taille);
    const modale = await ouvrir(page, 'Ouvrir sans fermeture', 'Choix obligatoire');
    const avant = await boiteStable(page, 'Choix obligatoire');

    await page.mouse.click(5, 5);
    await page.keyboard.press('Escape');
    // Le Sheet se refermait de lui-même : on laisse à l'animation le temps de le trahir.
    await page.waitForTimeout(600);
    expect(await modale.boundingBox()).toEqual(avant);

    await modale.getByRole('button', { name: 'Continuer' }).click();
    await expect(modale).not.toBeInViewport();
  });

  test(`sort le menu d'un Select sans fermer ${forme}`, async ({ page }) => {
    await page.setViewportSize(taille);
    const modale = await ouvrir(page, 'Inviter un membre', 'Inviter un membre');
    await boiteStable(page, 'Inviter un membre');
    // Sans recherche, l'`input` de react-select est un point invisible : on clique le champ.
    const champ = modale.locator('form-control-select-input');

    await champ.click();
    const option = page.getByRole('option', { name: 'Lecteur' });
    await expect(option).toBeInViewport({ ratio: 1 });
    await option.click();
    await expect(modale.getByText('Lecteur', { exact: true })).toBeInViewport();

    // Échap ferme le menu d'abord, la modale ensuite.
    await champ.click();
    await expect(option).toBeVisible();
    await page.keyboard.press('Escape');
    await expect(option).toBeHidden();
    await page.waitForTimeout(600);
    await expect(modale).toBeInViewport({ ratio: 1 });
    await page.keyboard.press('Escape');
    await expect(modale).not.toBeInViewport();
  });

  test(`ferme le menu seul au clic sur le voile dans ${forme}`, async ({ page }) => {
    await page.setViewportSize(taille);
    const modale = await ouvrir(page, 'Inviter un membre', 'Inviter un membre');
    await boiteStable(page, 'Inviter un membre');
    await modale.locator('form-control-select-input').click();
    const option = page.getByRole('option', { name: 'Lecteur' });
    await expect(option).toBeVisible();

    // Un appui tenu, comme un vrai doigt : le menu se ferme avant le clic.
    await page.mouse.click(5, 5, { delay: 100 });
    await expect(option).toBeHidden();
    await page.waitForTimeout(600);
    await expect(modale).toBeInViewport({ ratio: 1 });

    await page.mouse.click(5, 5, { delay: 100 });
    await expect(modale).not.toBeInViewport();
  });

  test(`rend le focus au bouton d'ouverture en fermant ${forme}`, async ({ page }) => {
    await page.setViewportSize(taille);
    await openRoute(page, '/components/Dialog');
    const bouton = page.getByRole('main').getByRole('button', { name: 'Ouvrir la modale', exact: true });
    await bouton.focus();
    await page.keyboard.press('Enter');
    await boiteStable(page, 'Proposition commerciale');

    await page.keyboard.press('Escape');
    await expect(bouton).toBeFocused();
  });
}

for (const [forme, taille] of [
  ['la fenêtre', { width: 1280, height: 720 }],
  ['le panneau', MOBILE],
] as const) {
  test(`garde la hauteur de ${forme} quand la croix disparaît le temps d'un traitement`, async ({ page }) => {
    await page.setViewportSize(taille);
    const modale = await ouvrir(page, 'Supprimer le projet', 'Supprimer le projet ?');
    const { height } = await boiteStable(page, 'Supprimer le projet ?');

    await modale.getByRole('button', { name: 'Supprimer' }).click();
    await expect(modale.getByRole('button', { name: 'Fermer' })).toBeHidden();
    expect((await modale.boundingBox())!.height).toBe(height);
  });
}

test('remonte le panneau entier au-dessus du clavier', async ({ page }) => {
  await page.setViewportSize(MOBILE);
  const modale = await ouvrir(page, 'Inviter un membre', 'Inviter un membre');
  const avant = await boiteStable(page, 'Inviter un membre');
  await modale.getByRole('textbox').first().focus();

  // Chrome de bureau n'a pas de clavier virtuel : on rétrécit la zone visible comme le ferait un mobile.
  const CLAVIER = 300;
  await page.evaluate(hauteur => {
    Object.defineProperty(window.visualViewport, 'height', { configurable: true, value: hauteur });
    window.visualViewport?.dispatchEvent(new Event('resize'));
  }, MOBILE.height - CLAVIER);

  await expect.poll(async () => (await modale.boundingBox())!.y).toBeLessThan(avant.y - CLAVIER / 2);
  await boiteStable(page, 'Inviter un membre');
  const pied = (await modale.getByRole('button', { name: 'Inviter', exact: true }).boundingBox())!;
  expect(pied.y + pied.height).toBeLessThanOrEqual(MOBILE.height - CLAVIER);
});
