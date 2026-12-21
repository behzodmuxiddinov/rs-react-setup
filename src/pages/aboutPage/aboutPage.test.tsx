import { describe, it, expect, beforeEach } from 'vitest';
import { render, screen, within } from '@testing-library/react';
import { AboutPage } from './aboutPage';

beforeEach(() => {
  render(<AboutPage />);
});

describe('AboutPage content', () => {
  it('renders the page heading', () => {
    expect(screen.getByRole('heading', { level: 1, name: 'About this app' })).toBeInTheDocument();
  });

  it('describes the app and its URL-driven state', () => {
    expect(screen.getByText(/RS School React, Task 2: Routing/u)).toBeInTheDocument();
    expect(screen.getByText(/live in the URL/u)).toBeInTheDocument();
  });

  it('lists the data source and the stack', () => {
    const items = screen.getAllByRole('listitem');

    expect(items).toHaveLength(2);
    expect(items[0]).toHaveTextContent('Data: Rick & Morty API');
    expect(items[1]).toHaveTextContent(/React Router/u);
    expect(items[1]).toHaveTextContent(/Playwright/u);
  });
});

describe('AboutPage links', () => {
  it('links to the RS School React course', () => {
    const link = screen.getByRole('link', { name: /RS School React course/u });

    expect(link).toHaveAttribute('href', 'https://rs.school/courses/reactjs');
  });

  it('opens every external link in a new tab safely', () => {
    const links = screen.getAllByRole('link');

    expect(links).toHaveLength(2);
    for (const link of links) {
      expect(link).toHaveAttribute('target', '_blank');
      expect(link).toHaveAttribute('rel', expect.stringContaining('noreferrer'));
    }
  });
});

describe('AboutPage author card', () => {
  it('shows the author name and role', () => {
    const card = screen.getByRole('complementary', { name: 'Author' });

    expect(within(card).getByText('Behzod Muxiddinov')).toBeInTheDocument();
    expect(within(card).getByText('RS School student')).toBeInTheDocument();
  });

  it('links to the author GitHub profile', () => {
    const card = screen.getByRole('complementary', { name: 'Author' });
    const link = within(card).getByRole('link', { name: 'GitHub profile' });

    expect(link).toHaveAttribute('href', 'https://github.com/behzodmuxiddinov');
  });

  it('hides the decorative initials from assistive technology', () => {
    expect(screen.getByText('BM')).toHaveAttribute('aria-hidden', 'true');
  });
});
