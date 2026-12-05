import { expect, test } from '@playwright/test';
import { watchConsole } from './support';

/** The most words the home page shows in `<main>`, without code and the FAQ. */
const WORD_BUDGET = 600;

test('the home page hydrates without console errors', async ({ page }) => {
  const messages = watchConsole(page);
  await page.goto('/');
  await expect(page.locator('.hero-title')).toBeVisible();
  // The hero graph reruns one change by itself, so wait for it to finish.
  await page.waitForTimeout(3500);
  expect(messages).toEqual([]);
});

test('the home page text stays within the budget', async ({ page }) => {
  await page.goto('/');
  const words = await page.locator('main').evaluate(main => {
    const copy = main.cloneNode(true);
    if (!(copy instanceof HTMLElement)) {
      return 0;
    }
    for (const skipped of copy.querySelectorAll(
      'pre, code, svg, script, style, #faq',
    )) {
      skipped.remove();
    }
    const text = copy.textContent.trim();
    return text ? text.split(/\s+/).length : 0;
  });
  expect(words).toBeGreaterThan(0);
  expect(words).toBeLessThanOrEqual(WORD_BUDGET);
});

test('the hero graph reruns only what is read', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/');
  const stage = page.locator('.hero-stage');
  const nodes = stage.locator('g.graph-node');
  const count = stage.locator('.stage-count');

  // The page starts on the end state of one change: three computeds reran.
  await expect(count).toHaveText('3 of 4 reran');

  // A write marks what depends on it stale and runs nothing.
  await stage.getByRole('button', { name: 'Increase price' }).click();
  await expect(count).toHaveText('0 of 4 reran');
  await expect(nodes.filter({ hasText: 'subtotal' })).toHaveClass(
    /status-dirty/,
  );
  await expect(nodes.filter({ hasText: 'discount' })).toHaveClass(
    /status-fresh/,
  );

  // Reading label reruns the chain it needs, and discount stays as it was.
  await stage.getByRole('button', { name: 'Read label' }).click();
  await expect(count).toHaveText('3 of 4 reran');
  await expect(nodes.filter({ hasText: 'label' })).toHaveClass(/status-fresh/);
});

test('the home page links its actions and answers its questions', async ({
  page,
}) => {
  await page.goto('/');
  const hero = page.locator('.hero');
  await expect(hero.getByRole('link', { name: 'Get started' })).toHaveAttribute(
    'href',
    '/docs/introduction',
  );
  await expect(
    hero.getByRole('link', { name: 'Open the explorer' }),
  ).toHaveAttribute('href', '/explorer');
  await expect(
    page.getByRole('link', { name: 'Read the comparison' }),
  ).toHaveAttribute('href', '/docs/comparison');
  await expect(page.locator('#faq details')).toHaveCount(5);
});
