'use client';

import type { ReactNode } from 'react';
import { ChevronsDownUp, ChevronsUpDown } from 'lucide-react';
import { cn } from '@/lib/utils';

interface CollapsibleSectionProps {
  title: string;
  icon: ReactNode;
  isOpen: boolean;
  onToggle: () => void;
  children: ReactNode;
  className?: string;
}

export function CollapsibleSection({ title, icon, isOpen, onToggle, children, className }: CollapsibleSectionProps) {
  return (
    <section className={cn('flex min-h-0 flex-col overflow-hidden rounded-xl bg-panel', className)}>
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={isOpen}
        className="flex w-full cursor-pointer items-center gap-3 px-4 py-3 text-left text-[15px] font-medium"
      >
        <span className="text-muted-foreground">{icon}</span>
        <span className="flex-1">{title}</span>
        {isOpen ? (
          <ChevronsDownUp className="h-4 w-4 text-muted-foreground" />
        ) : (
          <ChevronsUpDown className="h-4 w-4 text-muted-foreground" />
        )}
      </button>
      {isOpen && <div className="min-h-0 overflow-auto px-2.5 pb-2.5">{children}</div>}
    </section>
  );
}
