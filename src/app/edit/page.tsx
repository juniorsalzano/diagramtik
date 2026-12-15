'use client';

import Header from '@/components/Header';
import CodeEditor from '@/components/CodeEditor';
import DiagramActions from '@/components/diagram-actions';
import DiagramPreview from '@/components/diagram-preview';
import { useMermaidRender } from '@/hooks/use-mermaid-render';
import { useUrlStateSync } from '@/hooks/use-url-state-sync';
import { buildStateUrl } from '@/lib/diagram-state';
import { useDiagramStore } from '@/stores/diagram';

export default function EditPage() {
  const code = useDiagramStore((state) => state.code);
  const config = useDiagramStore((state) => state.config);
  const { svg, error } = useMermaidRender(code, config);

  useUrlStateSync();

  const handleFullScreen = () => {
    const url = buildStateUrl('/view', useDiagramStore.getState().toSerializedState());
    window.open(url, '_blank', 'noopener');
  };

  return (
    <div className="flex h-screen flex-col bg-gradient-to-br from-background via-accent to-muted">
      <Header>
        <DiagramActions svgContent={svg} />
      </Header>

      <div className="flex flex-1" style={{ height: 'calc(100vh - 65px)' }}>
        {/* EDITOR - Lado Esquerdo */}
        <div style={{ width: '570px' }} className="bg-background">
          <CodeEditor className="h-full" error={error} />
        </div>

        {/* PREVIEW - Lado Direito */}
        <DiagramPreview svgContent={svg} onFullScreen={handleFullScreen} />
      </div>
    </div>
  );
}
