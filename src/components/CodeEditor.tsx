'use client';

import { useState, useEffect } from 'react';
import Editor from '@monaco-editor/react';
import { useDiagramStore } from '@/stores/diagram';

type EditorTab = 'code' | 'config';

interface CodeEditorProps {
  className?: string;
  error?: string | null;
}

export default function CodeEditor({ className, error }: CodeEditorProps) {
  const { code, config, setCode, setConfig } = useDiagramStore();
  const [activeTab, setActiveTab] = useState<EditorTab>('code');
  const isCodeTab = activeTab === 'code';
  const value = isCodeTab ? code : config;

  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    // Detectar tema inicial
    const checkTheme = () => {
      setIsDark(document.documentElement.classList.contains('dark'));
    };
    
    checkTheme();
    
    // Observar mudanças no tema
    const observer = new MutationObserver(checkTheme);
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['class']
    });
    
    return () => observer.disconnect();
  }, []);

  return (
    <div className={`px-8 py-4 ${className || ''}`}>
      {/* Container da janela com bordas arredondadas */}
      <div className="flex flex-col h-full rounded-lg border-2 border-border shadow-2xl bg-card overflow-hidden">
        {/* Header do Editor */}
        <div className="flex items-center justify-between px-4 py-3 bg-muted/50 border-b border-border">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-red-500 shadow-sm"></div>
            <div className="w-3 h-3 rounded-full bg-yellow-500 shadow-sm"></div>
            <div className="w-3 h-3 rounded-full bg-green-500 shadow-sm"></div>
            <div className="ml-4 flex items-center gap-2">
              {(['code', 'config'] as const).map((tab) => (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setActiveTab(tab)}
                  className={`rounded px-2 py-0.5 text-sm capitalize transition-colors ${
                    activeTab === tab ? 'bg-background font-medium text-foreground' : 'text-muted-foreground hover:text-foreground'
                  }`}
                >
                  {tab}
                </button>
              ))}
              <div className="w-px h-4 bg-border"></div>
              <span className="text-sm text-muted-foreground">Auto-Update</span>
              <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></div>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-xs text-muted-foreground bg-muted px-2 py-1 rounded">
              {isCodeTab ? 'Mermaid' : 'JSON'}
            </span>
            <button className="text-muted-foreground hover:text-foreground transition-colors">
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                <path d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" />
              </svg>
            </button>
          </div>
        </div>

        {/* Monaco Editor */}
        <div className="flex-1 bg-background min-h-0">
          <Editor
            height="100%"
            path={activeTab}
            language={isCodeTab ? 'yaml' : 'json'}
            value={value}
            onChange={(newValue) => (isCodeTab ? setCode : setConfig)(newValue ?? '')}
            theme={isDark ? "vs-dark" : "vs"}
            options={{
              minimap: { enabled: false },
              lineNumbers: 'on',
              lineNumbersMinChars: 3,
              glyphMargin: false,
              folding: true,
              lineDecorationsWidth: 12,
              lineHeight: 20,
              fontSize: 13,
              fontFamily: '"SF Mono", "Monaco", "Inconsolata", "Roboto Mono", monospace',
              wordWrap: 'on',
              scrollBeyondLastLine: false,
              automaticLayout: true,
              tabSize: 2,
              insertSpaces: true,
              renderWhitespace: 'selection',
              quickSuggestions: true,
              padding: { top: 12, bottom: 12 },
              renderLineHighlight: 'line',
              cursorBlinking: 'smooth',
              cursorSmoothCaretAnimation: 'on',
            }}
          />
        </div>

        {error && (
          <pre className="max-h-32 overflow-auto border-t border-border bg-red-500/10 px-4 py-2 text-xs whitespace-pre-wrap text-red-600">
            {error}
          </pre>
        )}

        {/* Footer com informações */}
        <div className="px-4 py-2 bg-muted/50 border-t border-border">
          <div className="flex items-center justify-between text-xs">
            <div className="flex items-center gap-3">
              <span className="text-muted-foreground">Ln {value.split('\n').length}</span>
              <span className="text-muted-foreground">UTF-8</span>
              <span className="text-muted-foreground">{isCodeTab ? 'Mermaid' : 'JSON'}</span>
            </div>
            <div className="flex items-center gap-2">
              <div className={`w-2 h-2 rounded-full ${error ? 'bg-red-500' : 'bg-primary'}`}></div>
              <span className="text-foreground">{error ? 'Syntax error' : 'Ready'}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}