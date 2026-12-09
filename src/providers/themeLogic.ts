import type { ThemeMode } from '../types';

export interface StorageLike {
  getItem(key: string): string | null;
  setItem(key: string, value: string): void;
  removeItem(key: string): void;
}

export function isThemeMode(value: unknown): value is ThemeMode {
  return value === 'light' || value === 'dark';
}

export function readStoredTheme(
  storage: Pick<StorageLike, 'getItem'> | null | undefined,
  storageKey: string
): ThemeMode | null {
  if (!storage) {
    return null;
  }

  try {
    const raw = storage.getItem(storageKey);
    return isThemeMode(raw) ? raw : null;
  } catch {
    return null;
  }
}

export function writeStoredTheme(
  storage: Pick<StorageLike, 'setItem'> | null | undefined,
  storageKey: string,
  theme: ThemeMode
): boolean {
  if (!storage) {
    return false;
  }

  try {
    storage.setItem(storageKey, theme);
    return true;
  } catch {
    return false;
  }
}

export function clearStoredTheme(
  storage: Pick<StorageLike, 'removeItem'> | null | undefined,
  storageKey: string
): boolean {
  if (!storage) {
    return false;
  }

  try {
    storage.removeItem(storageKey);
    return true;
  } catch {
    return false;
  }
}

export function resolveInitialTheme(
  storedTheme: ThemeMode | null,
  prefersDark: boolean
): ThemeMode {
  if (storedTheme !== null) {
    return storedTheme;
  }
  return prefersDark ? 'dark' : 'light';
}

export function getToggledTheme(currentTheme: ThemeMode): ThemeMode {
  return currentTheme === 'light' ? 'dark' : 'light';
}

export function applyThemeToRoot(
  root: HTMLElement | null | undefined,
  theme: ThemeMode
): void {
  if (!root) {
    return;
  }
  root.setAttribute('data-theme', theme);
  root.style.colorScheme = theme;
}
