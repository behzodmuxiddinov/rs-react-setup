import { render, screen } from '@testing-library/react';
import { expect, test } from 'vitest';
import { EmptyCartState } from '../emptyCartState';

test('EmptyCartState tells the user the cart is empty and what to do next', () => {
  render(<EmptyCartState />);

  expect(screen.getByText(/cart is empty/iu)).toBeInTheDocument();
  expect(screen.getByText(/add items from the catalog/iu)).toBeInTheDocument();
});
