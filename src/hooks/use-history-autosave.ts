'use client';

import { useEffect } from 'react';
import { useDiagramStore } from '@/stores/diagram';
import { useHistoryStore } from '@/stores/history';

const AUTOSAVE_INTERVAL_MS = 60_000;

/** Adds a Timeline entry every minute when the diagram changed since the last one. */
export function useHistoryAutosave() {
  useEffect(() => {
    const interval = setInterval(() => {
      const { code, config } = useDiagramStore.getState();
      useHistoryStore.getState().addEntry('auto', { code, config });
    }, AUTOSAVE_INTERVAL_MS);
    return () => clearInterval(interval);
  }, []);
}
