'use client';

import Header from '@/components/Header';
import CodeEditor from '@/components/CodeEditor';
import DiagramPreview from '@/components/diagram-preview';
import { useDiagramStore } from '@/stores/diagram';
import mermaid from 'mermaid';
import { useEffect, useState } from 'react';

export default function Home() {
  const { code } = useDiagramStore();
  const [svgContent, setSvgContent] = useState<string>('');

  useEffect(() => {
    mermaid.initialize({ 
      startOnLoad: false,
      theme: 'dark',
      themeVariables: {
        background: 'transparent'
      }
    });
  }, []);

  useEffect(() => {
    const renderDiagram = async () => {
      if (!code.trim()) return;
      
      try {
        const { svg } = await mermaid.render('diagram', code);
        setSvgContent(svg);
      } catch (error) {
        console.error('Erro ao renderizar diagrama:', error);
        setSvgContent('<p>Erro na sintaxe do diagrama</p>');
      }
    };

    const debounce = setTimeout(renderDiagram, 300);
    return () => clearTimeout(debounce);
  }, [code]);

  return (
    <div className="h-screen flex flex-col bg-gradient-to-br from-background via-accent to-muted">
      <Header />
      
      <div className="flex-1 flex" style={{ height: 'calc(100vh - 65px)' }}>
        {/* EDITOR - Lado Esquerdo */}
        <div 
          style={{ width: '570px' }} 
          className="bg-background"
        >
          <CodeEditor className="h-full" />
        </div>
        
        {/* PREVIEW - Lado Direito */}
        <DiagramPreview svgContent={svgContent} />
      </div>
    </div>
  );
}
