'use client';

import type { ReactNode } from 'react';
import Link from 'next/link';
import { Bot, History } from 'lucide-react';
import { Logo } from '@/components/brand/logo';
import { Button } from '@/components/ui/button';

interface AppHeaderProps {
  onOpenHistory: () => void;
  onOpenShare: () => void;
  /** Live session controls, shown before the GitHub link. */
  liveSlot?: ReactNode;
}

const REPOSITORY_URL = 'https://github.com/juniorsalzano/diagramtik';

function GitHubIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M12 .5C5.65.5.5 5.65.5 12a11.5 11.5 0 0 0 7.86 10.92c.58.1.79-.25.79-.56v-2c-3.2.7-3.87-1.37-3.87-1.37-.53-1.34-1.29-1.7-1.29-1.7-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.2 1.77 1.2 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.68 0-1.26.45-2.28 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.77 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.83 1.19 3.09 0 4.41-2.69 5.38-5.25 5.67.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z" />
    </svg>
  );
}

export default function AppHeader({ onOpenHistory, onOpenShare, liveSlot }: AppHeaderProps) {
  return (
    <header className="flex h-16 shrink-0 items-center justify-between px-6">
      <h1>
        <Logo label="DiagramTik Live Editor" />
      </h1>

      <div className="flex items-center gap-2">
        {liveSlot}
        <Link
          href="/mcp"
          aria-label="Conectar agente"
          title="Conectar agente"
          className="flex h-9 w-9 items-center justify-center rounded-md hover:bg-panel"
        >
          <Bot className="h-5 w-5" />
        </Link>
        <a
          href={REPOSITORY_URL}
          target="_blank"
          rel="noreferrer"
          aria-label="Repositório no GitHub"
          className="flex h-9 w-9 items-center justify-center rounded-md hover:bg-panel"
        >
          <GitHubIcon className="h-5 w-5" />
        </a>
        <div className="mx-1 h-6 w-px bg-border" />
        <Button variant="ghost" size="icon" aria-label="Histórico" title="Histórico" onClick={onOpenHistory}>
          <History className="h-5 w-5" />
        </Button>
        <Button variant="secondary" size="sm" onClick={onOpenShare}>
          Share
        </Button>
      </div>
    </header>
  );
}
