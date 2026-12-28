import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter, Route, Routes } from 'react-router';
import { beforeEach, describe, expect, test } from 'vitest';
import { ThemeProvider } from '../context/themeContext';
import { useCartStore } from '../store/useCartStore';
import { RootLayout } from './rootLayout';

const setup = () => {
  render(
    <ThemeProvider>
      <MemoryRouter>
        <Routes>
          <Route element={<RootLayout />}>
            <Route index element={<p>page content</p>} />
          </Route>
        </Routes>
      </MemoryRouter>
    </ThemeProvider>,
  );

  return userEvent.setup();
};

beforeEach(() => {
  useCartStore.setState({ items: [] });

  // jsdom may not implement these dialog methods
  Object.assign(HTMLDialogElement.prototype, {
    showModal(this: HTMLDialogElement) {
      this.setAttribute('open', '');
    },
    close(this: HTMLDialogElement) {
      this.removeAttribute('open');
    },
  });
});

describe('RootLayout', () => {
  test('shows the current page inside main', () => {
    setup();

    expect(within(screen.getByRole('main')).getByText('page content')).toBeInTheDocument();
  });

  test('opens the cart from the header and closes it again', async () => {
    const user = setup();
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: /\$/u }));
    expect(screen.getByRole('dialog')).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: /^close/iu }));
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
  });
});
