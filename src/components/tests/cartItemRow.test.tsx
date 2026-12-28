import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, test, vi } from 'vitest';
import { TINT_CLASSES } from '../../constants/tintClasses';
import type { CartItem } from '../../store/useCartStore';
import type { Product } from '../../types/product.type';
import { CartItemRow, getTintClass } from '../cartItemRow';

const item = {
  id: 1,
  title: 'Blue backpack',
  price: 9.5,
  image: 'https://example.com/backpack.png',
  quantity: 3,
} as unknown as CartItem;

const setup = (overrides: Partial<CartItem> = {}) => {
  const onIncrease = vi.fn();
  const onDecrease = vi.fn();
  const onRemove = vi.fn();

  render(
    <CartItemRow
      item={{ ...item, ...overrides }}
      onIncrease={onIncrease}
      onDecrease={onDecrease}
      onRemove={onRemove}
    />,
  );

  return { user: userEvent.setup(), onIncrease, onDecrease, onRemove };
};

describe('CartItemRow', () => {
  test('shows the title, image and quantity', () => {
    setup();

    expect(screen.getByRole('heading', { name: 'Blue backpack' })).toBeInTheDocument();
    expect(screen.getByRole('img', { name: 'Blue backpack' })).toHaveAttribute(
      'src',
      'https://example.com/backpack.png',
    );
    expect(screen.getByText('3')).toBeInTheDocument();
  });

  test.each([
    { price: 9.5, quantity: 3, total: '$28.50' },
    { price: 20, quantity: 1, total: '$20.00' },
    { price: 0.1, quantity: 3, total: '$0.30' },
  ])('shows $total for $quantity × $price', ({ price, quantity, total }) => {
    setup({ price, quantity });

    expect(screen.getByText(total)).toBeInTheDocument();
  });

  test.each([
    { button: /^increase/iu, expected: 'onIncrease' },
    { button: /^decre/iu, expected: 'onDecrease' },
    { button: /^remove/iu, expected: 'onRemove' },
  ] as const)('calls only $expected when its button is clicked', async ({ button, expected }) => {
    const { user, ...handlers } = setup();

    await user.click(screen.getByRole('button', { name: button }));

    for (const [name, handler] of Object.entries(handlers)) {
      expect(handler, name).toHaveBeenCalledTimes(name === expected ? 1 : 0);
    }
  });
});

const tintFor = (id: unknown) => getTintClass(id as Product['id']);
const tintAt = (n: number) => TINT_CLASSES[n % TINT_CLASSES.length];
describe('getTintClass', () => {
  test('cycles through the tints for numeric ids', () => {
    const ids = TINT_CLASSES.map((_, index) => index);

    expect(ids.map((id) => tintFor(id))).toEqual([...TINT_CLASSES]);
    expect(tintFor(TINT_CLASSES.length)).toBe(TINT_CLASSES[0]);
  });

  test('ignores the sign and decimals of numeric ids', () => {
    expect(tintFor(-1)).toBe(tintAt(1));
    expect(tintFor(1.9)).toBe(tintAt(1));
  });

  test('hashes string ids', () => {
    expect(tintFor('a')).toBe(tintAt(97));
    expect(tintFor('ab')).toBe(tintAt(97 * 31 + 98));
  });

  test.each([NaN, Infinity, ''])('returns a valid tint for %s', (id) => {
    expect(TINT_CLASSES).toContain(tintFor(id));
  });

  test('returns a valid tint for long string ids', () => {
    for (let length = 1; length <= 50; length++) {
      expect(TINT_CLASSES).toContain(tintFor('z'.repeat(length)));
    }
  });
});
