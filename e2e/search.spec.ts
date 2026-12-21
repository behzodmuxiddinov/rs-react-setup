import { test, expect, type Page } from '@playwright/test';
import { mockApi } from './support/mockApi';

const searchInput = (page: Page) => page.getByRole('searchbox');

test.beforeEach(async ({ page }) => {
  await mockApi(page);
});

test.describe('Search', () => {
  test('filters the list and puts the query in the URL', async ({ page }) => {
    await page.goto('/characters?page=2');

    await searchInput(page).fill('1');

    await expect(page).toHaveURL(/[?&]search=1\b/u);
    await expect(page).toHaveURL(/[?&]page=1\b/u);
    await expect(page.getByRole('link', { name: /Character 10\b/u })).toBeVisible();
    await expect(page.getByRole('link', { name: /Character 2\b/u })).toBeHidden();
  });

  test('shows the empty state when nothing matches', async ({ page }) => {
    await page.goto('/characters?page=1');

    await searchInput(page).fill('nobody');

    await expect(page.getByText('No characters found')).toBeVisible();
  });

  test('restores the search from the URL after reload', async ({ page }) => {
    await page.goto('/characters?page=1&search=1');

    await expect(searchInput(page)).toHaveValue('1');
    await page.reload();
    await expect(searchInput(page)).toHaveValue('1');
    await expect(page.getByRole('link', { name: /Character 11\b/u })).toBeVisible();
  });
});
