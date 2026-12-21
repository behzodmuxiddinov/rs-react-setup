import { render, screen } from '@testing-library/react';
import { createMemoryRouter, RouterProvider } from 'react-router';
import { describe, expect, it } from 'vitest';
import { RootLayout } from '../../layouts/rootLayout';
import { AboutPage } from '../aboutPage/aboutPage';
import { NotFoundPage } from './notFoundPage';

function setup(url: string) {
  const router = createMemoryRouter(
    [
      {
        path: '/',
        element: <RootLayout />,
        children: [
          { path: 'about', element: <AboutPage /> },
          { path: '*', element: <NotFoundPage /> },
        ],
      },
    ],
    { initialEntries: [url] },
  );
  render(<RouterProvider router={router} />);
}

describe('NotFoundPage', () => {
  it('renders for unknown routes and shows the path', () => {
    setup('/some/unknown/path');
    expect(screen.getByRole('heading', { name: /dimension doesn’t exist/iu })).toBeInTheDocument();
    expect(screen.getByText('/some/unknown/path')).toBeInTheDocument();
  });

  it('links back to the catalog', () => {
    setup('/nope');
    expect(screen.getByRole('link', { name: 'Back to catalog' })).toHaveAttribute(
      'href',
      '/characters?page=1',
    );
  });

  it('does not render for known routes', () => {
    setup('/about');
    expect(screen.queryByText('404')).not.toBeInTheDocument();
  });
});
