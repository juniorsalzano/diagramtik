'use client';

import { useEffect } from 'react';
import { deserializeState, serializeState } from '@/lib/diagram-state';
import { useDiagramStore } from '@/stores/diagram';

const URL_SYNC_DEBOUNCE_MS = 500;

/**
 * Loads the diagram from a `#pako:` hash on mount and keeps the hash
 * updated as the user edits, so the address bar is always a shareable link.
 */
export function useUrlStateSync() {
  const code = useDiagramStore((state) => state.code);
  const config = useDiagramStore((state) => state.config);

  useEffect(() => {
    const loadFromHash = () => {
      const state = deserializeState(window.location.hash);
      if (state) useDiagramStore.getState().loadState(state);
    };

    loadFromHash();
    window.addEventListener('hashchange', loadFromHash);
    return () => window.removeEventListener('hashchange', loadFromHash);
  }, []);

  useEffect(() => {
    const timer = setTimeout(() => {
      const hash = `#${serializeState(useDiagramStore.getState().toSerializedState())}`;
      if (window.location.hash !== hash) window.history.replaceState(null, '', hash);
    }, URL_SYNC_DEBOUNCE_MS);
    return () => clearTimeout(timer);
  }, [code, config]);
}
