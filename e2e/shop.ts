import type { Page } from '@playwright/test';

const products = [
  { id: 1, title: 'Backpack', price: 9.5 },
  { id: 2, title: 'Lamp', price: 20 },
].map((product) => ({
  ...product,
  description: `${product.title} description`,
  category: 'test',
  image: 'data:image/gif;base64,R0lGODlhAQABAAAAACwAAAAAAQABAAA=',
  rating: { rate: 4, count: 10 },
}));

export const openShop = async (page: Page) => {
  await page.route('https://fakestoreapi.com/products', (route) =>
    route.fulfill({ json: products }),
  );
  await page.goto('/');
};

export const productCard = (page: Page, title: string) =>
  page.getByRole('article').filter({ has: page.getByRole('heading', { name: title }) });

export const cartButton = (page: Page) =>
  page.getByRole('banner').getByRole('button', { name: /\$/u });

export const addToCart = (page: Page, title: string) =>
  productCard(page, title).getByRole('button', { name: 'Add to cart' }).click();
