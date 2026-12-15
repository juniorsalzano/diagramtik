'use client';

import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';
import ResetViewIcon from './icons/reset-view-icon';
import ZoomOutIcon from './icons/zoom-out-icon';
import ZoomInIcon from './icons/zoom-in-icon';
import FullScreenIcon from './icons/full-screen-icon';

interface PreviewControlsProps {
  onResetView: () => void;
  onZoomOut: () => void;
  onZoomIn: () => void;
  onFullScreen: () => void;
  className?: string;
}

function ControlButton({ title, onClick, children }: { title: string; onClick: () => void; children: ReactNode }) {
  return (
    <button
      type="button"
      title={title}
      aria-label={title}
      onClick={onClick}
      className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-md text-foreground transition-colors hover:bg-panel-strong"
    >
      {children}
    </button>
  );
}

export default function PreviewControls({ onResetView, onZoomOut, onZoomIn, onFullScreen, className }: PreviewControlsProps) {
  return (
    <div className={cn('absolute top-3 right-3 flex items-center gap-1 rounded-xl bg-panel p-1.5 shadow-sm', className)}>
      <ControlButton title="Ajustar à tela" onClick={onResetView}>
        <ResetViewIcon className="h-5 w-5" />
      </ControlButton>
      <ControlButton title="Diminuir zoom" onClick={onZoomOut}>
        <ZoomOutIcon className="h-5 w-5" />
      </ControlButton>
      <ControlButton title="Aumentar zoom" onClick={onZoomIn}>
        <ZoomInIcon className="h-5 w-5" />
      </ControlButton>
      <div className="mx-1 h-6 w-px bg-border" />
      <ControlButton title="Tela cheia" onClick={onFullScreen}>
        <FullScreenIcon className="h-5 w-5" />
      </ControlButton>
    </div>
  );
}
