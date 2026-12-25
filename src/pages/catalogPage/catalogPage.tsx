import { useLoaderData } from 'react-router';
import type { catalogLoader } from './catalogLoader';
import type { Product } from '../../types/product.type';
import { ProductCard } from '../../components/productCard';
import { useCartStore } from '../../store/useCartStore';

export const CatalogPage = () => {
  const data = useLoaderData<typeof catalogLoader>();
  const items = useCartStore((state) => state.items);
  const addToCart = useCartStore((state) => state.addToCart);
  const decreaseQuantity = useCartStore((state) => state.decreaseQuantity);
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-5">
      {data.map((product: Product) => (
        <ProductCard
          key={product.id}
          product={product}
          quantity={items.find((item) => item.id === product.id)?.quantity ?? 0}
          onAdd={addToCart}
          onDecrease={decreaseQuantity}
        />
      ))}
    </div>
  );
};
