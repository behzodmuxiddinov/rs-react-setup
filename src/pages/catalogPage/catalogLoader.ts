import { getProducts } from '../../services/catalogService';

export async function catalogLoader() {
  const data = await getProducts();
  return data;
}
