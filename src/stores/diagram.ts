import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { DEFAULT_MERMAID_CONFIG } from '@/lib/mermaid-config';
import type { SerializedState } from '@/lib/diagram-state';

const DEFAULT_CODE = `flowchart TD
    A[Christmas] -->|Get money| B(Go shopping)
    B --> C{Let me think}
    C -->|One| D[Laptop]
    C -->|Two| E[iPhone]
    C -->|Three| F[fa:fa-car Car]`;

interface DiagramState {
  code: string;
  config: string;
  setCode: (code: string) => void;
  setConfig: (config: string) => void;
  loadState: (state: SerializedState) => void;
  toSerializedState: () => SerializedState;
}

export const useDiagramStore = create<DiagramState>()(
  persist(
    (set, get) => ({
      code: DEFAULT_CODE,
      config: DEFAULT_MERMAID_CONFIG,
      setCode: (code) => set({ code }),
      setConfig: (config) => set({ config }),
      loadState: (state) => set({ code: state.code, config: state.mermaid }),
      toSerializedState: () => ({
        code: get().code,
        mermaid: get().config,
        autoSync: true,
        updateDiagram: true,
        panZoom: true,
        rough: false,
      }),
    }),
    {
      name: 'diagramtik-storage',
      version: 1,
      partialize: ({ code, config }) => ({ code, config }),
      migrate: (persisted) => {
        const { code } = (persisted ?? {}) as { code?: string };
        return { code: code ?? DEFAULT_CODE, config: DEFAULT_MERMAID_CONFIG };
      },
    }
  )
);
