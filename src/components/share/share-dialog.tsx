'use client';

import { useState } from 'react';
import { Check, Code, Copy, Share2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Dialog } from '@/components/ui/dialog';
import { useTimedFlag } from '@/hooks/use-timed-flag';
import { buildStateUrl } from '@/lib/diagram-state';
import { useDiagramStore } from '@/stores/diagram';

interface ShareDialogProps {
  onClose: () => void;
}

function CopyField({ label, value, multiline = false }: { label: string; value: string; multiline?: boolean }) {
  const [copied, flagCopied] = useTimedFlag();
  const handleCopy = () => navigator.clipboard.writeText(value).then(flagCopied);
  const fieldClass = 'min-w-0 flex-1 rounded-md border border-border bg-card px-3 py-2 font-mono text-xs';

  return (
    <div className="flex items-start gap-2">
      {multiline ? (
        <textarea readOnly aria-label={label} value={value} rows={4} className={`${fieldClass} resize-none`} />
      ) : (
        <input readOnly aria-label={label} value={value} onFocus={(event) => event.target.select()} className={fieldClass} />
      )}
      <Button variant="secondary" onClick={handleCopy}>
        {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
        {copied ? 'Copied!' : 'Copy'}
      </Button>
    </div>
  );
}

/** Mounted only while open: the links are built from the state at the moment it opens. */
export default function ShareDialog({ onClose }: ShareDialogProps) {
  const [embedSize, setEmbedSize] = useState({ width: '100%', height: '480' });
  const state = useDiagramStore.getState().toSerializedState();
  const editUrl = buildStateUrl('/edit', state);
  const viewUrl = buildStateUrl('/view', state);
  const iframeCode = `<iframe src="${viewUrl}" width="${embedSize.width}" height="${embedSize.height}" style="border:0" loading="lazy"></iframe>`;

  return (
    <Dialog
      isOpen
      onClose={onClose}
      title={<span className="flex items-center gap-2"><Share2 className="h-5 w-5" /> Shareable links</span>}
      description="Compartilhe seus diagramas com outras pessoas."
    >
      <div className="flex flex-col gap-2">
        <h3 className="text-sm font-medium">Editor</h3>
        <CopyField label="Link do editor" value={editUrl} />
        <h3 className="mt-2 text-sm font-medium">Somente visualização</h3>
        <CopyField label="Link de visualização" value={viewUrl} />
        <p className="text-xs text-muted-foreground">
          O conteúdo do diagrama fica no próprio link e nunca sai do seu navegador.
        </p>
      </div>

      <div className="flex flex-col gap-3 border-t border-border pt-4">
        <h3 className="flex items-center gap-2 font-medium">
          <Code className="h-4 w-4" /> Embed
        </h3>
        <p className="-mt-2 text-sm text-muted-foreground">Incorpore o diagrama no seu site ou blog.</p>
        <div className="grid grid-cols-2 gap-3">
          {(['width', 'height'] as const).map((dimension) => (
            <label key={dimension} className="flex flex-col gap-1 text-sm capitalize">
              {dimension}
              <input
                value={embedSize[dimension]}
                onChange={(event) => setEmbedSize((previous) => ({ ...previous, [dimension]: event.target.value }))}
                className="rounded-md border border-border bg-card px-3 py-2 text-sm"
              />
            </label>
          ))}
        </div>
        <CopyField label="Código do iframe" value={iframeCode} multiline />
      </div>
    </Dialog>
  );
}
