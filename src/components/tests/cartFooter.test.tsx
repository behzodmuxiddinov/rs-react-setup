import { describe, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { CartFooter } from '../cartFooter';
import type { ComponentProps } from 'react';

const setup = (props: Partial<ComponentProps<typeof CartFooter>> = {}) => {
  const onClear = vi.fn();
  const onCheckout = vi.fn();
  render(<CartFooter onCheckout={onCheckout} onClear={onClear} subtotal={125} {...props} />);
  return {
    user: userEvent.setup(),
    onClear,
    onCheckout,
    clearButton: screen.getByRole('button', { name: /^clear/iu }),
    checkoutButton: screen.getByRole('button', { name: /^checkout/iu }),
  };
};

describe('CartFooter', () => {
  test.each([
    { subtotal: 0, expected: '$0.00' },
    { subtotal: 25.1, expected: '$25.10' },
    { subtotal: 0.1 + 0.2, expected: '$0.30' },
  ])('shows a subtotal of $subtotal as $expected', ({ subtotal, expected }) => {
    setup({ subtotal });
    expect(screen.getByText(expected)).toBeInTheDocument();
  });
  test('calls only onClear when Clear is clicked', async () => {
    const { user, clearButton, onClear, onCheckout } = setup();
    await user.click(clearButton);
    expect(onClear).toHaveBeenCalledOnce();
    expect(onCheckout).not.toHaveBeenCalled();
  });
  test('calls only onCheckout when Checkout is clicked', async () => {
    const { user, checkoutButton, onClear, onCheckout } = setup();
    await user.click(checkoutButton);
    expect(onCheckout).toHaveBeenCalledOnce();
    expect(onClear).not.toHaveBeenCalled();
  });
});
