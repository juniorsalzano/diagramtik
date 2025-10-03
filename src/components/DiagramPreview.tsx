'use client';

import { useState, useEffect, useRef } from 'react';
import { ZoomIn, ZoomOut, Maximize2, Download, RotateCcw, Settings } from 'lucide-react';
import { Button } from '@/components/ui/button';
import mermaid from 'mermaid';

interface DiagramPreviewProps {
  code: string;
  className?: string;
}

export default function DiagramPreview({ code, className }: DiagramPreviewProps) {
  const [svgContent, setSvgContent] = useState<string>('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string>('');
  const [zoom, setZoom] = useState(100);
  const containerRef = useRef<HTMLDivElement>(null);
  const mermaidRef = useRef<HTMLDivElement>(null);

  // Configurar Mermaid
  useEffect(() => {
    mermaid.initialize({
      startOnLoad: false,
      theme: 'default',
      securityLevel: 'loose',
      fontFamily: 'var(--font-sans)',
    });
  }, []);

  // Renderizar diagrama quando o código mudar
  useEffect(() => {
    if (!code.trim()) {
      setSvgContent('');
      return;
    }

    const renderDiagram = async () => {
      setIsLoading(true);
      setError('');

      try {
        const { svg } = await mermaid.render('mermaid-diagram', code);
        setSvgContent(svg);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Erro ao renderizar diagrama');
        setSvgContent('');
      } finally {
        setIsLoading(false);
      }
    };

    const debounceTimer = setTimeout(renderDiagram, 300);
    return () => clearTimeout(debounceTimer);
  }, [code]);

  const handleZoomIn = () => {
    setZoom(prev => Math.min(prev + 25, 300));
  };

  const handleZoomOut = () => {
    setZoom(prev => Math.max(prev - 25, 25));
  };

  const handleResetZoom = () => {
    setZoom(100);
  };

  const handleFullscreen = () => {
    if (containerRef.current) {
      if (document.fullscreenElement) {
        document.exitFullscreen();
      } else {
        containerRef.current.requestFullscreen();
      }
    }
  };

  const handleExport = () => {
    if (svgContent) {
      const blob = new Blob([svgContent], { type: 'image/svg+xml' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'diagram.svg';
      a.click();
      URL.revokeObjectURL(url);
    }
  };

  return (
    <div className={`w-full h-full ${className || ''}`}>
      {/* Container da janela com bordas arredondadas */}
      <div ref={containerRef} className="w-full h-full flex flex-col rounded-lg border-2 border-border shadow-2xl bg-card overflow-hidden">
        {/* Header do Preview */}
        <div className="flex items-center justify-between px-4 py-3 bg-muted/50 border-b border-border">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-red-500 shadow-sm"></div>
            <div className="w-3 h-3 rounded-full bg-yellow-500 shadow-sm"></div>
            <div className="w-3 h-3 rounded-full bg-green-500 shadow-sm"></div>
            <div className="ml-4 flex items-center gap-2">
              <span className="text-sm font-medium text-foreground">Preview</span>
              <div className="w-px h-4 bg-border"></div>
              <span className="text-sm text-muted-foreground">
                {isLoading ? 'Renderizando...' : error ? 'Erro' : 'Pronto'}
              </span>
              {isLoading && <div className="w-2 h-2 rounded-full bg-yellow-500 animate-pulse"></div>}
              {!isLoading && !error && svgContent && <div className="w-2 h-2 rounded-full bg-green-500"></div>}
              {error && <div className="w-2 h-2 rounded-full bg-red-500"></div>}
            </div>
          </div>
          
          {/* Controles do Preview */}
          <div className="flex items-center gap-1">
            <span className="text-xs text-muted-foreground mr-2">
              {zoom}%
            </span>
            
            <Button
              variant="ghost"
              size="sm"
              className="h-8 w-8 p-0"
              onClick={handleZoomOut}
              disabled={zoom <= 25}
            >
              <ZoomOut className="h-3 w-3" />
            </Button>
            
            <Button
              variant="ghost"
              size="sm"
              className="h-8 w-8 p-0"
              onClick={handleResetZoom}
            >
              <RotateCcw className="h-3 w-3" />
            </Button>
            
            <Button
              variant="ghost"
              size="sm"
              className="h-8 w-8 p-0"
              onClick={handleZoomIn}
              disabled={zoom >= 300}
            >
              <ZoomIn className="h-3 w-3" />
            </Button>
            
            <div className="w-px h-4 bg-border mx-1"></div>
            
            <Button
              variant="ghost"
              size="sm"
              className="h-8 w-8 p-0"
              onClick={handleFullscreen}
            >
              <Maximize2 className="h-3 w-3" />
            </Button>
            
            <Button
              variant="ghost"
              size="sm"
              className="h-8 w-8 p-0"
              onClick={handleExport}
              disabled={!svgContent}
            >
              <Download className="h-3 w-3" />
            </Button>
            
            <Button
              variant="ghost"
              size="sm"
              className="h-8 w-8 p-0"
            >
              <Settings className="h-3 w-3" />
            </Button>
          </div>
        </div>

        {/* Área de Preview */}
        <div className="flex-1 min-h-[400px] bg-background p-4 overflow-auto">
          {isLoading && (
            <div className="flex items-center justify-center h-full">
              <div className="text-center">
                <div className="w-8 h-8 border-2 border-primary border-t-transparent rounded-full animate-spin mx-auto mb-2"></div>
                <p className="text-sm text-muted-foreground">Renderizando diagrama...</p>
              </div>
            </div>
          )}
          
          {error && (
            <div className="flex items-center justify-center h-full">
              <div className="text-center max-w-md">
                <div className="w-12 h-12 bg-red-100 dark:bg-red-900/20 rounded-full flex items-center justify-center mx-auto mb-3">
                  <span className="text-red-600 dark:text-red-400">⚠</span>
                </div>
                <h3 className="font-semibold text-foreground mb-2">Erro no Diagrama</h3>
                <p className="text-sm text-muted-foreground mb-3">{error}</p>
                <p className="text-xs text-muted-foreground">
                  Verifique a sintaxe do Mermaid no editor
                </p>
              </div>
            </div>
          )}
          
          {!isLoading && !error && !svgContent && (
            <div className="flex items-center justify-center h-full">
              <div className="text-center">
                <div className="w-12 h-12 bg-muted rounded-full flex items-center justify-center mx-auto mb-3">
                  <span className="text-muted-foreground">📊</span>
                </div>
                <h3 className="font-semibold text-foreground mb-2">Nenhum Diagrama</h3>
                <p className="text-sm text-muted-foreground">
                  Digite código Mermaid no editor para ver o preview
                </p>
              </div>
            </div>
          )}
          
          {svgContent && !isLoading && !error && (
            <div 
              className="flex items-center justify-center min-h-full transition-transform duration-200"
              style={{ transform: `scale(${zoom / 100})` }}
            >
              <div
                ref={mermaidRef}
                dangerouslySetInnerHTML={{ __html: svgContent }}
                className="max-w-full"
              />
            </div>
          )}
        </div>

        {/* Footer com informações */}
        <div className="px-4 py-2 bg-muted/50 border-t border-border">
          <div className="flex items-center justify-between text-xs">
            <div className="flex items-center gap-3">
              <span className="text-muted-foreground">
                {svgContent ? 'Diagram rendered' : 'No diagram'}
              </span>
              <span className="text-muted-foreground">SVG</span>
              <span className="text-muted-foreground">Mermaid</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-primary"></div>
              <span className="text-foreground">Preview</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}