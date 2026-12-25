import type { Product } from '../types/product.type';

const BASE_URL = 'https://fakestoreapi.com/products';

export async function getProducts(): Promise<Product[]> {
  const response = await fetch(BASE_URL);

  if (response.status === 404) return [];
  if (!response.ok) throw new Error(`Failed to load products: ${response.status}`);

  return response.json();
}
