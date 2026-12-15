'use client';

import { useState } from 'react';
import { Check, Download, Image as ImageIcon, Link } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { buildStateUrl } from '@/lib/diagram-state';
import { downloadPng, downloadSvg } from '@/lib/export-diagram';
import { useDiagramStore } from '@/stores/diagram';

interface DiagramActionsProps {
  svgContent: string;
}

const FEEDBACK_DURATION_MS = 2000;

export default function DiagramActions({ svgContent }: DiagramActionsProps) {
  const toSerializedState = useDiagramStore((state) => state.toSerializedState);
  const [copied, setCopied] = useState(false);
  const hasDiagram = Boolean(svgContent);

  const handleCopyLink = async () => {
    await navigator.clipboard.writeText(buildStateUrl('/edit', toSerializedState()));
    setCopied(true);
    setTimeout(() => setCopied(false), FEEDBACK_DURATION_MS);
  };

  const handleExportPng = () => {
    downloadPng(svgContent).catch((error: unknown) => console.error('Erro ao exportar PNG:', error));
  };

  return (
    <div className="flex items-center gap-1">
      <Button variant="ghost" size="sm" onClick={handleCopyLink} title="Copiar link compartilhável">
        {copied ? <Check className="mr-1 h-4 w-4" /> : <Link className="mr-1 h-4 w-4" />}
        {copied ? 'Copiado!' : 'Copiar link'}
      </Button>
      <Button variant="ghost" size="sm" onClick={() => downloadSvg(svgContent)} disabled={!hasDiagram} title="Baixar SVG">
        <Download className="mr-1 h-4 w-4" />
        SVG
      </Button>
      <Button variant="ghost" size="sm" onClick={handleExportPng} disabled={!hasDiagram} title="Baixar PNG">
        <ImageIcon className="mr-1 h-4 w-4" />
        PNG
      </Button>
    </div>
  );
}
