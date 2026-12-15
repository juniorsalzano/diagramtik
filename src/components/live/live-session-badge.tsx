'use client';

import { Button } from '@/components/ui/button';
import type { LiveStatus } from '@/hooks/use-live-session';
import { cn } from '@/lib/utils';

type ActiveLiveStatus = Extract<LiveStatus, 'connecting' | 'connected' | 'reconnecting'>;

interface LiveSessionBadgeProps {
  status: ActiveLiveStatus;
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

export default function LiveSessionBadge({ status, onDisconnect }: LiveSessionBadgeProps) {
  const isConnected = status === 'connected';

  return (
    <div className="flex items-center gap-1 rounded-lg border border-border bg-panel py-0.5 pr-0.5 pl-3">
      <span role="status" className="flex items-center gap-2 text-xs font-medium text-muted-foreground">
        <span
          aria-hidden="true"
          className={cn('h-2 w-2 rounded-full', isConnected ? 'bg-primary' : 'animate-pulse bg-muted-foreground')}
        />
        {STATUS_LABELS[status]}
      </span>
      <Button variant="ghost" size="sm" onClick={onDisconnect}>
        Desconectar
      </Button>
    </div>
  );
}
