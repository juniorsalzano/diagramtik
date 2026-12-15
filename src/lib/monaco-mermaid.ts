import type { Monaco } from '@monaco-editor/react';

export const MERMAID_LANGUAGE_ID = 'mermaid';

const DIAGRAM_KEYWORDS = [
  'flowchart', 'graph', 'sequenceDiagram', 'classDiagram', 'stateDiagram', 'stateDiagram-v2', 'erDiagram',
  'journey', 'gantt', 'pie', 'quadrantChart', 'requirementDiagram', 'gitGraph', 'C4Context', 'C4Container',
  'C4Component', 'C4Dynamic', 'C4Deployment', 'mindmap', 'timeline', 'sankey-beta', 'xychart-beta',
  'block-beta', 'packet-beta', 'kanban', 'architecture-beta', 'radar-beta', 'treemap-beta',
];

const KEYWORDS = [
  'subgraph', 'end', 'direction', 'TD', 'TB', 'BT', 'RL', 'LR', 'participant', 'actor', 'loop', 'alt', 'else',
  'opt', 'par', 'and', 'rect', 'critical', 'break', 'note', 'over', 'left of', 'right of', 'activate',
  'deactivate', 'autonumber', 'class', 'classDef', 'style', 'linkStyle', 'click', 'title', 'section',
  'dateFormat', 'axisFormat', 'commit', 'branch', 'checkout', 'merge', 'cherry-pick', 'state', 'as',
  'x-axis', 'y-axis', 'columns', 'space', 'group', 'service', 'in', 'requirement', 'element', 'accTitle',
  'accDescr',
];

let isRegistered = false;

/** Registers a lightweight Monarch grammar so Mermaid code gets syntax highlighting. */
export function registerMermaidLanguage(monaco: Monaco) {
  if (isRegistered) return;
  isRegistered = true;

  monaco.languages.register({ id: MERMAID_LANGUAGE_ID });
  monaco.languages.setMonarchTokensProvider(MERMAID_LANGUAGE_ID, {
    diagramKeywords: DIAGRAM_KEYWORDS,
    keywords: KEYWORDS,
    tokenizer: {
      root: [
        [/%%.*$/, 'comment'],
        [/"[^"]*"/, 'string'],
        [/\|[^|]*\|/, 'string'],
        [/[[({]+[^\])}]*[\])}]+/, 'string'],
        [/(?:<|o|x)?[-=.]{2,}(?:>|o|x)?|-->>|->>|--x|-\)/, 'operator'],
        [/\b\d+(?:\.\d+)?\b/, 'number'],
        [/[A-Za-z][\w-]*/, { cases: { '@diagramKeywords': 'type', '@keywords': 'keyword', '@default': 'identifier' } }],
      ],
    },
  });
}
