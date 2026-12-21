import { test, expect } from '@playwright/test';
import { mockApi } from './support/mockApi';

test.beforeEach(async ({ page }) => {
  await mockApi(page);
});

test.describe('404', () => {
  test('shows the not found page for an unknown URL', async ({ page }) => {
    await page.goto('/some/unknown/path');

    await expect(page.getByRole('heading', { name: /dimension doesn’t exist/iu })).toBeVisible();
    await expect(page.getByText('/some/unknown/path')).toBeVisible();
  });
});
