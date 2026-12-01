import { useCallback, useEffect, useState } from 'react';
import { ThemePreference } from '../types/ledger';

const STORAGE_KEY = 'jizhang-color-scheme';

function getSystemIsDark(): boolean {
  if (typeof window === 'undefined' || !window.matchMedia) return false;
  return window.matchMedia('(prefers-color-scheme: dark)').matches;
}

function readStoredPreference(): ThemePreference {
  if (typeof window === 'undefined') return 'system';
  try {
    const val = localStorage.getItem(STORAGE_KEY);
    if (val === 'light' || val === 'dark') return val;
  } catch {
    // Ignore storage restriction errors
  }
  return 'system';
}

function applySchemeToDocument(pref: ThemePreference, systemDark: boolean): void {
  if (typeof document === 'undefined') return;
  const meta = document.querySelector('meta[name="color-scheme"]');
  const metaValue = pref === 'system' ? 'light dark' : pref;
  if (meta) {
    meta.setAttribute('content', metaValue);
  }
  const isDark = pref === 'dark' || (pref === 'system' && systemDark);
  document.documentElement.classList.toggle('dark', isDark);
}

export function useTheme() {
  const [preference, setPreferenceState] = useState<ThemePreference>(() =>
    readStoredPreference()
  );
  const [systemDark, setSystemDark] = useState<boolean>(() => getSystemIsDark());

  const resolvedTheme: 'light' | 'dark' =
    preference === 'system' ? (systemDark ? 'dark' : 'light') : preference;

  useEffect(() => {
    applySchemeToDocument(preference, systemDark);
  }, [preference, systemDark]);

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
    const handleMediaChange = (event: MediaQueryListEvent) => {
      setSystemDark(event.matches);
    };
    mediaQuery.addEventListener('change', handleMediaChange);

    const handleStorage = (event: StorageEvent) => {
      if (event.key === STORAGE_KEY) {
        setPreferenceState(readStoredPreference());
      }
    };
    window.addEventListener('storage', handleStorage);

    return () => {
      mediaQuery.removeEventListener('change', handleMediaChange);
      window.removeEventListener('storage', handleStorage);
    };
  }, []);

  const setThemePreference = useCallback((nextPref: ThemePreference) => {
    setPreferenceState(nextPref);
    try {
      if (nextPref === 'system') {
        localStorage.removeItem(STORAGE_KEY);
      } else {
        localStorage.setItem(STORAGE_KEY, nextPref);
      }
    } catch {
      // Theme still applies in memory even if storage is blocked
    }
  }, []);

  // Follows modern-web-guidance two-state toggle semantics:
  // If toggling back to match system preference, remove stored override so system tracking resumes.
  const toggleDarkMode = useCallback(() => {
    const target: 'light' | 'dark' = resolvedTheme === 'dark' ? 'light' : 'dark';
    const currentSystem: 'light' | 'dark' = systemDark ? 'dark' : 'light';
    setThemePreference(target === currentSystem ? 'system' : target);
  }, [resolvedTheme, systemDark, setThemePreference]);

  return {
    preference,
    resolvedTheme,
    isDark: resolvedTheme === 'dark',
    toggleDarkMode,
    setThemePreference,
  };
}
