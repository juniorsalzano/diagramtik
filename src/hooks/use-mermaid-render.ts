'use client';

import { useEffect, useState } from 'react';
import { matchThemeToColorScheme, parseMermaidConfig } from '@/lib/mermaid-config';

interface RenderResult {
  svg: string;
  error: string | null;
}

const RENDER_DEBOUNCE_MS = 300;

/**
 * Workaround for mermaid 12 block diagrams: they `JSON.stringify` a d3 selection whose
 * parent is <html>, and React 19 stores circular internals (`__reactFiber$…`) on <html>,
 * which throws "Converting circular structure to JSON". React only reads those keys
 * directly, so making them non-enumerable is invisible to React and skipped by JSON.
 */
function hideReactInternalsFromJson() {
  const root = document.documentElement as unknown as Record<string, unknown>;
  for (const key of Object.keys(root)) {
    if (key.startsWith('__react')) Object.defineProperty(root, key, { enumerable: false });
  }
}
let renderCounter = 0;

interface RenderInput {
  code: string;
  configJson: string;
  rough?: boolean;
  /** When set, light/dark theme pairs are swapped to match the UI color scheme. */
  isDark?: boolean;
  debounceMs?: number;
}

/**
 * Renders Mermaid code to SVG. On error the last valid SVG is kept
 * (same behavior as mermaid.live) and the error message is returned.
 */
export function useMermaidRender({ code, configJson, rough = false, isDark, debounceMs = RENDER_DEBOUNCE_MS }: RenderInput): RenderResult {
  const [result, setResult] = useState<RenderResult>({ svg: '', error: null });

  useEffect(() => {
    let cancelled = false;

    const render = async () => {
      if (!code.trim()) {
        setResult({ svg: '', error: null });
        return;
      }

      try {
        const parsedConfig = parseMermaidConfig(configJson);
        const config =
          isDark === undefined ? parsedConfig : { ...parsedConfig, theme: matchThemeToColorScheme(parsedConfig.theme, isDark) };
        const { default: mermaid } = await import('mermaid');
        mermaid.initialize({ ...config, ...(rough && { look: 'handDrawn' }), startOnLoad: false });
        await mermaid.parse(code);
        hideReactInternalsFromJson();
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
  }, [code, configJson, rough, isDark, debounceMs]);

  return result;
}
