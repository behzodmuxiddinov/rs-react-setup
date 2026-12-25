import type { Product } from '../types/product.type';
import { QuantityStepper } from './quantityStepper';

const TINT_CLASSES = [
  'bg-tint-1',
  'bg-tint-2',
  'bg-tint-3',
  'bg-tint-4',
  'bg-tint-5',
  'bg-tint-6',
] as const;

type ProductCardProps = {
  product: Product;
  quantity?: number;
  onAdd?: (product: Product) => void;
  onUpdateQuantity?: (productId: Product['id'], nextQuantity: number) => void;
};

export const ProductCard = ({
  product,
  quantity = 0,
  onAdd,
  onUpdateQuantity,
}: ProductCardProps) => {
  const { id, image, price, title } = product;
  const numericId =
    typeof id === 'number' && Number.isFinite(id)
      ? Math.trunc(Math.abs(id))
      : Math.abs(String(id).codePointAt(0) ?? 0);
  const tintClass = TINT_CLASSES[numericId % TINT_CLASSES.length];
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
              onChange={(nextQuantity) => onUpdateQuantity?.(id, nextQuantity)}
            />
          ) : (
            <button
              type="button"
              onClick={() => onAdd?.(product)}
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
