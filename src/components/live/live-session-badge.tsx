'use client';

import { Button } from '@/components/ui/button';
import type { LiveStatus } from '@/hooks/use-live-session';
import { cn } from '@/lib/utils';

type ActiveLiveStatus = Extract<LiveStatus, 'connecting' | 'connected' | 'reconnecting'>;

interface LiveSessionBadgeProps {
  status: ActiveLiveStatus;
  isOutOfSync: boolean;
  syncError: string | null;
  onDisconnect: () => void;
}

const STATUS_LABELS: Record<ActiveLiveStatus, string> = {
  connected: 'Agente conectado',
  connecting: 'Conectando…',
  reconnecting: 'Reconectando…',
};

export function isActiveLiveStatus(status: LiveStatus): status is ActiveLiveStatus {
  return status in STATUS_LABELS;
}

export default function LiveSessionBadge({ status, isOutOfSync, syncError, onDisconnect }: LiveSessionBadgeProps) {
  const isConnected = status === 'connected';
  const showOutOfSync = isConnected && isOutOfSync;

  return (
    <div className="flex items-center gap-1 rounded-lg border border-border bg-panel py-0.5 pr-0.5 pl-3">
      <span
        role="status"
        title={showOutOfSync ? (syncError ?? undefined) : undefined}
        className="flex items-center gap-2 text-xs font-medium text-muted-foreground"
      >
        <span
          aria-hidden="true"
          className={cn(
            'h-2 w-2 rounded-full',
            showOutOfSync ? 'bg-amber-500' : isConnected ? 'bg-primary' : 'animate-pulse bg-muted-foreground'
          )}
        />
        {showOutOfSync ? 'Edição não sincronizada' : STATUS_LABELS[status]}
      </span>
      <Button variant="ghost" size="sm" onClick={onDisconnect}>
        Desconectar
      </Button>
    </div>
  );
}
