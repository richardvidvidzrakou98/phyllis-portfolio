import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import { THEME_STORAGE_KEY } from '../config/site';
import type { ThemeMode } from '../types';
import {
  applyThemeToRoot,
  clearStoredTheme,
  getToggledTheme,
  readStoredTheme,
  resolveInitialTheme,
  writeStoredTheme,
} from './themeLogic';

export interface ThemeContextValue {
  readonly theme: ThemeMode;
  readonly isDark: boolean;
  readonly hasExplicitPreference: boolean;
  readonly setTheme: (theme: ThemeMode) => void;
  readonly toggleTheme: () => void;
  readonly resetToSystemTheme: () => void;
}

const ThemeContext = createContext<ThemeContextValue | undefined>(undefined);

function getSystemPrefersDark(): boolean {
  if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
    return false;
  }
  return window.matchMedia('(prefers-color-scheme: dark)').matches;
}

function getSafeStorage(): Storage | null {
  if (typeof window === 'undefined') {
    return null;
  }
  try {
    return window.localStorage;
  } catch {
    return null;
  }
}

export interface ThemeProviderProps {
  readonly children: ReactNode;
  readonly storageKey?: string;
}

export function ThemeProvider({
  children,
  storageKey = THEME_STORAGE_KEY,
}: ThemeProviderProps) {
  const [explicitTheme, setExplicitTheme] = useState<ThemeMode | null>(() =>
    readStoredTheme(getSafeStorage(), storageKey)
  );
  const [systemPrefersDark, setSystemPrefersDark] = useState<boolean>(() =>
    getSystemPrefersDark()
  );

  const theme = resolveInitialTheme(explicitTheme, systemPrefersDark);

  useEffect(() => {
    applyThemeToRoot(document.documentElement, theme);
  }, [theme]);

  useEffect(() => {
    if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
      return;
    }

    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');

    const handleChange = (event: MediaQueryListEvent) => {
      setSystemPrefersDark(event.matches);
    };

    setSystemPrefersDark(mediaQuery.matches);
    mediaQuery.addEventListener('change', handleChange);

    return () => {
      mediaQuery.removeEventListener('change', handleChange);
    };
  }, []);

  const setTheme = useCallback(
    (nextTheme: ThemeMode) => {
      setExplicitTheme(nextTheme);
      writeStoredTheme(getSafeStorage(), storageKey, nextTheme);
    },
    [storageKey]
  );

  const toggleTheme = useCallback(() => {
    const nextTheme = getToggledTheme(theme);
    setExplicitTheme(nextTheme);
    writeStoredTheme(getSafeStorage(), storageKey, nextTheme);
  }, [storageKey, theme]);

  const resetToSystemTheme = useCallback(() => {
    setExplicitTheme(null);
    clearStoredTheme(getSafeStorage(), storageKey);
  }, [storageKey]);

  const value = useMemo<ThemeContextValue>(
    () => ({
      theme,
      isDark: theme === 'dark',
      hasExplicitPreference: explicitTheme !== null,
      setTheme,
      toggleTheme,
      resetToSystemTheme,
    }),
    [theme, explicitTheme, setTheme, toggleTheme, resetToSystemTheme]
  );

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export function useTheme(): ThemeContextValue {
  const context = useContext(ThemeContext);
  if (context === undefined) {
    throw new Error('useTheme must be used within a ThemeProvider.');
  }
  return context;
}
