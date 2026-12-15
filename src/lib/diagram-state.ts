import { deflate, inflate } from 'pako';

/**
 * Shape of the state stored in the URL hash.
 * Kept compatible with mermaid.live links (`#pako:<base64url(deflate(json))>`),
 * so a link copied from mermaid.live opens here and vice versa.
 */
export interface SerializedState {
  code: string;
  mermaid: string;
  [key: string]: unknown;
}

const PAKO_PREFIX = 'pako:';

function toBase64Url(bytes: Uint8Array): string {
  let binary = '';
  for (const byte of bytes) binary += String.fromCharCode(byte);
  return btoa(binary).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

function fromBase64Url(value: string): Uint8Array {
  const base64 = value.replace(/-/g, '+').replace(/_/g, '/');
  const padded = base64 + '='.repeat((4 - (base64.length % 4)) % 4);
  const binary = atob(padded);
  return Uint8Array.from(binary, (char) => char.charCodeAt(0));
}

export function serializeState(state: SerializedState): string {
  const compressed = deflate(new TextEncoder().encode(JSON.stringify(state)), { level: 9 });
  return `${PAKO_PREFIX}${toBase64Url(compressed)}`;
}

/** Accepts the hash with or without the leading `#`. Returns null when it is not a valid state. */
export function deserializeState(hash: string): SerializedState | null {
  const value = hash.startsWith('#') ? hash.slice(1) : hash;
  if (!value.startsWith(PAKO_PREFIX)) return null;

  try {
    const json = new TextDecoder().decode(inflate(fromBase64Url(value.slice(PAKO_PREFIX.length))));
    const parsed: unknown = JSON.parse(json);
    if (!parsed || typeof parsed !== 'object' || typeof (parsed as SerializedState).code !== 'string') {
      return null;
    }
    const state = parsed as SerializedState;
    return { ...state, mermaid: typeof state.mermaid === 'string' ? state.mermaid : '{}' };
  } catch {
    return null;
  }
}

export function buildStateUrl(path: '/edit' | '/view', state: SerializedState): string {
  return `${window.location.origin}${path}#${serializeState(state)}`;
}

/** Markdown snippet that embeds the diagram as an image (rendered by mermaid.ink) linking back to the editor. */
export function buildMarkdownSnippet(state: SerializedState): string {
  const serialized = serializeState(state);
  return `[![](https://mermaid.ink/img/${serialized}?type=png)](${window.location.origin}/edit#${serialized})`;
}
