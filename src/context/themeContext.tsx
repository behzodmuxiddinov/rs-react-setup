import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import { ThemeTypes, type Theme, type ThemeContextValue } from '../types/theme.type';

const ThemeContext = createContext<ThemeContextValue | undefined>(undefined);

const THEME_STORAGE_KEY = 'mini-shop:theme';

const getInitialTheme = (): Theme => {
  if (typeof window === 'undefined') return ThemeTypes.LIGHT;
  const saved = window.localStorage.getItem(THEME_STORAGE_KEY);
  return saved === ThemeTypes.DARK ? ThemeTypes.DARK : ThemeTypes.LIGHT;
};

export const ThemeProvider = ({ children }: { children: ReactNode }) => {
  const [theme, setTheme] = useState<Theme>(getInitialTheme);
  useEffect(() => {
    const root = document.documentElement;
    if (theme === ThemeTypes.DARK) {
      root.dataset.theme = ThemeTypes.DARK;
    } else {
      delete root.dataset.theme;
    }
    window.localStorage.setItem(THEME_STORAGE_KEY, theme);
  }, [theme]);
  const toggleTheme = () => {
    setTheme((prev) => (prev === ThemeTypes.DARK ? ThemeTypes.LIGHT : ThemeTypes.DARK));
  };

  return <ThemeContext.Provider value={{ theme, toggleTheme }}>{children}</ThemeContext.Provider>;
};

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
};
