'use client';

import { useRef, useState } from 'react';
import { TransformWrapper, TransformComponent, ReactZoomPanPinchContentRef } from 'react-zoom-pan-pinch';
import PreviewControls from './preview-controls';

interface DiagramPreviewProps {
  svgContent: string;
  onFullScreen?: () => void;
  hideControls?: boolean;
}

export default function DiagramPreview({ svgContent, onFullScreen, hideControls = false }: DiagramPreviewProps) {
  const transformRef = useRef<ReactZoomPanPinchContentRef>(null);
  const [resetKey, setResetKey] = useState(0);

  const handleResetView = () => setResetKey((previous) => previous + 1);
  const handleZoomOut = () => transformRef.current?.zoomOut();
  const handleZoomIn = () => transformRef.current?.zoomIn();

  return (
    <div
      className={`${hideControls ? 'h-full w-full' : 'flex-1'} relative flex items-center justify-center overflow-hidden bg-gray-900`}
      style={{ maxWidth: '100%', maxHeight: '100%' }}
    >
      <TransformWrapper
        key={resetKey}
        ref={transformRef}
        initialScale={1}
        minScale={0.1}
        maxScale={5}
        wheel={{ step: 0.1 }}
        doubleClick={{ disabled: true }}
        centerOnInit
        limitToBounds={false}
        smooth
        velocityAnimation={{ sensitivity: 1, animationTime: 200 }}
        centerZoomedOut
      >
        <TransformComponent
          wrapperClass="!w-full !h-full"
          contentClass="!w-full !h-full flex items-center justify-center"
        >
          <div
            className="flex select-none items-center justify-center"
            dangerouslySetInnerHTML={{ __html: svgContent }}
          />
        </TransformComponent>
      </TransformWrapper>

      {!hideControls && (
        <PreviewControls
          onResetView={handleResetView}
          onZoomOut={handleZoomOut}
          onZoomIn={handleZoomIn}
          onFullScreen={() => onFullScreen?.()}
        />
      )}
    </div>
  );
}
