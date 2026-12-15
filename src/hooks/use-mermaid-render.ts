'use client';

import { useEffect, useState } from 'react';
import { parseMermaidConfig } from '@/lib/mermaid-config';

interface RenderResult {
  svg: string;
  error: string | null;
}

const RENDER_DEBOUNCE_MS = 300;
let renderCounter = 0;

/**
 * Renders Mermaid code to SVG. On error the last valid SVG is kept
 * (same behavior as mermaid.live) and the error message is returned.
 */
export function useMermaidRender(code: string, configJson: string, debounceMs = RENDER_DEBOUNCE_MS): RenderResult {
  const [result, setResult] = useState<RenderResult>({ svg: '', error: null });

  useEffect(() => {
    let cancelled = false;

    const render = async () => {
      if (!code.trim()) {
        setResult({ svg: '', error: null });
        return;
      }

      try {
        const config = parseMermaidConfig(configJson);
        const { default: mermaid } = await import('mermaid');
        mermaid.initialize({ ...config, startOnLoad: false });
        await mermaid.parse(code);
        const { svg } = await mermaid.render(`diagram-${++renderCounter}`, code);
        if (!cancelled) setResult({ svg, error: null });
      } catch (error) {
        if (cancelled) return;
        const message = error instanceof Error ? error.message : String(error);
        setResult((previous) => ({ svg: previous.svg, error: message }));
      }
    };

    const timer = setTimeout(render, debounceMs);
    return () => {
      cancelled = true;
      clearTimeout(timer);
    };
  }, [code, configJson, debounceMs]);

  return result;
}
