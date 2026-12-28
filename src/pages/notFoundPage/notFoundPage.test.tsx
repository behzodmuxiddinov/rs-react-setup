import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter, Route, Routes, useLocation } from 'react-router';
import { describe, expect, test } from 'vitest';
import { ROUTES } from '../../app/path';
import { NotFoundPage } from './notFoundPage';

const CatalogStub = () => {
  const { search } = useLocation();
  return <p>catalog {search}</p>;
};

const renderAt = (url: string) => {
  render(
    <MemoryRouter initialEntries={[url]}>
      <Routes>
        <Route path={ROUTES.catalog} element={<CatalogStub />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </MemoryRouter>,
  );
};

describe('NotFoundPage', () => {
  test('shows a 404 with the path that was not found', () => {
    renderAt('/missing/page?sort=price');

    expect(screen.getByText('404')).toBeInTheDocument();
    expect(screen.getByRole('heading', { level: 1 })).toBeInTheDocument();
    expect(screen.getByText('/missing/page')).toBeInTheDocument();
  });

  test('goes to the first catalog page when the link is clicked', async () => {
    const user = userEvent.setup();
    renderAt('/missing/page');

    await user.click(screen.getByRole('link', { name: /catalog/iu }));

    expect(screen.getByText('catalog ?page=1')).toBeInTheDocument();
    expect(screen.queryByText('404')).not.toBeInTheDocument();
  });
});
