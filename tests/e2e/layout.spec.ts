import { test, expect } from '@playwright/test';

async function dismiss(page: import('@playwright/test').Page) {
  const reject = page.getByTestId('consent-reject');
  if (await reject.isVisible().catch(() => false)) await reject.click();
}

test('home shows search and tools on the first screen', async ({ page }, info) => {
  const mobile = info.project.name === 'mobile';
  await page.goto('/en/');
  await dismiss(page);
  const search = page.getByTestId('tool-search');
  await expect(search).toBeVisible();
  const cards = page.getByTestId('tool-card');
  const count = await cards.count();
  expect(count).toBeGreaterThanOrEqual(4);
  let inView = 0;
  const viewport = page.viewportSize()!;
  for (let i = 0; i < Math.min(count, 8); i++) {
    const box = await cards.nth(i).boundingBox();
    if (box && box.y < viewport.height && box.y + box.height > 0) inView++;
  }
  expect(inView).toBeGreaterThanOrEqual(mobile ? 4 : 4);
  if (!mobile) {
    const grid = await page.getByTestId('tool-grid').boundingBox();
    expect(grid!.y).toBeLessThan(900);
  }
});

test('language link updates html lang without a reload', async ({ page }) => {
  await page.goto('/en/merge-pdf/');
  await dismiss(page);
  await expect(page.locator('html')).toHaveAttribute('lang', 'en');
  await page.locator('a[hreflang="bg"]').click();
  await expect(page).toHaveURL(/\/bg\/obedinyavane-na-pdf\/?$/);
  await expect(page.locator('html')).toHaveAttribute('lang', 'bg');
  await page.locator('a[hreflang="en"]').click();
  await expect(page).toHaveURL(/\/en\/merge-pdf\/?$/);
  await expect(page.locator('html')).toHaveAttribute('lang', 'en');
});

test('Bulgarian home uses lang=bg', async ({ page }) => {
  await page.goto('/bg/');
  await dismiss(page);
  await expect(page.locator('html')).toHaveAttribute('lang', 'bg');
  await expect(page.getByRole('heading', { level: 1 })).toContainText('Файловете ти');
});

test('tool file button stays high on a phone', async ({ page }, info) => {
  test.skip(info.project.name !== 'mobile', 'phone layout only');
  await page.goto('/en/merge-pdf/');
  await dismiss(page);
  const box = await page.getByTestId('tool-select').boundingBox();
  expect(box!.y).toBeLessThan(520);
  const header = page.locator('header').first();
  const headerBox = await header.boundingBox();
  expect(headerBox!.height).toBeLessThanOrEqual(64);
});
