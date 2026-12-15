'use client';

import { useState } from 'react';
import { Shapes, Upload } from 'lucide-react';
import CanvasStatus from '@/components/canvas/canvas-status';
import CanvasToolbar from '@/components/canvas/canvas-toolbar';
import DiagramPreview from '@/components/diagram-preview';
import ActionsPanel from '@/components/editor/actions-panel';
import EditorPanel from '@/components/editor/editor-panel';
import SampleDiagrams from '@/components/editor/sample-diagrams';
import HistoryDialog from '@/components/history/history-dialog';
import AppHeader from '@/components/layout/app-header';
import LiveSessionBadge, { isActiveLiveStatus } from '@/components/live/live-session-badge';
import LiveSessionEnded from '@/components/live/live-session-ended';
import ShareDialog from '@/components/share/share-dialog';
import { CollapsibleSection } from '@/components/ui/collapsible-section';
import { useHistoryAutosave } from '@/hooks/use-history-autosave';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { useLiveSession } from '@/hooks/use-live-session';
import { useMermaidRender } from '@/hooks/use-mermaid-render';
import { useResizableWidth } from '@/hooks/use-resizable-width';
import { useUrlStateSync } from '@/hooks/use-url-state-sync';
import { buildStateUrl } from '@/lib/diagram-state';
import { useDiagramStore } from '@/stores/diagram';

type OpenDialog = 'share' | 'history' | null;

export default function EditPage() {
  const code = useDiagramStore((state) => state.code);
  const config = useDiagramStore((state) => state.config);
  const rough = useDiagramStore((state) => state.rough);
  const grid = useDiagramStore((state) => state.grid);
  const { isDark } = useColorScheme();
  const { svg, error } = useMermaidRender({ code, configJson: config, rough, isDark });

  const [openDialog, setOpenDialog] = useState<OpenDialog>(null);
  const [isSamplesOpen, setIsSamplesOpen] = useState(true);
  const [isActionsOpen, setIsActionsOpen] = useState(false);
  const { width: sidebarWidth, handleProps } = useResizableWidth({ initial: 416, min: 320, maxRatio: 0.6 });

  useUrlStateSync();
  useHistoryAutosave();
  const live = useLiveSession();

  const handleFullScreen = () => {
    window.open(buildStateUrl('/view', useDiagramStore.getState().toSerializedState()), '_blank', 'noopener');
  };

  return (
    <div className="flex h-screen flex-col bg-background">
      <AppHeader
        onOpenHistory={() => setOpenDialog('history')}
        onOpenShare={() => setOpenDialog('share')}
        liveSlot={
          isActiveLiveStatus(live.status) && (
            <LiveSessionBadge
              status={live.status}
              isOutOfSync={live.isOutOfSync}
              syncError={live.syncError}
              onDisconnect={live.disconnect}
            />
          )
        }
      />
      {live.status === 'ended' && <LiveSessionEnded reason={live.endReason} onClose={live.disconnect} />}

      <main className="flex min-h-0 flex-1 px-6 pb-6">
        <aside style={{ width: sidebarWidth }} className="flex min-h-0 shrink-0 flex-col gap-6">
          <EditorPanel error={error} className="min-h-48 flex-1" />
          <CollapsibleSection
            title="Sample Diagrams"
            icon={<Shapes className="h-4 w-4" />}
            isOpen={isSamplesOpen}
            onToggle={() => setIsSamplesOpen((isOpen) => !isOpen)}
            className="max-h-[35%] shrink-0"
          >
            <SampleDiagrams />
          </CollapsibleSection>
          <CollapsibleSection
            title="Actions"
            icon={<Upload className="h-4 w-4" />}
            isOpen={isActionsOpen}
            onToggle={() => setIsActionsOpen((isOpen) => !isOpen)}
            className="max-h-[45%] shrink-0"
          >
            <ActionsPanel svgContent={svg} />
          </CollapsibleSection>
        </aside>

        <div
          role="separator"
          aria-orientation="vertical"
          aria-label="Redimensionar editor"
          {...handleProps}
          className="group flex w-6 shrink-0 cursor-col-resize touch-none items-center justify-center"
        >
          <div className="h-10 w-1 rounded-full bg-border transition-colors group-hover:bg-muted-foreground" />
        </div>

        <div className="min-w-0 flex-1 overflow-hidden rounded-xl">
          <DiagramPreview svgContent={svg} showGrid={grid} refitKey={live.agentUpdateCount} onFullScreen={handleFullScreen}>
            <CanvasToolbar />
            <CanvasStatus />
          </DiagramPreview>
        </div>
      </main>

      {openDialog === 'share' && <ShareDialog onClose={() => setOpenDialog(null)} />}
      {openDialog === 'history' && <HistoryDialog onClose={() => setOpenDialog(null)} />}
    </div>
  );
}
