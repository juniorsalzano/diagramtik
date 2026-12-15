'use client';

import { useEffect, useState } from 'react';
import DiagramPreview from '@/components/diagram-preview';
import { useMermaidRender } from '@/hooks/use-mermaid-render';
import { deserializeState, type SerializedState } from '@/lib/diagram-state';

type ViewState = SerializedState | 'invalid' | null;

export default function ViewPage() {
  const [state, setState] = useState<ViewState>(null);
  const diagram = state && state !== 'invalid' ? state : null;
  const { svg, error } = useMermaidRender(diagram?.code ?? '', diagram?.mermaid ?? '{}', 0);

  useEffect(() => {
    const loadFromHash = () => setState(deserializeState(window.location.hash) ?? 'invalid');
    loadFromHash();
    window.addEventListener('hashchange', loadFromHash);
    return () => window.removeEventListener('hashchange', loadFromHash);
  }, []);

  if (state === 'invalid' || (error && !svg)) {
    return (
      <div className="flex h-screen w-full items-center justify-center bg-gray-900 p-8 text-center text-gray-400">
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
