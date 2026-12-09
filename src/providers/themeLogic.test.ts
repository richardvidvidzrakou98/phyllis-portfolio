import test from 'node:test';
import assert from 'node:assert/strict';
import {
  clearStoredTheme,
  getToggledTheme,
  isThemeMode,
  readStoredTheme,
  resolveInitialTheme,
  writeStoredTheme,
  type StorageLike,
} from './themeLogic';

function createMemoryStorage(initial: Record<string, string> = {}): StorageLike {
  const store = new Map<string, string>(Object.entries(initial));
  return {
    getItem: (key) => store.get(key) ?? null,
    setItem: (key, value) => {
      store.set(key, value);
    },
    removeItem: (key) => {
      store.delete(key);
    },
  };
}

test('isThemeMode validates only light and dark values', () => {
  assert.equal(isThemeMode('light'), true);
  assert.equal(isThemeMode('dark'), true);
  assert.equal(isThemeMode('system'), false);
  assert.equal(isThemeMode(null), false);
});

test('readStoredTheme returns valid stored theme or null for invalid values', () => {
  const validStorage = createMemoryStorage({ theme: 'dark' });
  const invalidStorage = createMemoryStorage({ theme: 'sepia' });

  assert.equal(readStoredTheme(validStorage, 'theme'), 'dark');
  assert.equal(readStoredTheme(invalidStorage, 'theme'), null);
  assert.equal(readStoredTheme(null, 'theme'), null);
});

test('writeStoredTheme and clearStoredTheme persist and remove values safely', () => {
  const storage = createMemoryStorage();

  assert.equal(writeStoredTheme(storage, 'theme', 'dark'), true);
  assert.equal(readStoredTheme(storage, 'theme'), 'dark');

  assert.equal(clearStoredTheme(storage, 'theme'), true);
  assert.equal(readStoredTheme(storage, 'theme'), null);
});

test('resolveInitialTheme prefers explicit stored preference over OS preference', () => {
  assert.equal(resolveInitialTheme('light', true), 'light');
  assert.equal(resolveInitialTheme('dark', false), 'dark');
  assert.equal(resolveInitialTheme(null, true), 'dark');
  assert.equal(resolveInitialTheme(null, false), 'light');
});

test('getToggledTheme switches cleanly between light and dark', () => {
  assert.equal(getToggledTheme('light'), 'dark');
  assert.equal(getToggledTheme('dark'), 'light');
});
