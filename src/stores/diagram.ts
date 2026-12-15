import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { browserStorage } from '@/lib/browser-storage';
import { DEFAULT_MERMAID_CONFIG } from '@/lib/mermaid-config';
import type { SerializedState } from '@/lib/diagram-state';

export const DEFAULT_CODE = `flowchart TD
    A[Christmas] -->|Get money| B(Go shopping)
    B --> C{Let me think}
    C -->|One| D[Laptop]
    C -->|Two| E[iPhone]
    C -->|Three| F[fa:fa-car Car]
  `;

interface DiagramState {
  code: string;
  config: string;
  rough: boolean;
  grid: boolean;
  setCode: (code: string) => void;
  setConfig: (config: string) => void;
  toggleRough: () => void;
  toggleGrid: () => void;
  loadState: (state: SerializedState) => void;
  toSerializedState: () => SerializedState;
}

export const useDiagramStore = create<DiagramState>()(
  persist(
    (set, get) => ({
      code: DEFAULT_CODE,
      config: DEFAULT_MERMAID_CONFIG,
      rough: false,
      grid: true,
      setCode: (code) => set({ code }),
      setConfig: (config) => set({ config }),
      toggleRough: () => set((state) => ({ rough: !state.rough })),
      toggleGrid: () => set((state) => ({ grid: !state.grid })),
      loadState: (state) =>
        set({
          code: state.code,
          config: state.mermaid,
          rough: state.rough === true,
          grid: state.grid !== false,
        }),
      toSerializedState: () => {
        const { code, config, rough, grid } = get();
        return { code, mermaid: config, grid, rough, panZoom: true, autoSync: true, updateDiagram: true };
      },
    }),
    {
      name: 'diagramtik-storage',
      storage: browserStorage,
      version: 2,
      partialize: ({ code, config, rough, grid }) => ({ code, config, rough, grid }),
      migrate: (persisted) => {
        const { code } = (persisted ?? {}) as { code?: string };
        return { code: code ?? DEFAULT_CODE, config: DEFAULT_MERMAID_CONFIG, rough: false, grid: true };
      },
    }
  )
);
