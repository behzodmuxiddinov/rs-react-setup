import { render, screen } from '@testing-library/react';
import { describe, expect, test } from 'vitest';
import { Loader } from '../loader';

describe('Loader', () => {
  test('announces the default label as a status', () => {
    render(<Loader />);

    expect(screen.getByRole('status')).toHaveTextContent('Loading…');
  });

  test('shows a custom label instead of the default', () => {
    render(<Loader label="Loading products" />);

    expect(screen.getByRole('status')).toHaveTextContent(/^Loading products$/u);
  });
});
