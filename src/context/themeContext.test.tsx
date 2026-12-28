import { act, renderHook } from '@testing-library/react';
import { beforeEach, describe, expect, test, vi } from 'vitest';
import { ThemeTypes } from '../types/theme.type';
import { ThemeProvider, useTheme } from './themeContext';

const STORAGE_KEY = 'mini-shop:theme';

const renderTheme = () => renderHook(() => useTheme(), { wrapper: ThemeProvider }).result;

beforeEach(() => {
  localStorage.clear();
  delete document.documentElement.dataset.theme;
});

describe('ThemeProvider initial theme', () => {
  test.each([
    { name: 'light when nothing is saved', saved: null, expected: ThemeTypes.LIGHT },
    { name: 'light when light is saved', saved: ThemeTypes.LIGHT, expected: ThemeTypes.LIGHT },
    { name: 'dark when dark is saved', saved: ThemeTypes.DARK, expected: ThemeTypes.DARK },
    { name: 'light when the saved value is invalid', saved: 'purple', expected: ThemeTypes.LIGHT },
  ])('is $name', ({ saved, expected }) => {
    if (saved !== null) localStorage.setItem(STORAGE_KEY, saved);

    expect(renderTheme().current.theme).toBe(expected);
  });

  test('applies a saved dark theme to the page', () => {
    localStorage.setItem(STORAGE_KEY, ThemeTypes.DARK);
    renderTheme();

    expect(document.documentElement.dataset.theme).toBe(ThemeTypes.DARK);
  });
});

describe('toggleTheme', () => {
  test('switches to dark and back, updating the page and storage', () => {
    const theme = renderTheme();

    act(() => theme.current.toggleTheme());
    expect(theme.current.theme).toBe(ThemeTypes.DARK);
    expect(document.documentElement.dataset.theme).toBe(ThemeTypes.DARK);
    expect(localStorage.getItem(STORAGE_KEY)).toBe(ThemeTypes.DARK);

    act(() => theme.current.toggleTheme());
    expect(theme.current.theme).toBe(ThemeTypes.LIGHT);
    expect(document.documentElement).not.toHaveAttribute('data-theme');
    expect(localStorage.getItem(STORAGE_KEY)).toBe(ThemeTypes.LIGHT);
  });
});

describe('useTheme', () => {
  test('throws a helpful error outside ThemeProvider', () => {
    const consoleError = vi.spyOn(console, 'error').mockImplementation(() => {});

    expect(() => renderHook(() => useTheme())).toThrow(/within a ThemeProvider/u);

    consoleError.mockRestore();
  });
});
