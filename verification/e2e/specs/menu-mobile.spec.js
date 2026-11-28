// Sur téléphone, le menu s'ouvre sur toutes les rubriques, même depuis une page rangée dans une rubrique.
const { test, expect } = require('../support/fixtures');

test.use({ viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true });

test('le menu mobile montre toutes les rubriques, la rubrique en cours en évidence', async ({ visiteur, page }) => {
  await visiteur.ouvrir('/glossaire/');
  await page.locator('label.md-header__button[for=__drawer]').click();
  const menu = page.locator('.md-nav--primary');
  for (const rubrique of ['Démarrer', 'Affiliations', 'Adhésions et licences', 'Facturation et comptabilité', 'Paramétrage']) {
    await expect(menu.locator(':scope > .md-nav__list > .md-nav__item .md-nav__link').filter({ hasText: rubrique }).first()).toBeVisible();
  }
  await expect(menu.locator(':scope > .md-nav__list > .md-nav__item--active .md-nav__link').first()).toContainText('Démarrer');

  // Ouvrir une rubrique fonctionne toujours, et le menu rouvert repart de la liste complète
  await menu.locator(':scope > .md-nav__list > .md-nav__item .md-nav__link', { hasText: 'Affiliations' }).first().click();
  await expect(menu.getByRole('link', { name: 'Gérer les affiliations' })).toBeVisible();
  await page.locator('.md-overlay').click({ position: { x: 380, y: 400 }, force: true });
  await page.locator('label.md-header__button[for=__drawer]').click();
  await expect(menu.locator(':scope > .md-nav__list > .md-nav__item .md-nav__link', { hasText: 'Paramétrage' }).first()).toBeVisible();
});

test('sur ordinateur, le menu latéral garde ses sous-rubriques ouvertes', async ({ visiteur, page }) => {
  await page.setViewportSize({ width: 1400, height: 900 });
  await visiteur.ouvrir('/adhesions-lots/');
  await expect(page.locator('.md-sidebar--primary').getByRole('link', { name: /Lots/ }).first()).toBeVisible();
});
