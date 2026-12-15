'use client';

import { SAMPLE_DIAGRAMS } from '@/lib/sample-diagrams';
import { useDiagramStore } from '@/stores/diagram';

export default function SampleDiagrams() {
  const setCode = useDiagramStore((state) => state.setCode);

  return (
    <div className="flex flex-wrap gap-2">
      {SAMPLE_DIAGRAMS.map((sample) => (
        <button
          key={sample.name}
          type="button"
          onClick={() => setCode(sample.code)}
          className="flex-auto cursor-pointer rounded-md bg-panel-strong/70 px-3 py-1.5 text-xs font-medium transition-colors hover:bg-panel-strong"
        >
          {sample.name}
        </button>
      ))}
    </div>
  );
}
