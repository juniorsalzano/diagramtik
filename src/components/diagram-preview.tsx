'use client';

import { useRef, useState } from 'react';
import { TransformWrapper, TransformComponent, ReactZoomPanPinchContentRef } from 'react-zoom-pan-pinch';
import screenfull from 'screenfull';
import PreviewControls from './preview-controls';

interface DiagramPreviewProps {
  svgContent: string;
}

export default function DiagramPreview({ svgContent }: DiagramPreviewProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const transformRef = useRef<ReactZoomPanPinchContentRef>(null);
  const [isFullScreen, setIsFullScreen] = useState(false);
  const [resetKey, setResetKey] = useState(0);

  const handleResetView = () => {
    setResetKey(prev => prev + 1);
  };

  const handleZoomOut = () => {
    if (transformRef.current) {
      transformRef.current.zoomOut();
    }
  };

  const handleZoomIn = () => {
    if (transformRef.current) {
      transformRef.current.zoomIn();
    }
  };

  const handleFullScreen = () => {
    if (!containerRef.current) return;
    
    if (screenfull.isEnabled) {
      screenfull.toggle(containerRef.current);
      setIsFullScreen(!isFullScreen);
    }
  };

  return (
    <div 
      ref={containerRef}
      className={`flex-1 bg-gray-900 flex items-center justify-center relative overflow-hidden ${isFullScreen ? 'fixed inset-0 z-50' : ''}`}
      style={{ maxWidth: '100%', maxHeight: '100%' }}
    >
      <TransformWrapper
        key={resetKey}
        ref={transformRef}
        initialScale={1.7}
        minScale={0.1}
        maxScale={3}
        wheel={{ step: 0.1 }}
        doubleClick={{ disabled: true }}
        centerOnInit={true}
        limitToBounds={true}
        smooth={true}
        velocityAnimation={{ sensitivity: 1, animationTime: 200 }}
        panning={{ disabled: false }}
        centerZoomedOut={true}
      >
        <TransformComponent
          wrapperClass="!w-full !h-full"
          contentClass="!w-full !h-full flex items-center justify-center"
        >
          <div 
            className="flex items-center justify-center select-none"
            dangerouslySetInnerHTML={{ __html: svgContent }}
          />
        </TransformComponent>
      </TransformWrapper>
      
      <PreviewControls
        onResetView={handleResetView}
        onZoomOut={handleZoomOut}
        onZoomIn={handleZoomIn}
        onFullScreen={handleFullScreen}
      />
    </div>
  );
}