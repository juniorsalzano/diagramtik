'use client';

import type { ReactNode } from 'react';
import { Grid3x3, PenLine } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useDiagramStore } from '@/stores/diagram';

function ToggleButton({ title, isActive, onClick, children }: { title: string; isActive: boolean; onClick: () => void; children: ReactNode }) {
  return (
    <button
      type="button"
      title={title}
      aria-label={title}
      aria-pressed={isActive}
      onClick={onClick}
      className={cn(
        'flex h-9 w-9 cursor-pointer items-center justify-center rounded-md transition-colors hover:bg-panel-strong',
        isActive ? 'bg-panel-strong text-foreground' : 'text-muted-foreground'
      )}
    >
      {children}
    </button>
  );
}

/** Bottom-left toolbar: hand-drawn (rough) look and background grid toggles. */
export default function CanvasToolbar() {
  const { rough, grid, toggleRough, toggleGrid } = useDiagramStore();

  return (
    <div className="absolute bottom-3 left-3 flex items-center gap-1 rounded-xl bg-panel p-1.5 shadow-sm">
      <ToggleButton title="Modo desenhado à mão (rough)" isActive={rough} onClick={toggleRough}>
        <PenLine className="h-5 w-5" />
      </ToggleButton>
      <ToggleButton title="Grade de fundo" isActive={grid} onClick={toggleGrid}>
        <Grid3x3 className="h-5 w-5" />
      </ToggleButton>
    </div>
  );
}
