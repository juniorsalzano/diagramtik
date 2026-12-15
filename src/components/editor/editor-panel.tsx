'use client';

import { useState, type ReactNode } from 'react';
import Editor from '@monaco-editor/react';
import { BookOpen, Code2, Settings } from 'lucide-react';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { EDITOR_THEMES, MERMAID_LANGUAGE_ID, setupMonaco } from '@/lib/monaco-mermaid';
import { cn } from '@/lib/utils';
import { useDiagramStore } from '@/stores/diagram';

type EditorTab = 'code' | 'config';

interface EditorPanelProps {
  error?: string | null;
  className?: string;
}

const DOCS_URL = 'https://mermaid.js.org/intro/';

function TabButton({ isActive, onClick, children }: { isActive: boolean; onClick: () => void; children: ReactNode }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        'flex cursor-pointer items-center gap-2 border-b-2 px-2 pt-1 pb-2 text-sm font-medium transition-colors',
        isActive ? 'border-foreground text-foreground' : 'border-transparent text-muted-foreground hover:text-foreground'
      )}
    >
      {children}
    </button>
  );
}

export default function EditorPanel({ error, className }: EditorPanelProps) {
  const { code, config, setCode, setConfig } = useDiagramStore();
  const [activeTab, setActiveTab] = useState<EditorTab>('code');
  const { isDark } = useColorScheme();
  const isCodeTab = activeTab === 'code';

  return (
    <section className={cn('flex min-h-0 flex-col overflow-hidden rounded-xl bg-panel', className)}>
      <nav className="flex items-center gap-2 px-3 pt-2">
        <TabButton isActive={isCodeTab} onClick={() => setActiveTab('code')}>
          <Code2 className="h-4 w-4" /> Code
        </TabButton>
        <div className="h-5 w-px bg-border" />
        <TabButton isActive={!isCodeTab} onClick={() => setActiveTab('config')}>
          <Settings className="h-4 w-4" /> Config
        </TabButton>
        <a
          href={DOCS_URL}
          target="_blank"
          rel="noreferrer"
          className="ml-auto flex items-center gap-2 px-2 pb-2 pt-1 text-sm font-medium text-muted-foreground hover:text-foreground"
        >
          <BookOpen className="h-4 w-4" /> Docs
        </a>
      </nav>

      <div className="min-h-0 flex-1 bg-card">
        <Editor
          height="100%"
          path={activeTab}
          language={isCodeTab ? MERMAID_LANGUAGE_ID : 'json'}
          value={isCodeTab ? code : config}
          onChange={(value) => (isCodeTab ? setCode : setConfig)(value ?? '')}
          beforeMount={setupMonaco}
          theme={isDark ? EDITOR_THEMES.dark : EDITOR_THEMES.light}
          options={{
            minimap: { enabled: false },
            lineNumbersMinChars: 3,
            glyphMargin: false,
            folding: true,
            lineDecorationsWidth: 8,
            fontSize: 14,
            fontFamily: 'ui-monospace, SFMono-Regular, Menlo, Consolas, monospace',
            wordWrap: 'off',
            scrollBeyondLastLine: false,
            automaticLayout: true,
            tabSize: 2,
            padding: { top: 8, bottom: 8 },
            renderLineHighlight: 'line',
            overviewRulerLanes: 0,
          }}
        />
      </div>

      {error && (
        <pre className="max-h-36 overflow-auto border-t border-border bg-red-500/10 px-4 py-2 font-mono text-xs whitespace-pre-wrap text-destructive">
          {error}
        </pre>
      )}
    </section>
  );
}
