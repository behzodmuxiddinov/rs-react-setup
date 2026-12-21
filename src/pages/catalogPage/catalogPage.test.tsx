import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { createMemoryRouter, RouterProvider } from 'react-router';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { routes } from '../../app/router';
import { callsTo, jsonResponse, mockFetch } from '../../test/mockFetch';

function setup(url: string) {
  const router = createMemoryRouter(routes, { initialEntries: [url] });
  render(<RouterProvider router={router} />);
  return router;
}

const detailsPanel = () => screen.queryByRole('complementary', { name: 'Character details' });

afterEach(() => vi.restoreAllMocks());

describe('CatalogPage', () => {
  it('renders the page from the URL', async () => {
    mockFetch();
    setup('/characters?page=2');

    expect(await screen.findByRole('link', { name: /Character 5\b/u })).toBeInTheDocument();
    expect(screen.getByText('12 characters · page 2 of 3')).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Page 2' })).toHaveAttribute('aria-current', 'page');
  });

  it('adds page=1 when it is missing', async () => {
    mockFetch();
    const router = setup('/characters?search=rick');

    await waitFor(() => expect(router.state.location.search).toBe('?search=rick&page=1'));
  });

  it('shows the empty state when nothing matches', async () => {
    mockFetch();
    setup('/characters?page=1&search=nobody');

    expect(await screen.findByText('No characters found')).toBeInTheDocument();
  });

  it('has nothing selected on first load', async () => {
    mockFetch();
    setup('/characters?page=1');

    await screen.findByRole('link', { name: /Character 1\b/u });
    expect(detailsPanel()).not.toBeInTheDocument();
  });

  it('opens details beside the list and keeps the query', async () => {
    mockFetch();
    const router = setup('/characters?page=1');

    await userEvent.click(await screen.findByRole('link', { name: /Character 2\b/u }));

    expect(await screen.findByRole('heading', { name: 'Character 2' })).toBeInTheDocument();
    expect(router.state.location.pathname).toBe('/characters/2');
    expect(router.state.location.search).toBe('?page=1');
    expect(screen.getByRole('link', { name: /Character 1\b/u })).toBeInTheDocument();
  });

  it('closes details and keeps the query', async () => {
    mockFetch();
    const router = setup('/characters/2?page=1');

    await screen.findByRole('heading', { name: 'Character 2' });
    await userEvent.click(screen.getByRole('link', { name: 'Close details' }));

    await waitFor(() => expect(detailsPanel()).not.toBeInTheDocument());
    expect(router.state.location.pathname).toBe('/characters');
    expect(router.state.location.search).toBe('?page=1');
  });

  it('pages forward without refetching the open character', async () => {
    const fetchSpy = mockFetch();
    const router = setup('/characters/1?page=1');

    await screen.findByRole('heading', { name: 'Character 1' });
    expect(callsTo(fetchSpy, '/character/1')).toBe(1);

    await userEvent.click(screen.getByRole('link', { name: /next/iu }));

    await screen.findByRole('link', { name: 'Page 2', current: 'page' });
    expect(callsTo(fetchSpy, '/character/1')).toBe(1);
    expect(screen.getByRole('heading', { name: 'Character 1' })).toBeInTheDocument();
    expect(router.state.location.search).toBe('?page=2');
  });

  it('keeps the previous character visible while the next one loads', async () => {
    let release!: () => void;
    const gate = new Promise<void>((resolve) => {
      release = resolve;
    });
    mockFetch(async (url) => {
      if (url.pathname.endsWith('/character/2')) await gate;
      return undefined;
    });
    setup('/characters/1?page=1');

    const panel = await screen.findByRole('complementary', { name: 'Character details' });
    await userEvent.click(screen.getByRole('link', { name: /Character 2\b/u }));

    await waitFor(() => expect(panel).toHaveAttribute('aria-busy', 'true'));
    expect(screen.getByRole('heading', { name: 'Character 1' })).toBeInTheDocument();
    expect(screen.queryByRole('status')).not.toBeInTheDocument();

    release();
    expect(await screen.findByRole('heading', { name: 'Character 2' })).toBeInTheDocument();
    expect(panel).toHaveAttribute('aria-busy', 'false');
  });

  it('shows an error in the details area but keeps the list', async () => {
    mockFetch((url) => (url.pathname.endsWith('/character/3') ? jsonResponse({}, 500) : undefined));
    setup('/characters/3?page=1');

    expect(await screen.findByRole('alert')).toHaveTextContent('500');
    expect(screen.getByRole('link', { name: /Character 1\b/u })).toBeInTheDocument();
  });
});
