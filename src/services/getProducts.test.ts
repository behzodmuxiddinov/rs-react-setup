import { afterEach, beforeEach, describe, expect, test, vi } from 'vitest';
import { getProducts } from './catalogService';

const fetchMock = vi.fn<typeof fetch>();

beforeEach(() => {
  fetchMock.mockReset();
  vi.stubGlobal('fetch', fetchMock);
});

afterEach(() => {
  vi.unstubAllGlobals();
});

describe('getProducts', () => {
  test('requests the products and returns them', async () => {
    const products = [{ id: 1, title: 'Backpack' }];
    fetchMock.mockResolvedValue(Response.json(products));

    await expect(getProducts()).resolves.toEqual(products);
    expect(fetchMock).toHaveBeenCalledExactlyOnceWith('https://fakestoreapi.com/products');
  });

  test('returns an empty list on 404', async () => {
    fetchMock.mockResolvedValue(new Response('Not found', { status: 404 }));

    await expect(getProducts()).resolves.toEqual([]);
  });

  test.each([400, 500, 503])('throws an error with the status on %i', async (status) => {
    fetchMock.mockResolvedValue(new Response(null, { status }));

    await expect(getProducts()).rejects.toThrow(`Failed to load products: ${status}`);
  });

  test('passes on network errors', async () => {
    fetchMock.mockRejectedValue(new TypeError('Failed to fetch'));

    await expect(getProducts()).rejects.toThrow('Failed to fetch');
  });
});
