import { render, screen } from '@testing-library/react';
import { createMemoryRouter, RouterProvider } from 'react-router';
import { describe, expect, test, vi } from 'vitest';
import type { Product } from '../../types/product.type';
import { CatalogPage } from './catalogPage';

vi.mock('../../components/productCard', () => ({
  ProductCard: ({ product }: { product: Product }) => (
    <article data-testid="product-card">{product.id}</article>
  ),
}));

const products = [{ id: 1 }, { id: 2 }, { id: 3 }] as unknown as Product[];

const renderCatalog = (data: Product[]) => {
  const router = createMemoryRouter([{ id: 'catalog', path: '/', element: <CatalogPage /> }], {
    hydrationData: { loaderData: { catalog: data } },
  });

  return render(<RouterProvider router={router} />);
};

describe('CatalogPage', () => {
  test('renders a card for each product, in order', () => {
    renderCatalog(products);

    const cards = screen.getAllByTestId('product-card');

    expect(cards.map((card) => card.textContent)).toEqual(['1', '2', '3']);
  });

  test('renders no cards when there are no products', () => {
    renderCatalog([]);

    expect(screen.queryAllByTestId('product-card')).toHaveLength(0);
  });
});
