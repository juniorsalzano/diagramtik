'use client';

import { useRef, useState, type ChangeEvent } from 'react';
import { Check, Copy, Download, ExternalLink, FileUp } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useTimedFlag } from '@/hooks/use-timed-flag';
import { buildMarkdownSnippet } from '@/lib/diagram-state';
import {
  copyPngToClipboard,
  downloadBlob,
  downloadMmd,
  openBlobInNewTab,
  svgToBlob,
  svgToPngBlob,
  type PngSize,
  type PngSizeMode,
} from '@/lib/export-diagram';
import { getExportBackground } from '@/lib/mermaid-config';
import { cn } from '@/lib/utils';
import { useDiagramStore } from '@/stores/diagram';

interface ActionsPanelProps {
  svgContent: string;
}

const PNG_SIZE_MODES: { mode: PngSizeMode; label: string }[] = [
  { mode: 'auto', label: 'Auto' },
  { mode: 'width', label: 'Width' },
  { mode: 'height', label: 'Height' },
];

function reportError(error: unknown) {
  console.error('Erro na ação do diagrama:', error);
}

export default function ActionsPanel({ svgContent }: ActionsPanelProps) {
  const [pngSize, setPngSize] = useState<PngSize>({ mode: 'auto', value: 1080 });
  const [imageCopied, flagImageCopied] = useTimedFlag();
  const [markdownCopied, flagMarkdownCopied] = useTimedFlag();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const hasDiagram = Boolean(svgContent);

  const createPng = () => {
    const isDark = document.documentElement.classList.contains('dark');
    return svgToPngBlob(svgContent, pngSize, getExportBackground(isDark));
  };

  const markdown = hasDiagram ? buildMarkdownSnippet(useDiagramStore.getState().toSerializedState()) : '';

  const handleCopyImage = () => {
    copyPngToClipboard(createPng()).then(flagImageCopied, reportError);
  };

  const handleCopyMarkdown = () => {
    navigator.clipboard.writeText(markdown).then(flagMarkdownCopied, reportError);
  };

  const handleOpenMmd = async (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;
    useDiagramStore.getState().setCode(await file.text());
    event.target.value = '';
  };

  return (
    <div className="flex flex-col gap-2.5 px-1.5 pb-1">
      <div className="flex items-center gap-2">
        <span className="mr-1 text-sm">PNG size</span>
        {PNG_SIZE_MODES.map(({ mode, label }) => (
          <Button
            key={mode}
            size="sm"
            variant={pngSize.mode === mode ? 'secondary' : 'outline'}
            onClick={() => setPngSize((previous) => ({ ...previous, mode }))}
          >
            {label}
          </Button>
        ))}
        <input
          type="number"
          min={1}
          aria-label="Tamanho do PNG em pixels"
          value={pngSize.value}
          disabled={pngSize.mode === 'auto'}
          onChange={(event) => setPngSize((previous) => ({ ...previous, value: Number(event.target.value) }))}
          className="h-8 w-full min-w-0 flex-1 rounded-md border border-border bg-card px-2 text-xs disabled:opacity-50"
        />
      </div>

      <div className="grid grid-cols-[1fr_auto_1fr_auto] gap-1.5">
        <Button variant="secondary" disabled={!hasDiagram} onClick={() => createPng().then((blob) => downloadBlob(blob, 'png'), reportError)}>
          <Download className="h-4 w-4" /> PNG
        </Button>
        <Button variant="secondary" size="icon" title="Abrir PNG em nova aba" disabled={!hasDiagram} onClick={() => createPng().then(openBlobInNewTab, reportError)}>
          <ExternalLink className="h-4 w-4" />
        </Button>
        <Button variant="secondary" disabled={!hasDiagram} onClick={() => downloadBlob(svgToBlob(svgContent), 'svg')}>
          <Download className="h-4 w-4" /> SVG
        </Button>
        <Button variant="secondary" size="icon" title="Abrir SVG em nova aba" disabled={!hasDiagram} onClick={() => openBlobInNewTab(svgToBlob(svgContent))}>
          <ExternalLink className="h-4 w-4" />
        </Button>
      </div>

      <div className="grid grid-cols-2 gap-1.5">
        <Button variant="secondary" onClick={() => downloadMmd(useDiagramStore.getState().code)}>
          <Download className="h-4 w-4" /> MMD
        </Button>
        <Button variant="secondary" onClick={() => fileInputRef.current?.click()}>
          <FileUp className="h-4 w-4" /> Open MMD file
        </Button>
        <input ref={fileInputRef} type="file" accept=".mmd,.mermaid,.txt" hidden onChange={handleOpenMmd} />
      </div>

      <div className="border-t border-border" />

      <Button variant="secondary" disabled={!hasDiagram} onClick={handleCopyImage}>
        {imageCopied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
        {imageCopied ? 'Copied!' : 'Copy Image'}
      </Button>

      <div className="flex gap-1.5">
        <input
          readOnly
          aria-label="Markdown do diagrama"
          value={markdown}
          onFocus={(event) => event.target.select()}
          className="h-9 min-w-0 flex-1 rounded-md border border-border bg-card px-2 font-mono text-xs"
        />
        <Button variant="secondary" disabled={!hasDiagram} onClick={handleCopyMarkdown} className={cn(markdownCopied && 'text-primary')}>
          {markdownCopied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
          {markdownCopied ? 'Copied!' : 'Copy Markdown'}
        </Button>
      </div>
    </div>
  );
}
