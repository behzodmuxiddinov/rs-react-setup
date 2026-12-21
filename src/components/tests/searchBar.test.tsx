import { act, render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { createMemoryRouter, RouterProvider } from 'react-router';
import { describe, expect, it } from 'vitest';
import { SearchBar } from '../searchBar';

const AFTER_DEBOUNCE_MS = 600;

const wait = (ms: number) =>
  act(
    () =>
      new Promise<void>((resolve) => {
        setTimeout(resolve, ms);
      }),
  );

function setup(url: string) {
  const router = createMemoryRouter([{ path: '*', element: <SearchBar /> }], {
    initialEntries: [url],
  });
  render(<RouterProvider router={router} />);
  return { router, input: screen.getByRole('searchbox', { name: 'Search by name' }) };
}

const location = (router: ReturnType<typeof setup>['router']) =>
  router.state.location.pathname + router.state.location.search;

describe('SearchBar', () => {
  it('reads the initial value from the URL', () => {
    const { input } = setup('/characters?page=3&search=morty');
    expect(input).toHaveValue('morty');
  });

  it('does not change the URL on mount', async () => {
    const { router } = setup('/characters/5?page=3&search=morty');
    await wait(AFTER_DEBOUNCE_MS);

    expect(location(router)).toBe('/characters/5?page=3&search=morty');
  });

  it('waits for the debounce before navigating', async () => {
    const { router, input } = setup('/characters?page=2');
    await userEvent.type(input, 'rick');

    expect(location(router)).toBe('/characters?page=2');
  });

  it('updates the URL after typing, resets page and closes details', async () => {
    const { router, input } = setup('/characters/5?page=3');
    await userEvent.type(input, '  rick ');

    await waitFor(() => expect(location(router)).toBe('/characters?page=1&search=rick'), {
      timeout: 2000,
    });
  });

  it('drops the search param when the input is cleared', async () => {
    const { router, input } = setup('/characters?page=2&search=rick');
    await userEvent.clear(input);

    await waitFor(() => expect(location(router)).toBe('/characters?page=1'), { timeout: 2000 });
  });

  it('ignores whitespace-only changes', async () => {
    const { router, input } = setup('/characters?page=2&search=rick');
    await userEvent.type(input, '   ');
    await wait(AFTER_DEBOUNCE_MS);

    expect(input).toHaveValue('rick   ');
    expect(location(router)).toBe('/characters?page=2&search=rick');
  });

  it('syncs the input when the URL changes from outside', async () => {
    const { router, input } = setup('/characters?page=1&search=rick');

    await act(() => router.navigate('/characters?page=1&search=morty'));
    expect(input).toHaveValue('morty');

    await wait(AFTER_DEBOUNCE_MS);
    expect(location(router)).toBe('/characters?page=1&search=morty');
  });

  it('lets a link without search clear the input', async () => {
    const { router, input } = setup('/characters?page=2&search=rick');

    await act(() => router.navigate('/characters?page=1'));
    expect(input).toHaveValue('');

    await wait(AFTER_DEBOUNCE_MS);
    expect(location(router)).toBe('/characters?page=1');
  });

  it('keeps the user’s text when the URL catches up', async () => {
    const { router, input } = setup('/characters?page=1');
    await userEvent.type(input, 'rick ');

    await waitFor(() => expect(location(router)).toBe('/characters?page=1&search=rick'), {
      timeout: 2000,
    });
    expect(input).toHaveValue('rick ');
  });
});
