'use client';

import { useCallback, useEffect, useRef, type ReactNode } from 'react';
import { TransformWrapper, TransformComponent, type ReactZoomPanPinchContentRef } from 'react-zoom-pan-pinch';
import { cn } from '@/lib/utils';
import PreviewControls from './preview-controls';

interface DiagramPreviewProps {
  svgContent: string;
  onFullScreen?: () => void;
  hideControls?: boolean;
  showGrid?: boolean;
  /** Extra overlays rendered on top of the canvas (toolbars, status, etc.). */
  children?: ReactNode;
  className?: string;
}

const FIT_ANIMATION_MS = 200;

export default function DiagramPreview({
  svgContent,
  onFullScreen,
  hideControls = false,
  showGrid = false,
  children,
  className,
}: DiagramPreviewProps) {
  const transformRef = useRef<ReactZoomPanPinchContentRef>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const hasFittedRef = useRef(false);

  const fitToView = useCallback((animationTime = FIT_ANIMATION_MS) => {
    const svgElement = contentRef.current?.querySelector('svg');
    if (!transformRef.current || !contentRef.current || !svgElement) return;

    const wrapper = transformRef.current.instance.wrapperComponent;
    if (!wrapper) return;

    const { width: svgWidth, height: svgHeight } = svgElement.getBoundingClientRect();
    const currentScale = transformRef.current.instance.transformState.scale;
    const naturalWidth = svgWidth / currentScale;
    const naturalHeight = svgHeight / currentScale;
    const scale = Math.min(
      (wrapper.clientWidth * 0.9) / naturalWidth,
      (wrapper.clientHeight * 0.9) / naturalHeight,
      2
    );
    transformRef.current.centerView(scale, animationTime);
  }, []);

  // Fit the first diagram to the viewport; later edits keep the user's pan/zoom.
  useEffect(() => {
    if (!svgContent || hasFittedRef.current) return;
    hasFittedRef.current = true;
    requestAnimationFrame(() => fitToView(0));
  }, [svgContent, fitToView]);

  return (
    <div
      className={cn(
        'relative h-full w-full overflow-hidden bg-canvas',
        showGrid && 'canvas-grid',
        className
      )}
    >
      <TransformWrapper
        ref={transformRef}
        initialScale={1}
        minScale={0.1}
        maxScale={10}
        wheel={{ step: 0.1 }}
        doubleClick={{ disabled: true }}
        limitToBounds={false}
        smooth
      >
        <TransformComponent wrapperClass="!w-full !h-full" contentClass="!w-full !h-full flex items-center justify-center">
          <div
            ref={contentRef}
            className="flex select-none items-center justify-center"
            dangerouslySetInnerHTML={{ __html: svgContent }}
          />
        </TransformComponent>
      </TransformWrapper>

      {!hideControls && (
        <PreviewControls
          onResetView={() => fitToView()}
          onZoomOut={() => transformRef.current?.zoomOut()}
          onZoomIn={() => transformRef.current?.zoomIn()}
          onFullScreen={() => onFullScreen?.()}
        />
      )}

      {children}
    </div>
  );
}
