'use client';

import { useCallback, useState, type PointerEvent } from 'react';

interface ResizableWidthOptions {
  initial: number;
  min: number;
  /** Fraction of the window width the panel may take at most. */
  maxRatio: number;
}

/** Width controlled by dragging a handle (pointer capture keeps the drag smooth over iframes/canvas). */
export function useResizableWidth({ initial, min, maxRatio }: ResizableWidthOptions) {
  const [width, setWidth] = useState(initial);

  const onPointerDown = useCallback(
    (event: PointerEvent<HTMLElement>) => {
      const handle = event.currentTarget;
      const startX = event.clientX;
      const startWidth = width;
      handle.setPointerCapture(event.pointerId);

      const onMove = (moveEvent: globalThis.PointerEvent) => {
        const max = window.innerWidth * maxRatio;
        setWidth(Math.min(max, Math.max(min, startWidth + moveEvent.clientX - startX)));
      };
      const onUp = () => {
        handle.removeEventListener('pointermove', onMove);
        handle.removeEventListener('pointerup', onUp);
      };
      handle.addEventListener('pointermove', onMove);
      handle.addEventListener('pointerup', onUp);
    },
    [width, min, maxRatio]
  );

  return { width, handleProps: { onPointerDown } };
}
