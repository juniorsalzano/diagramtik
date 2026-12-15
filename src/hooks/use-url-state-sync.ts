'use client';

import { useEffect } from 'react';
import { deserializeState, serializeState } from '@/lib/diagram-state';
import { useDiagramStore } from '@/stores/diagram';

const URL_SYNC_DEBOUNCE_MS = 500;

function writeStateToHash() {
  const hash = `#${serializeState(useDiagramStore.getState().toSerializedState())}`;
  if (window.location.hash !== hash) window.history.replaceState(null, '', hash);
}

/**
 * Loads the diagram from a `#pako:` hash on mount and keeps the hash
 * updated as the user edits, so the address bar is always a shareable link.
 */
export function useUrlStateSync() {
  useEffect(() => {
    const loadFromHash = () => {
      const state = deserializeState(window.location.hash);
      if (state) useDiagramStore.getState().loadState(state);
    };

    loadFromHash();
    writeStateToHash();
    window.addEventListener('hashchange', loadFromHash);

    let timer: ReturnType<typeof setTimeout> | undefined;
    const unsubscribe = useDiagramStore.subscribe(() => {
      clearTimeout(timer);
      timer = setTimeout(writeStateToHash, URL_SYNC_DEBOUNCE_MS);
    });

    return () => {
      clearTimeout(timer);
      unsubscribe();
      window.removeEventListener('hashchange', loadFromHash);
    };
  }, []);
}
