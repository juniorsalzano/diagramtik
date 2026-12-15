'use client';

import { Unplug } from 'lucide-react';
import { Button } from '@/components/ui/button';
import type { LiveEndReason } from '@/hooks/use-live-session';

interface LiveSessionEndedProps {
  reason: LiveEndReason | null;
  onClose: () => void;
}

const ENDED_MESSAGES = {
  not_found: 'Esta sessão ao vivo não existe ou já expirou.',
  unreachable: 'Não foi possível reconectar à sessão ao vivo. Recarregue a página para tentar de novo.',
  default: 'Esta sessão ao vivo expirou ou não existe. Peça ao agente para abrir uma nova.',
} as const;

export default function LiveSessionEnded({ reason, onClose }: LiveSessionEndedProps) {
  const message =
    reason === 'not_found' || reason === 'unreachable' ? ENDED_MESSAGES[reason] : ENDED_MESSAGES.default;

  return (
    <div className="px-6 pb-4">
      <div
        role="alert"
        className="flex items-center gap-3 rounded-xl border border-border bg-panel py-2 pr-2 pl-4 text-sm text-muted-foreground"
      >
        <Unplug aria-hidden="true" className="h-4 w-4 shrink-0" />
        <p className="flex-1">{message}</p>
        <Button variant="ghost" size="sm" onClick={onClose}>
          Fechar
        </Button>
      </div>
    </div>
  );
}
