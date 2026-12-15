import type { MermaidConfig } from 'mermaid'

export const DEFAULT_MERMAID_CONFIG = JSON.stringify(
  { theme: 'redux-color' },
  null,
  2
)

type MermaidTheme = NonNullable<MermaidConfig['theme']>

const SUPPORTED_THEMES: readonly MermaidTheme[] = [
  'default',
  'base',
  'dark',
  'forest',
  'neutral',
  'neo',
  'neo-dark',
  'redux',
  'redux-dark',
  'redux-color',
  'redux-dark-color',
  'null',
]

/** Unknown themes (e.g. from a newer mermaid.live) fall back to the closest supported one. */
function normalizeTheme(theme: unknown): MermaidTheme | undefined {
  if (theme === undefined || SUPPORTED_THEMES.includes(theme as MermaidTheme)) {
    return theme as MermaidTheme | undefined
  }
  return String(theme).includes('dark') ? 'redux-dark-color' : 'redux-color'
}

/** Light/dark counterparts, so the diagram follows the editor's color scheme (as mermaid.live does). */
const THEME_PAIRS: readonly [light: MermaidTheme, dark: MermaidTheme][] = [
  ['default', 'dark'],
  ['neo', 'neo-dark'],
  ['redux', 'redux-dark'],
  ['redux-color', 'redux-dark-color'],
]

export function matchThemeToColorScheme(
  theme: MermaidTheme | undefined,
  isDark: boolean
): MermaidTheme | undefined {
  const pair = THEME_PAIRS.find((candidate) =>
    candidate.includes(theme as MermaidTheme)
  )
  if (!pair) return theme
  return isDark ? pair[1] : pair[0]
}

/** Parses the user-provided JSON config. Throws with a readable message when invalid. */
export function parseMermaidConfig(json: string): MermaidConfig {
  let parsed: unknown
  try {
    parsed = json.trim() ? JSON.parse(json) : {}
  } catch (error) {
    throw new Error(
      `Config inválida: ${error instanceof Error ? error.message : 'JSON malformado'}`
    )
  }

  if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
    throw new Error('Config inválida: o JSON precisa ser um objeto')
  }

  const config = parsed as MermaidConfig
  return { ...config, theme: normalizeTheme(config.theme) }
}

/** Background used when rasterizing, so light and dark themes stay readable. */
export function getExportBackground(isDark: boolean): string {
  return isDark ? '#0e182b' : '#ffffff'
}

/**
 * Builds the final config passed to `mermaid.initialize`.
 * The config can come from a shared link or from an AI agent, so it is untrusted.
 * `securityLevel: 'strict'` is what makes Mermaid sanitize the HTML in labels; it is applied
 * last so nothing in the user-provided config can override it.
 * `dompurifyConfig` is dropped too: Mermaid uses it in place of its default DOMPurify options
 * even in strict mode, so a config like `{"dompurifyConfig":{"ADD_ATTR":["onerror"]}}` would
 * loosen the sanitization. The app never sets it itself.
 */
export function buildMermaidInitConfig(
  config: MermaidConfig,
  rough: boolean
): MermaidConfig {
  const safeConfig = { ...config };
  delete safeConfig.dompurifyConfig;
  return {
    ...safeConfig,
    ...(rough && { look: 'handDrawn' }),
    startOnLoad: false,
    securityLevel: 'strict',
  }
}
