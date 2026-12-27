import { useEffect, useRef } from 'react';
import { useCartStore, type CartItem, type CartState } from '../store/useCartStore';
import { CartItemRow } from './cartItemRow';
import { CartFooter } from './cartFooter';
import { EmptyCartState } from './emptyCartState';
import { DrawerHeader } from './drawerHeader';
type CartDrawerProps = {
  isOpen: boolean;
  onClose: () => void;
};

export const CartDrawer = ({ isOpen, onClose }: CartDrawerProps) => {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const items: CartItem[] = useCartStore((state: CartState) => state.items);
  const addToCart = useCartStore((state: CartState) => state.addToCart);
  const decreaseQuantity = useCartStore((state: CartState) => state.decreaseQuantity);
  const removeProduct = useCartStore((state: CartState) => state.removeFromCart);
  const clearCart = useCartStore((state: CartState) => state.clearCart);
  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (isOpen && !dialog.open) {
      dialog.showModal();
    } else if (!isOpen && dialog.open) {
      dialog.close();
    }
  }, [isOpen]);
  if (!isOpen) return null;
  return (
    <dialog
      ref={dialogRef}
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      className="fixed inset-0 z-40 m-0 flex h-full max-h-none w-full max-w-none justify-end bg-overlay p-0 text-fg backdrop:bg-transparent"
    >
      <div className="flex h-full w-full max-w-drawer flex-col border-l border-line bg-surface text-fg">
        <DrawerHeader title="Cart" onClose={onClose} />
        <div className="flex-1 divide-y divide-line overflow-y-auto px-space-5">
          {items.length === 0 ? (
            <EmptyCartState />
          ) : (
            items.map((item) => (
              <CartItemRow
                key={item.id}
                item={item}
                onIncrease={() => addToCart(item)}
                onDecrease={() => decreaseQuantity(item.id)}
                onRemove={() => removeProduct(item.id)}
              />
            ))
          )}
        </div>
        {items.length > 0 && (
          <CartFooter subtotal={subtotal} onClear={clearCart} onCheckout={onClose} />
        )}
      </div>
    </dialog>
  );
};
