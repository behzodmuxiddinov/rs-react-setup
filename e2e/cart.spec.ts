import { expect, test } from '@playwright/test';
import { addToCart, cartButton, openShop, productCard } from './shop';

test.beforeEach(async ({ page }) => {
  await openShop(page);
});

test('adds products to the cart', async ({ page }) => {
  await expect(cartButton(page)).toContainText('$0.00');

  await addToCart(page, 'Backpack');
  await addToCart(page, 'Lamp');
  await expect(cartButton(page)).toContainText('$29.50');

  await cartButton(page).click();
  const drawer = page.getByRole('dialog');
  await expect(drawer.getByRole('heading', { name: 'Backpack' })).toBeVisible();
  await expect(drawer.getByRole('heading', { name: 'Lamp' })).toBeVisible();
});

test('changes the quantity from the product card', async ({ page }) => {
  const card = productCard(page, 'Backpack');
  const increase = card.getByRole('button', { name: /^increase/iu });
  const decrease = card.getByRole('button', { name: /^decre/iu });

  await addToCart(page, 'Backpack');
  await increase.click();
  await expect(card.getByText('2', { exact: true })).toBeVisible();
  await expect(cartButton(page)).toContainText('$19.00');

  await decrease.click();
  await expect(cartButton(page)).toContainText('$9.50');

  await decrease.click();
  await expect(card.getByRole('button', { name: 'Add to cart' })).toBeVisible();
  await expect(cartButton(page)).toContainText('$0.00');
});

test('changes the quantity from the cart drawer', async ({ page }) => {
  await addToCart(page, 'Backpack');
  await cartButton(page).click();
  const drawer = page.getByRole('dialog');

  await drawer.getByRole('button', { name: /^increase/iu }).click();
  await expect(drawer.getByText('2', { exact: true })).toBeVisible();

  await drawer.getByRole('button', { name: /^remove/iu }).click();
  await expect(drawer.getByText(/cart is empty/iu)).toBeVisible();
});

test('keeps the cart across navigation', async ({ page }) => {
  await addToCart(page, 'Backpack');
  await expect(cartButton(page)).toContainText('$9.50');

  await page.goto('/this-page-does-not-exist');
  await expect(page.getByText('404')).toBeVisible();

  await page.getByRole('link', { name: 'Back to catalog' }).click();
  await expect(page).toHaveURL(/page=1/u);
  await expect(cartButton(page)).toContainText('$9.50');
  await expect(
    productCard(page, 'Backpack').getByRole('button', { name: /^increase/iu }),
  ).toBeVisible();
});
