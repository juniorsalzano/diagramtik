'use client';

import { useState } from 'react';
import { History, RotateCcw, Save, Trash2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Dialog } from '@/components/ui/dialog';
import { useDiagramStore } from '@/stores/diagram';
import { useHistoryStore, type HistoryEntry, type HistoryEntryType } from '@/stores/history';

interface HistoryDialogProps {
  onClose: () => void;
}

const TABS: { type: HistoryEntryType; label: string }[] = [
  { type: 'manual', label: 'Saved' },
  { type: 'auto', label: 'Timeline' },
];

const timeFormatter = new Intl.DateTimeFormat('pt-BR', { dateStyle: 'short', timeStyle: 'short' });

function describeEntry(entry: HistoryEntry) {
  const firstLine = entry.code.trim().split('\n')[0] ?? '';
  return firstLine.length > 60 ? `${firstLine.slice(0, 60)}…` : firstLine;
}

export default function HistoryDialog({ onClose }: HistoryDialogProps) {
  const [activeType, setActiveType] = useState<HistoryEntryType>('manual');
  const { entries, addEntry, removeEntry, clear } = useHistoryStore();
  const visibleEntries = entries.filter((entry) => entry.type === activeType);

  const handleSave = () => {
    const { code, config } = useDiagramStore.getState();
    addEntry('manual', { code, config });
    setActiveType('manual');
  };

  const handleRestore = (entry: HistoryEntry) => {
    useDiagramStore.setState({ code: entry.code, config: entry.config });
    onClose();
  };

  return (
    <Dialog
      isOpen
      onClose={onClose}
      title={<span className="flex items-center gap-2"><History className="h-5 w-5" /> History</span>}
      description="Versões salvas ficam apenas neste navegador."
    >
      <div className="flex items-center gap-2">
        {TABS.map(({ type, label }) => (
          <Button key={type} size="sm" variant={activeType === type ? 'secondary' : 'ghost'} onClick={() => setActiveType(type)}>
            {label}
          </Button>
        ))}
        <div className="ml-auto flex gap-2">
          {visibleEntries.length > 0 && (
            <Button size="sm" variant="ghost" onClick={() => clear(activeType)}>
              <Trash2 className="h-4 w-4" /> Limpar
            </Button>
          )}
          <Button size="sm" onClick={handleSave}>
            <Save className="h-4 w-4" /> Salvar atual
          </Button>
        </div>
      </div>

      <ul className="flex max-h-[50vh] flex-col gap-2 overflow-auto">
        {visibleEntries.length === 0 && (
          <li className="py-8 text-center text-sm text-muted-foreground">
            {activeType === 'manual'
              ? 'Nenhuma versão salva. Use "Salvar atual" para guardar o diagrama.'
              : 'As versões são salvas automaticamente a cada minuto enquanto você edita.'}
          </li>
        )}
        {visibleEntries.map((entry) => (
          <li key={entry.id} className="flex items-center gap-3 rounded-lg bg-panel px-3 py-2">
            <div className="min-w-0 flex-1">
              <p className="truncate font-mono text-sm">{describeEntry(entry)}</p>
              <p className="text-xs text-muted-foreground">{timeFormatter.format(entry.createdAt)}</p>
            </div>
            <Button size="sm" variant="secondary" onClick={() => handleRestore(entry)}>
              <RotateCcw className="h-4 w-4" /> Restaurar
            </Button>
            <Button size="icon" variant="ghost" aria-label="Excluir versão" onClick={() => removeEntry(entry.id)}>
              <Trash2 className="h-4 w-4" />
            </Button>
          </li>
        ))}
      </ul>
    </Dialog>
  );
}
