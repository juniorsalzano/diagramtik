import { create } from 'zustand'
import { persist } from 'zustand/middleware'

interface DiagramState {
  code: string
  theme: 'light' | 'dark'
  diagramType: string
  setCode: (code: string) => void
  setTheme: (theme: 'light' | 'dark') => void
  setDiagramType: (type: string) => void
}

export const useDiagramStore = create<DiagramState>()(
  persist(
    (set) => ({
      code: `graph TD
    A[Christmas] -->|Get money| B(Go shopping)
    B --> C{Let me think}
    C -->|One| D[Laptop]
    C -->|Two| E[iPhone]
    C -->|Three| F[fa:fa-car Car]`,
      theme: 'light',
      diagramType: 'graph',
      setCode: (code) => set({ code }),
      setTheme: (theme) => set({ theme }),
      setDiagramType: (type) => set({ diagramType: type }),
    }),
    {
      name: 'diagramtik-storage',
    }
  )
)
