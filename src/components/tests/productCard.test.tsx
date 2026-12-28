import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { beforeEach, describe, expect, test, vi } from 'vitest';
import { useCartStore } from '../../store/useCartStore';
import type { Product } from '../../types/product.type';
import { ProductCard } from '../productCard';

type StepperProps = {
  value: number;
  label: string;
  onDecrease: () => void;
  onIncrease: () => void;
};

vi.mock('../quantityStepper', () => ({
  QuantityStepper: ({ value, label, onDecrease, onIncrease }: StepperProps) => (
    <fieldset aria-label={label}>
      <button onClick={onDecrease}>decrease</button>
      <output>{value}</output>
      <button onClick={onIncrease}>increase</button>
    </fieldset>
  ),
}));

const product = {
  id: 1,
  title: 'Blue backpack',
  price: 9.5,
  image: 'https://example.com/backpack.png',
} as unknown as Product;

const addToCart = vi.fn();
const decreaseQuantity = vi.fn();

const setCart = (items: { id: number; quantity: number }[]) => {
  useCartStore.setState({
    items: items.map((item) => ({ ...product, ...item })),
    addToCart,
    decreaseQuantity,
  });
};

describe('ProductCard', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    setCart([]);
  });

  test('shows the title, image and price with two decimals', () => {
    render(<ProductCard product={product} />);

    expect(screen.getByRole('heading', { name: 'Blue backpack' })).toBeInTheDocument();
    expect(screen.getByRole('img', { name: 'Blue backpack' })).toHaveAttribute(
      'src',
      'https://example.com/backpack.png',
    );
    expect(screen.getByText('$9.50')).toBeInTheDocument();
  });

  test('adds the product when "Add to cart" is clicked', async () => {
    const user = userEvent.setup();
    render(<ProductCard product={product} />);

    await user.click(screen.getByRole('button', { name: 'Add to cart' }));

    expect(addToCart).toHaveBeenCalledExactlyOnceWith(product);
    expect(screen.queryByRole('group')).not.toBeInTheDocument();
  });

  test('shows the stepper with the quantity when the product is in the cart', () => {
    setCart([
      { id: 2, quantity: 7 },
      { id: 1, quantity: 3 },
    ]);
    render(<ProductCard product={product} />);

    expect(screen.getByRole('group', { name: 'Blue backpack' })).toBeInTheDocument();
    expect(screen.getByText('3')).toBeInTheDocument();
    expect(screen.queryByRole('button', { name: 'Add to cart' })).not.toBeInTheDocument();
  });

  test('ignores other products in the cart', () => {
    setCart([{ id: 2, quantity: 7 }]);
    render(<ProductCard product={product} />);

    expect(screen.getByRole('button', { name: 'Add to cart' })).toBeInTheDocument();
  });

  test('connects the stepper buttons to the cart', async () => {
    const user = userEvent.setup();
    setCart([{ id: 1, quantity: 3 }]);
    render(<ProductCard product={product} />);

    await user.click(screen.getByRole('button', { name: 'increase' }));
    expect(addToCart).toHaveBeenCalledExactlyOnceWith(product);

    await user.click(screen.getByRole('button', { name: 'decrease' }));
    expect(decreaseQuantity).toHaveBeenCalledExactlyOnceWith(1);
  });
});
