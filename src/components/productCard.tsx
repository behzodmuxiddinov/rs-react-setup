import { useCartStore } from '../store/useCartStore';
import type { Product } from '../types/product.type';
import { QuantityStepper } from './quantityStepper';
import { TINT_CLASSES } from '../constants/tintClasses';

type ProductCardProps = {
  product: Product;
};

export const ProductCard = ({ product }: ProductCardProps) => {
  const { id, image, price, title } = product;
  const quantity = useCartStore((s) => s.items.find((i) => i.id === id)?.quantity ?? 0);
  const addToCart = useCartStore((s) => s.addToCart);
  const onDecrease = useCartStore((s) => s.decreaseQuantity);

  const tintClass = TINT_CLASSES[id % TINT_CLASSES.length];
  const formattedPrice = price.toFixed(2);
  return (
    <article className="flex h-full flex-col gap-space-3 rounded-md border border-line bg-surface p-space-3 transition-colors">
      <div
        className={`flex aspect-square w-full items-center justify-center overflow-hidden rounded-md p-space-6 ${tintClass}`}
      >
        <img
          src={image}
          alt={title}
          className="h-full w-full object-contain transition-transform duration-200 group-hover:scale-105"
        />
      </div>
      <div className="flex flex-1 flex-col justify-between gap-space-2">
        <h3 className="text-sm font-medium capitalize text-fg" title={title}>
          {title}
        </h3>
        <div className="flex items-end justify-between gap-space-3">
          <p className="text-sm text-fg-muted">${formattedPrice}</p>
          {quantity > 0 ? (
            <QuantityStepper
              value={quantity}
              label={title}
              onDecrease={() => onDecrease(product.id)}
              onIncrease={() => addToCart(product)}
            />
          ) : (
            <button
              type="button"
              onClick={() => addToCart?.(product)}
              className="h-control shrink-0 cursor-pointer rounded-md border border-line bg-surface px-space-4 text-sm font-medium text-fg transition-colors hover:border-accent hover:bg-accent hover:text-on-accent"
            >
              Add to cart
            </button>
          )}
        </div>
      </div>
    </article>
  );
};
