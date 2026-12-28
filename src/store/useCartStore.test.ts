import { beforeEach, describe, expect, test } from 'vitest';
import type { Product } from '../types/product.type';
import { selectTotalCount, selectTotalPrice, useCartStore } from '../store/useCartStore';

const backpack = { id: 1, title: 'Backpack', price: 9.5 } as unknown as Product;
const lamp = { id: 2, title: 'Lamp', price: 20 } as unknown as Product;

const cart = () => useCartStore.getState();
const quantities = () => cart().items.map(({ id, quantity }) => ({ id, quantity }));

const fillCart = (backpacks: number, lamps: number) => {
  useCartStore.setState({
    items: [
      { ...backpack, quantity: backpacks },
      { ...lamp, quantity: lamps },
    ],
  });
};

beforeEach(() => {
  useCartStore.setState(useCartStore.getInitialState(), true);
  localStorage.clear();
});

describe('addToCart', () => {
  test('adds a new product with a quantity of 1', () => {
    cart().addToCart(backpack);

    expect(cart().items).toEqual([{ ...backpack, quantity: 1 }]);
  });

  test('increases only the matching product when it is already in the cart', () => {
    fillCart(1, 1);

    cart().addToCart(lamp);

    expect(quantities()).toEqual([
      { id: 1, quantity: 1 },
      { id: 2, quantity: 2 },
    ]);
  });
});

describe('decreaseQuantity', () => {
  test('decreases only the matching product', () => {
    fillCart(3, 2);

    cart().decreaseQuantity(1);

    expect(quantities()).toEqual([
      { id: 1, quantity: 2 },
      { id: 2, quantity: 2 },
    ]);
  });

  test('removes the product when its quantity reaches 0', () => {
    fillCart(1, 2);

    cart().decreaseQuantity(1);

    expect(quantities()).toEqual([{ id: 2, quantity: 2 }]);
  });
});

describe('removeFromCart and clearCart', () => {
  test('removeFromCart removes the product whatever its quantity', () => {
    fillCart(3, 2);

    cart().removeFromCart(1);

    expect(quantities()).toEqual([{ id: 2, quantity: 2 }]);
  });

  test('clearCart removes everything', () => {
    fillCart(3, 2);

    cart().clearCart();

    expect(cart().items).toEqual([]);
  });

  test('ignores products that are not in the cart', () => {
    fillCart(3, 2);

    cart().decreaseQuantity(99);
    cart().removeFromCart(99);

    expect(quantities()).toEqual([
      { id: 1, quantity: 3 },
      { id: 2, quantity: 2 },
    ]);
  });
});

describe('totals', () => {
  test('are 0 for an empty cart', () => {
    expect(selectTotalCount(cart())).toBe(0);
    expect(selectTotalPrice(cart())).toBe(0);
  });

  test('take quantities into account', () => {
    fillCart(3, 2);

    expect(selectTotalCount(cart())).toBe(5);
    expect(selectTotalPrice(cart())).toBeCloseTo(68.5);
  });
});

describe('saved cart', () => {
  test('is restored after a page reload', async () => {
    cart().addToCart(backpack);
    const saved = localStorage.getItem('cart');
    expect(saved).not.toBeNull();

    useCartStore.setState({ items: [] });
    localStorage.setItem('cart', String(saved));
    await useCartStore.persist.rehydrate();

    expect(cart().items).toEqual([{ ...backpack, quantity: 1 }]);
  });
});
