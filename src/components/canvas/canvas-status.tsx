'use client';

import { Moon, Sun } from 'lucide-react';
import { useColorScheme } from '@/hooks/use-color-scheme';

const MERMAID_VERSION = process.env.NEXT_PUBLIC_MERMAID_VERSION;

/** Bottom-right corner: mermaid version and the light/dark toggle. */
export default function CanvasStatus() {
  const { isDark, toggle } = useColorScheme();

  return (
    <div className="absolute right-3 bottom-3 flex items-center gap-2 rounded-xl bg-panel p-1.5 pl-3 shadow-sm">
      {MERMAID_VERSION && <span className="text-sm text-muted-foreground">v{MERMAID_VERSION}</span>}
      <button
        type="button"
        onClick={toggle}
        title={isDark ? 'Tema claro' : 'Tema escuro'}
        aria-label={isDark ? 'Tema claro' : 'Tema escuro'}
        className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-md transition-colors hover:bg-panel-strong"
      >
        {isDark ? <Moon className="h-5 w-5" /> : <Sun className="h-5 w-5" />}
      </button>
    </div>
  );
}
