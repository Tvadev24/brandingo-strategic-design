import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from 'react';

export type Theme = 'light' | 'dark';

const KEY = 'vx-theme';

function initialTheme(): Theme {
  try {
    const saved = localStorage.getItem(KEY);
    if (saved === 'light' || saved === 'dark') return saved;
  } catch {
    // storage blocked: fall through to the system preference
  }
  return window.matchMedia?.('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

const ThemeContext = createContext<{ theme: Theme; toggle: () => void }>({ theme: 'light', toggle: () => {} });

/**
 * Light/dark theme for the public site. The admin panel sits outside this provider, so it
 * always stays light. The choice is remembered per browser.
 */
export function ThemeProvider({ children }: { children: (theme: Theme) => ReactNode }) {
  const [theme, setTheme] = useState<Theme>(initialTheme);

  useEffect(() => {
    try {
      localStorage.setItem(KEY, theme);
    } catch {
      // not persisted; the toggle still works for this visit
    }
    // lets the page background behind the app (overscroll) match the theme
    const root = document.documentElement;
    root.dataset.siteTheme = theme;
    return () => {
      delete root.dataset.siteTheme;
    };
  }, [theme]);

  const toggle = useCallback(() => setTheme((t) => (t === 'dark' ? 'light' : 'dark')), []);
  return <ThemeContext.Provider value={{ theme, toggle }}>{children(theme)}</ThemeContext.Provider>;
}

export const useTheme = () => useContext(ThemeContext);
