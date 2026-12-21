import { test, expect } from '@playwright/test';
import { mockApi } from './support/mockApi';

test.beforeEach(async ({ page }) => {
  await mockApi(page);
});

test.describe('Pagination', () => {
  test('moves to the next page with the Next link', async ({ page }) => {
    await page.goto('/characters?page=1');
    await expect(page.getByRole('link', { name: /Character 1\b/u })).toBeVisible();

    await page.getByRole('link', { name: /next/iu }).click();

    await expect(page).toHaveURL(/[?&]page=2\b/u);
    await expect(page.getByRole('link', { name: 'Page 2' })).toHaveAttribute(
      'aria-current',
      'page',
    );
    await expect(page.getByRole('link', { name: /Character 5\b/u })).toBeVisible();
    await expect(page.getByRole('link', { name: /Character 1\b/u })).toBeHidden();
  });

  test('jumps straight to a numbered page', async ({ page }) => {
    await page.goto('/characters?page=1');

    await page.getByRole('link', { name: 'Page 3' }).click();

    await expect(page).toHaveURL(/[?&]page=3\b/u);
    await expect(page.getByRole('link', { name: /Character 9\b/u })).toBeVisible();
  });

  test('opens the page given in the URL', async ({ page }) => {
    await page.goto('/characters?page=2');

    await expect(page.getByRole('link', { name: /Character 5\b/u })).toBeVisible();
    await expect(page.getByRole('link', { name: 'Page 2' })).toHaveAttribute(
      'aria-current',
      'page',
    );
  });
});
