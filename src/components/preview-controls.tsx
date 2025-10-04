'use client';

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

export default function PreviewControls({
  onResetView,
  onZoomOut,
  onZoomIn,
  onFullScreen,
  className
}: PreviewControlsProps) {
  return (
    <div className={`absolute top-4 right-4 w-[197px] h-[49px] flex items-center justify-center gap-1 backdrop-blur-md border border-gray-300/50 rounded-2xl p-2 shadow-xl ${className || ''}`} style={{ backgroundColor: '#1E293B' }}>
      {/* Reset View */}
      <button
        onClick={onResetView}
        className="w-[33px] h-[33px] flex items-center justify-center hover:bg-slate-600 rounded-md text-slate-400 hover:text-white transition-all duration-200 hover:scale-105"
        title="Reset view"
      >
        <ResetViewIcon className="w-[24px] h-[24px]" />
      </button>
      
      {/* Zoom Out (Lupa-) */}
      <button
        onClick={onZoomOut}
        className="w-[33px] h-[33px] flex items-center justify-center hover:bg-slate-600 rounded-md text-slate-400 hover:text-white transition-all duration-200 hover:scale-105"
        title="Diminuir zoom"
      >
        <ZoomOutIcon className="w-[24px] h-[24px]" />
      </button>
      
      {/* Zoom In (Lupa+) */}
      <button
        onClick={onZoomIn}
        className="w-[33px] h-[33px] flex items-center justify-center hover:bg-slate-600 rounded-md text-slate-400 hover:text-white transition-all duration-200 hover:scale-105"
        title="Aumentar zoom"
      >
        <ZoomInIcon className="w-[24px] h-[24px]" />
      </button>
      
      {/* Full Screen */}
      <button
        onClick={onFullScreen}
        className="w-[33px] h-[33px] flex items-center justify-center hover:bg-slate-600 rounded-md text-slate-400 hover:text-white transition-all duration-200 hover:scale-105"
        title="Tela cheia"
      >
        <FullScreenIcon className="w-[24px] h-[24px]" />
      </button>
    </div>
  );
}