'use client';

import { useEffect, useState } from 'react';
import DiagramPreview from '@/components/diagram-preview';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { useMermaidRender } from '@/hooks/use-mermaid-render';
import { deserializeState, type SerializedState } from '@/lib/diagram-state';

type ViewState = SerializedState | 'invalid' | null;

export default function ViewPage() {
  const [state, setState] = useState<ViewState>(null);
  const diagram = state && state !== 'invalid' ? state : null;
  const { isDark } = useColorScheme();
  const { svg, error } = useMermaidRender({
    isDark,
    code: diagram?.code ?? '',
    configJson: diagram?.mermaid ?? '{}',
    rough: diagram?.rough === true,
    debounceMs: 0,
  });

  useEffect(() => {
    const loadFromHash = () => setState(deserializeState(window.location.hash) ?? 'invalid');
    loadFromHash();
    window.addEventListener('hashchange', loadFromHash);
    return () => window.removeEventListener('hashchange', loadFromHash);
  }, []);

  if (state === 'invalid' || (error && !svg)) {
    return (
      <div className="flex h-screen w-full items-center justify-center bg-canvas p-8 text-center text-muted-foreground">
        {state === 'invalid' ? 'Diagrama não encontrado ou link inválido.' : `Erro ao renderizar o diagrama: ${error}`}
      </div>
    );
  }

  return (
    <div className="h-screen w-full">
      <DiagramPreview svgContent={svg} hideControls />
    </div>
  );
}
