'use client';

import { Github, Share, Save, Menu, Palette } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function Header() {
  return (
    <header className="border-b border-border bg-card/95 backdrop-blur supports-[backdrop-filter]:bg-card/60">
      <div className="flex h-[65px] items-center justify-between px-4">
        {/* Logo e indicador */}
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded bg-primary">
              <Palette className="h-4 w-4 text-primary-foreground" />
            </div>
            <h1 className="text-lg font-semibold text-foreground">
              DiagramTik
            </h1>
          </div>
        </div>

        {/* Botões do lado direito */}
        <div className="flex items-center gap-2">
          {/* GitHub */}
          <Button
            variant="ghost"
            size="sm"
            className="hidden md:flex items-center gap-2"
            onClick={() => window.open('https://github.com/juniorsalzano/diagramtik', '_blank')}
          >
            <Github className="h-4 w-4" />
            <span className="hidden lg:inline">GitHub</span>
          </Button>

          {/* Share */}
          <Button
            variant="ghost"
            size="sm"
            className="flex items-center gap-2"
          >
            <Share className="h-4 w-4" />
            <span className="hidden sm:inline">Share</span>
          </Button>

          {/* Save */}
          <Button
            variant="default"
            size="sm"
            className="flex items-center gap-2"
          >
            <Save className="h-4 w-4" />
            <span className="hidden sm:inline">Save diagram</span>
          </Button>

          {/* Menu mobile */}
          <Button
            variant="ghost"
            size="sm"
            className="md:hidden"
          >
            <Menu className="h-4 w-4" />
          </Button>
        </div>
      </div>
    </header>
  );
}