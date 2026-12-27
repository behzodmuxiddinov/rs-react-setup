import type { CartItem } from '../store/useCartStore';
import { QuantityStepper } from '../components/quantityStepper';
import type { Product } from '../types/product.type';
import { TINT_CLASSES } from '../constants/tintClasses';

export const getTintClass = (id: Product['id']) => {
  const numericId =
    typeof id === 'number' && Number.isFinite(id)
      ? Math.trunc(Math.abs(id))
      : [...String(id)].reduce((acc, ch) => (acc * 31 + (ch.codePointAt(0) ?? 0)) >>> 0, 0);

  return TINT_CLASSES[numericId % TINT_CLASSES.length];
};
type CartItemRowProps = {
  item: CartItem;
  onIncrease: () => void;
  onDecrease: () => void;
  onRemove: () => void;
};

export const CartItemRow = ({
  item: product,
  onIncrease,
  onDecrease,
  onRemove,
}: CartItemRowProps) => {
  const { quantity } = product;
  const lineTotal = (product.price * quantity).toFixed(2);
  const tintClass = getTintClass(product.id);

  return (
    <div className="flex items-center justify-between gap-space-3 py-space-4">
      <div className="flex min-w-0 flex-1 items-center gap-space-3">
        <div
          className={`flex h-thumb w-thumb shrink-0 items-center justify-center overflow-hidden rounded-md p-space-2 ${tintClass}`}
        >
          <img src={product.image} alt={product.title} className="h-full w-full object-contain" />
        </div>

        <div className="min-w-0 flex-1">
          <h3 className="truncate text-sm font-medium capitalize text-fg" title={product.title}>
            {product.title}
          </h3>
          <div className="mt-space-2">
            <QuantityStepper
              value={quantity}
              label={product.title}
              onIncrease={onIncrease}
              onDecrease={onDecrease}
            />
          </div>
        </div>
      </div>

      <div className="flex shrink-0 flex-col items-end gap-space-2">
        <span className="text-sm font-medium tabular-nums text-fg">${lineTotal}</span>
        <button
          type="button"
          onClick={onRemove}
          className="cursor-pointer text-xs text-fg-muted underline-offset-4 hover:text-fg hover:underline"
        >
          Remove
        </button>
      </div>
    </div>
  );
};
