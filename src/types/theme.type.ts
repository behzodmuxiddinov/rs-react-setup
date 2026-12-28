export type Theme = 'light' | 'dark';

export const ThemeTypes = {
  LIGHT: 'light',
  DARK: 'dark',
} as const;

export type ThemeContextValue = {
  theme: Theme;
  toggleTheme: () => void;
};
