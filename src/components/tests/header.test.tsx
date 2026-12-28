import { act, render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { beforeEach, describe, expect, test, vi } from 'vitest';
import { useTheme } from '../../context/themeContext';
import { useCartStore } from '../../store/useCartStore';
import type { CartItem } from '../../store/useCartStore';
import { ThemeTypes } from '../../types/theme.type';
import { Header } from '../header';

vi.mock('../../context/themeContext', () => ({ useTheme: vi.fn() }));

const toggleTheme = vi.fn();
const onOpenCart = vi.fn();

const setTheme = (theme: unknown) => {
  vi.mocked(useTheme).mockReturnValue({ theme, toggleTheme } as unknown as ReturnType<
    typeof useTheme
  >);
};

const setCart = (items: { id: number; price: number; quantity: number }[]) => {
  useCartStore.setState({ items: items as unknown as CartItem[] });
};

const getCartButton = () => screen.getByRole('button', { name: /\$/u });

beforeEach(() => {
  vi.clearAllMocks();
  setTheme(ThemeTypes.LIGHT);
  setCart([]);
});

describe('Header cart button', () => {
  test('shows zero totals for an empty cart', () => {
    render(<Header />);

    expect(within(getCartButton()).getByText('0')).toBeInTheDocument();
    expect(getCartButton()).toHaveTextContent('$0.00');
  });

  test('sums quantities and prices across all items', () => {
    setCart([
      { id: 1, price: 9.5, quantity: 3 },
      { id: 2, price: 20, quantity: 2 },
    ]);
    render(<Header />);

    expect(within(getCartButton()).getByText('5')).toBeInTheDocument();
    expect(getCartButton()).toHaveTextContent('$68.50');
  });

  test('updates when the cart changes', () => {
    render(<Header />);

    act(() => setCart([{ id: 1, price: 9.5, quantity: 1 }]));

    expect(within(getCartButton()).getByText('1')).toBeInTheDocument();
    expect(getCartButton()).toHaveTextContent('$9.50');
  });

  test('opens the cart when clicked', async () => {
    const user = userEvent.setup();
    render(<Header onOpenCart={onOpenCart} />);

    await user.click(getCartButton());

    expect(onOpenCart).toHaveBeenCalledOnce();
    expect(toggleTheme).not.toHaveBeenCalled();
  });
});

describe('Header theme button', () => {
  test.each([
    { theme: ThemeTypes.LIGHT, label: 'switch to dark mode' },
    { theme: ThemeTypes.DARK, label: 'switch to light mode' },
  ])('is labelled "$label" when the theme is $theme', ({ theme, label }) => {
    setTheme(theme);
    render(<Header />);

    expect(screen.getByRole('button', { name: label })).toBeInTheDocument();
  });

  test('toggles the theme when clicked', async () => {
    const user = userEvent.setup();
    render(<Header onOpenCart={onOpenCart} />);

    await user.click(screen.getByRole('button', { name: 'switch to dark mode' }));

    expect(toggleTheme).toHaveBeenCalledOnce();
    expect(onOpenCart).not.toHaveBeenCalled();
  });
});
