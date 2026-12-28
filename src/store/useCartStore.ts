import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { Product } from '../types/product.type';

export interface CartItem extends Product {
  quantity: number;
}

export interface CartState {
  items: CartItem[];
  addToCart: (product: Product) => void;
  decreaseQuantity: (id: number) => void;
  removeFromCart: (id: number) => void;
  clearCart: () => void;
}

export const useCartStore = create<CartState>()(
  persist(
    (set) => ({
      items: [],

      addToCart: (product) =>
        set((state) => {
          const exists = state.items.some((item) => item.id === product.id);

          return {
            items: exists
              ? state.items.map((item) =>
                  item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item,
                )
              : [...state.items, { ...product, quantity: 1 }],
          };
        }),

      decreaseQuantity: (id) =>
        set((state) => ({
          items: state.items
            .map((item) => (item.id === id ? { ...item, quantity: item.quantity - 1 } : item))
            .filter((item) => item.quantity > 0),
        })),

      removeFromCart: (id) =>
        set((state) => ({
          items: state.items.filter((item) => item.id !== id),
        })),

      clearCart: () => set({ items: [] }),
    }),
    { name: 'cart' },
  ),
);

export const selectTotalCount = (state: CartState) =>
  state.items.reduce((sum, item) => sum + item.quantity, 0);

export const selectTotalPrice = (state: CartState) =>
  state.items.reduce((sum, item) => sum + item.price * item.quantity, 0);
