import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, test, vi } from 'vitest';
import { DrawerHeader } from '../drawerHeader';

const setup = () => {
  const onClose = vi.fn();
  render(<DrawerHeader title="Cart" onClose={onClose} />);

  return { user: userEvent.setup(), onClose };
};

describe('DrawerHeader', () => {
  test('shows the title as a heading', () => {
    setup();

    expect(screen.getByRole('heading', { name: 'Cart' })).toBeInTheDocument();
  });

  test('calls onClose only when the close button is clicked', async () => {
    const { user, onClose } = setup();
    expect(onClose).not.toHaveBeenCalled();

    await user.click(screen.getByRole('button', { name: /^close/iu }));

    expect(onClose).toHaveBeenCalledOnce();
  });
});
