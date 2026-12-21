import { test, expect, type Page } from '@playwright/test';
import { mockApi } from './support/mockApi';

const detailsPanel = (page: Page) => page.getByRole('complementary', { name: 'Character details' });

test.beforeEach(async ({ page }) => {
  await mockApi(page);
});

test.describe('Details view', () => {
  test('opens details beside the list and keeps the query', async ({ page }) => {
    await page.goto('/characters?page=1');

    await page.getByRole('link', { name: /Character 2\b/u }).click();

    await expect(page).toHaveURL(/\/characters\/2\?page=1$/u);
    await expect(detailsPanel(page).getByRole('heading', { name: 'Character 2' })).toBeVisible();
    await expect(page.getByRole('link', { name: /Character 1\b/u })).toBeVisible();
  });

  test('closes details and keeps the query', async ({ page }) => {
    await page.goto('/characters/2?page=1');
    await expect(detailsPanel(page)).toBeVisible();

    await page.getByRole('link', { name: 'Close details' }).click();

    await expect(page).toHaveURL(/\/characters\?page=1$/u);
    await expect(detailsPanel(page)).toBeHidden();
    await expect(page.getByRole('link', { name: /Character 1\b/u })).toBeVisible();
  });

  test('keeps details open while paging the list', async ({ page }) => {
    await page.goto('/characters/1?page=1');
    await expect(detailsPanel(page).getByRole('heading', { name: 'Character 1' })).toBeVisible();

    await page.getByRole('link', { name: /next/iu }).click();

    await expect(page).toHaveURL(/\/characters\/1\?page=2$/u);
    await expect(detailsPanel(page).getByRole('heading', { name: 'Character 1' })).toBeVisible();
  });
});
