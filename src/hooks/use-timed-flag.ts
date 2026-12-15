'use client';

import { useCallback, useEffect, useRef, useState } from 'react';

/** A boolean that turns itself off after `durationMs` (e.g. "Copied!" feedback). */
export function useTimedFlag(durationMs = 2000): [boolean, () => void] {
  const [isOn, setIsOn] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);

  useEffect(() => () => clearTimeout(timer.current), []);

  const trigger = useCallback(() => {
    clearTimeout(timer.current);
    setIsOn(true);
    timer.current = setTimeout(() => setIsOn(false), durationMs);
  }, [durationMs]);

  return [isOn, trigger];
}
