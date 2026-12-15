'use client';

import { useCallback, useSyncExternalStore } from 'react';

export const THEME_STORAGE_KEY = 'theme';

function subscribe(onChange: () => void) {
  const observer = new MutationObserver(onChange);
  observer.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] });
  return () => observer.disconnect();
}

const getSnapshot = () => document.documentElement.classList.contains('dark');
/** Dark is the default scheme (see the inline script in the root layout). */
const getServerSnapshot = () => true;

/** Reads and toggles the `.dark` class on <html>, persisting the choice. */
export function useColorScheme() {
  const isDark = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  const toggle = useCallback(() => {
    const nextIsDark = !document.documentElement.classList.contains('dark');
    document.documentElement.classList.toggle('dark', nextIsDark);
    localStorage.setItem(THEME_STORAGE_KEY, nextIsDark ? 'dark' : 'light');
  }, []);

  return { isDark, toggle };
}
