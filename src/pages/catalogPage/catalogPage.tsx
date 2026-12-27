import { useLoaderData } from 'react-router';
import type { catalogLoader } from './catalogLoader';
import type { Product } from '../../types/product.type';
import { ProductCard } from '../../components/productCard';

export const CatalogPage = () => {
  const data = useLoaderData<typeof catalogLoader>();
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-5">
      {data.map((product: Product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
};
