import { expect, test } from '@playwright/test';

test('the header button opens search with results', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('button', { name: 'Search docs' }).click();
  await page.getByPlaceholder('Search the docs').fill('observe');
  await expect(page.locator('.search-result').first()).toBeVisible();

  // Closing keeps the dialog mounted, hidden once its transition ends.
  await page.keyboard.press('Escape');
  await expect(page.locator('.search-panel')).toBeHidden();
  await expect(page.locator('.search')).not.toHaveAttribute('tc-expanded');
});

test('search finds a page and opens it', async ({ page }) => {
  await page.goto('/');
  await page.keyboard.press('/');
  await page.getByPlaceholder('Search the docs').fill('lazy atom');
  await expect(page.locator('.search-result').first()).toBeVisible();
  await page.keyboard.press('Enter');
  await expect(page).toHaveURL(/\/docs\/lazy-atoms/);
});

test('the theme toggle switches and remembers the choice', async ({ page }) => {
  await page.emulateMedia({ colorScheme: 'light' });
  await page.goto('/');
  const html = page.locator('html');

  await page.getByRole('button', { name: 'Switch to dark theme' }).click();
  await expect(html).toHaveAttribute('data-theme', 'dark');

  await page.reload();
  await expect(html).toHaveAttribute('data-theme', 'dark');
});

test('the mobile drawer opens the docs navigation', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/docs/introduction');

  await page.getByRole('button', { name: 'Open navigation' }).click();
  const drawer = page.getByRole('dialog', { name: 'Navigation' });
  await expect(drawer).toBeVisible();

  await drawer.getByRole('link', { name: 'Atoms', exact: true }).click();
  await expect(page).toHaveURL(/\/docs\/atoms/);
  await expect(drawer).toBeHidden();
});

test('the header marks the current page', async ({ page }) => {
  await page.goto('/explorer');
  const nav = page.getByRole('navigation', { name: 'Main' });
  await expect(nav.getByRole('link', { name: 'Explorer' })).toHaveAttribute(
    'aria-current',
    'page',
  );
  await expect(nav.getByRole('link', { name: 'Docs' })).not.toHaveAttribute(
    'aria-current',
    'page',
  );

  await page.goto('/docs/comparison');
  await expect(nav.getByRole('link', { name: 'Compare' })).toHaveAttribute(
    'aria-current',
    'page',
  );
  await expect(nav.getByRole('link', { name: 'Docs' })).not.toHaveAttribute(
    'aria-current',
    'page',
  );
});

test('the package manager pick switches the command and is remembered', async ({
  page,
}) => {
  await page.goto('/');
  const hero = page.locator('.hero');
  await expect(hero.locator('[data-pm-command="npm"]')).toBeVisible();

  await hero.getByRole('button', { name: 'pnpm' }).click();
  await expect(hero.locator('[data-pm-command="pnpm"]')).toBeVisible();
  await expect(hero.locator('[data-pm-command="npm"]')).toBeHidden();

  await page.reload();
  await expect(page.locator('html')).toHaveAttribute('data-pm', 'pnpm');
  await expect(hero.locator('[data-pm-command="pnpm"]')).toBeVisible();
});

test('a copy button reports the result and goes back', async ({
  context,
  page,
}) => {
  await context.grantPermissions(['clipboard-read', 'clipboard-write']);
  await page.goto('/');
  const button = page.locator('.hero [data-pm-command="npm"] [data-copy]');
  await button.click();
  await expect(button).toHaveAttribute('data-state', 'done');
  await expect(button).toHaveAttribute('aria-label', 'Copied');
  expect(await page.evaluate(async () => navigator.clipboard.readText())).toBe(
    'npm install atemno',
  );
  await expect(button).toHaveAttribute('aria-label', 'Copy', {
    timeout: 3000,
  });
});
