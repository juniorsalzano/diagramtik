'use client';

import { useRef } from 'react';

interface DiagramPreviewProps {
  svgContent: string;
}

export default function DiagramPreview({ svgContent }: DiagramPreviewProps) {
  const diagramRef = useRef<HTMLDivElement>(null);

  return (
    <div className="flex-1 bg-gray-900 flex items-center justify-center">
      <div 
        ref={diagramRef}
        className="w-full h-full flex items-center justify-center"
        dangerouslySetInnerHTML={{ __html: svgContent }}
      />
    </div>
  );
}