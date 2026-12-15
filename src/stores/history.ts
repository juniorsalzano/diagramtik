import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { browserStorage } from '@/lib/browser-storage';

export type HistoryEntryType = 'manual' | 'auto';

export interface HistoryEntry {
  id: string;
  type: HistoryEntryType;
  createdAt: number;
  code: string;
  config: string;
}

const MAX_ENTRIES_PER_TYPE = 50;

interface HistoryState {
  entries: HistoryEntry[];
  addEntry: (type: HistoryEntryType, snapshot: Pick<HistoryEntry, 'code' | 'config'>) => void;
  removeEntry: (id: string) => void;
  clear: (type: HistoryEntryType) => void;
}

function isSameSnapshot(entry: HistoryEntry | undefined, snapshot: Pick<HistoryEntry, 'code' | 'config'>) {
  return entry?.code === snapshot.code && entry?.config === snapshot.config;
}

export const useHistoryStore = create<HistoryState>()(
  persist(
    (set, get) => ({
      entries: [],
      addEntry: (type, snapshot) => {
        const latestOfType = get().entries.find((entry) => entry.type === type);
        if (isSameSnapshot(latestOfType, snapshot)) return;

        const entry: HistoryEntry = { id: crypto.randomUUID(), type, createdAt: Date.now(), ...snapshot };
        set(({ entries }) => {
          const sameType = [entry, ...entries.filter((item) => item.type === type)].slice(0, MAX_ENTRIES_PER_TYPE);
          const otherTypes = entries.filter((item) => item.type !== type);
          return { entries: [...sameType, ...otherTypes].sort((a, b) => b.createdAt - a.createdAt) };
        });
      },
      removeEntry: (id) => set(({ entries }) => ({ entries: entries.filter((entry) => entry.id !== id) })),
      clear: (type) => set(({ entries }) => ({ entries: entries.filter((entry) => entry.type !== type) })),
    }),
    { name: 'diagramtik-history', storage: browserStorage }
  )
);
