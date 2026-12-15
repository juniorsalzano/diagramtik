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

export const EDITOR_THEMES = { light: 'diagramtik-light', dark: 'diagramtik-dark' } as const;

let areThemesDefined = false;

/** Editor themes matching the app palette (see globals.css), so Monaco blends into the panels. */
export function defineEditorThemes(monaco: Monaco) {
  if (areThemesDefined) return;
  areThemesDefined = true;

  monaco.editor.defineTheme(EDITOR_THEMES.dark, {
    base: 'vs-dark',
    inherit: true,
    rules: [
      { token: 'type', foreground: '5EF0BF', fontStyle: 'bold' },
      { token: 'keyword', foreground: '7AA2F7' },
      { token: 'string', foreground: 'F2C879' },
      { token: 'operator', foreground: 'C4B5FD' },
      { token: 'number', foreground: 'FF9E80' },
      { token: 'comment', foreground: '64748B', fontStyle: 'italic' },
      { token: 'identifier', foreground: 'E6EBF5' },
    ],
    colors: {
      'editor.background': '#0E182B',
      'editor.foreground': '#E6EBF5',
      'editor.lineHighlightBackground': '#131E33',
      'editor.lineHighlightBorder': '#00000000',
      'editorLineNumber.foreground': '#3B4C70',
      'editorLineNumber.activeForeground': '#94A3C0',
      'editorCursor.foreground': '#5EF0BF',
      'editor.selectionBackground': '#2B4170',
      'editor.inactiveSelectionBackground': '#22314F',
      'editorIndentGuide.background1': '#1F2D4A',
      'editorWidget.background': '#131E33',
      'editorWidget.border': '#22314F',
      'scrollbarSlider.background': '#22314F80',
      'scrollbarSlider.hoverBackground': '#2B3D66',
    },
  });

  monaco.editor.defineTheme(EDITOR_THEMES.light, {
    base: 'vs',
    inherit: true,
    rules: [
      { token: 'type', foreground: '0B7A5C', fontStyle: 'bold' },
      { token: 'keyword', foreground: '1D4ED8' },
      { token: 'string', foreground: 'A15C07' },
      { token: 'operator', foreground: '7C3AED' },
      { token: 'number', foreground: 'C2410C' },
      { token: 'comment', foreground: '94A3B8', fontStyle: 'italic' },
      { token: 'identifier', foreground: '1F2937' },
    ],
    colors: {
      'editor.background': '#FFFFFF',
      'editor.lineHighlightBackground': '#F3F4F6',
      'editor.lineHighlightBorder': '#00000000',
      'editorLineNumber.foreground': '#B6BDC8',
      'editorLineNumber.activeForeground': '#4B5563',
      'editorCursor.foreground': '#0B7A5C',
    },
  });
}

/** Single `beforeMount` hook for the editor: language + themes. */
export function setupMonaco(monaco: Monaco) {
  registerMermaidLanguage(monaco);
  defineEditorThemes(monaco);
}
