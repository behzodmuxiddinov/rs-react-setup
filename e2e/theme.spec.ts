import { expect, test } from '@playwright/test';
import { openShop } from './shop';

test('toggles the theme and remembers it after a reload', async ({ page }) => {
  const html = page.locator('html');
  await openShop(page);
  await expect(html).not.toHaveAttribute('data-theme');

  await page.getByRole('button', { name: 'switch to dark mode' }).click();
  await expect(html).toHaveAttribute('data-theme', 'dark');

  await page.reload();
  await expect(html).toHaveAttribute('data-theme', 'dark');

  await page.getByRole('button', { name: 'switch to light mode' }).click();
  await expect(html).not.toHaveAttribute('data-theme');
});
