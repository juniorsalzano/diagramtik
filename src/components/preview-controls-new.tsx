'use client';

import { Maximize2, Search, ZoomIn, ZoomOut } from 'lucide-react';

interface PreviewControlsProps {
  onZoomOut: () => void;
  onZoomIn: () => void;
  onSearch: () => void;
  onFitToView: () => void;
  className?: string;
}

export default function PreviewControls({
  onZoomOut,
  onZoomIn,
  onSearch,
  onFitToView,
  className
}: PreviewControlsProps) {
  return (
    <div className={`absolute top-4 right-4 flex items-center bg-slate-700 rounded-lg p-1 ${className || ''}`}>
      {/* Fit to View - primeiro ícone */}
      <button
        onClick={onFitToView}
        className="p-2 hover:bg-slate-600 rounded text-white transition-colors"
        title="Ajustar à tela"
      >
        <Maximize2 className="w-4 h-4" />
      </button>
      
      {/* Search */}
      <button
        onClick={onSearch}
        className="p-2 hover:bg-slate-600 rounded text-white transition-colors"
        title="Buscar"
      >
        <Search className="w-4 h-4" />
      </button>
      
      {/* Zoom In */}
      <button
        onClick={onZoomIn}
        className="p-2 hover:bg-slate-600 rounded text-white transition-colors"
        title="Aumentar zoom"
      >
        <ZoomIn className="w-4 h-4" />
      </button>
      
      {/* Zoom Out */}
      <button
        onClick={onZoomOut}
        className="p-2 hover:bg-slate-600 rounded text-white transition-colors"
        title="Diminuir zoom"
      >
        <ZoomOut className="w-4 h-4" />
      </button>
    </div>
  );
}