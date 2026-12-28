import type { ComponentProps } from 'react';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, test, vi } from 'vitest';
import { QuantityStepper } from '../quantityStepper';

const setup = (props: Partial<ComponentProps<typeof QuantityStepper>> = {}) => {
  const onIncrease = vi.fn();
  const onDecrease = vi.fn();

  render(
    <QuantityStepper
      value={2}
      label="Blue backpack"
      onIncrease={onIncrease}
      onDecrease={onDecrease}
      {...props}
    />,
  );

  return {
    user: userEvent.setup(),
    onIncrease,
    onDecrease,
    increaseButton: screen.getByRole('button', { name: 'increase Blue backpack' }),
    decreaseButton: screen.getByRole('button', { name: 'decrement Blue backpack' }),
  };
};

describe('QuantityStepper', () => {
  test('shows the current value', () => {
    setup({ value: 5 });

    expect(screen.getByText('5')).toBeInTheDocument();
  });

  test('calls only onIncrease when + is clicked', async () => {
    const { user, increaseButton, onIncrease, onDecrease } = setup();

    await user.click(increaseButton);

    expect(onIncrease).toHaveBeenCalledOnce();
    expect(onDecrease).not.toHaveBeenCalled();
  });

  test('calls only onDecrease when − is clicked', async () => {
    const { user, decreaseButton, onIncrease, onDecrease } = setup();

    await user.click(decreaseButton);

    expect(onDecrease).toHaveBeenCalledOnce();
    expect(onIncrease).not.toHaveBeenCalled();
  });

  test.each([
    { name: 'at the default min of 0', value: 0, min: undefined, disabled: true },
    { name: 'just above the default min', value: 1, min: undefined, disabled: false },
    { name: 'at a custom min', value: 3, min: 3, disabled: true },
    { name: 'just above a custom min', value: 4, min: 3, disabled: false },
  ])('decrease button $name: disabled = $disabled', ({ value, min, disabled }) => {
    const { decreaseButton } = setup({ value, min });

    expect(decreaseButton).toHaveProperty('disabled', disabled);
  });

  test.each([
    { name: 'at max', value: 5, max: 5, disabled: true },
    { name: 'just below max', value: 4, max: 5, disabled: false },
    { name: 'with no max', value: 9999, max: undefined, disabled: false },
    { name: 'with a max of 0', value: 0, max: 0, disabled: true },
  ])('increase button $name: disabled = $disabled', ({ value, max, disabled }) => {
    const { increaseButton } = setup({ value, max });

    expect(increaseButton).toHaveProperty('disabled', disabled);
  });
});
