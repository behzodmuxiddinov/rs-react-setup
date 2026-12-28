import { getProducts } from '../../services/catalogService';
import type { Product } from '../../types/product.type';

export async function catalogLoader(): Promise<Product[]> {
  const data = await getProducts();
  return data;
}
