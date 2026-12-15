import type { MermaidConfig } from 'mermaid';

export const DEFAULT_MERMAID_CONFIG = JSON.stringify({ theme: 'dark' }, null, 2);

const SUPPORTED_THEMES = ['default', 'dark', 'forest', 'neutral', 'base'] as const;
type SupportedTheme = (typeof SUPPORTED_THEMES)[number];

function isSupportedTheme(theme: unknown): theme is SupportedTheme {
  return SUPPORTED_THEMES.includes(theme as SupportedTheme);
}

/**
 * Newer mermaid.live links may reference themes that the installed mermaid
 * version does not ship (e.g. "redux-dark-color"). Map them to the closest one.
 */
function normalizeTheme(theme: unknown): SupportedTheme | undefined {
  if (theme === undefined || isSupportedTheme(theme)) return theme;
  return String(theme).includes('dark') ? 'dark' : 'default';
}

/** Parses the user-provided JSON config. Throws with a readable message when invalid. */
export function parseMermaidConfig(json: string): MermaidConfig {
  let parsed: unknown;
  try {
    parsed = json.trim() ? JSON.parse(json) : {};
  } catch (error) {
    throw new Error(`Config inválida: ${error instanceof Error ? error.message : 'JSON malformado'}`);
  }

  if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
    throw new Error('Config inválida: o JSON precisa ser um objeto');
  }

  const config = parsed as MermaidConfig;
  return { ...config, theme: normalizeTheme(config.theme) };
}
