export const LIVE_SERVER_URL =
  process.env.NEXT_PUBLIC_LIVE_SERVER_URL ??
  'wss://diagramtik-mcp.diagramtik-mcp.workers.dev'

/** WebSocket close code the server uses when the session does not exist. */
export const SESSION_ENDED_CLOSE_CODE = 4404

/** How long the editor waits after the last keystroke before sending an edit to the session. */
export const LIVE_EDIT_DEBOUNCE_MS = 500

export type LiveSnapshot = { code: string; config: string }

export type ServerMessage =
  | { type: 'snapshot'; code: string; config: string; source: 'agent' | 'user' }
  | { type: 'error'; message: string }
  | { type: 'ended'; reason: 'expired' | 'not_found' }

const SESSION_ID_PATTERN = /^[A-Za-z0-9_-]{22}$/
const RECONNECT_BASE_DELAY_MS = 1000
const MAX_RECONNECT_ATTEMPTS = 5

export function readLiveSessionId(search: string): string | null {
  const id = new URLSearchParams(search).get('live')
  return id !== null && SESSION_ID_PATTERN.test(id) ? id : null
}

export const LIVE_SESSION_STORAGE_KEY = 'diagramtik-live-session'

/** The id in the URL wins; otherwise the one kept in the tab's storage, if valid. */
export function resolveLiveSessionId(
  search: string,
  storedId: string | null
): string | null {
  const fromUrl = readLiveSessionId(search)
  if (fromUrl) return fromUrl
  return storedId !== null && SESSION_ID_PATTERN.test(storedId) ? storedId : null
}

/** Path + query without `live` + hash, with no dangling `?`. */
export function removeLiveParam(url: {
  pathname: string
  search: string
  hash: string
}): string {
  const params = new URLSearchParams(url.search)
  params.delete('live')
  const query = params.toString()
  return `${url.pathname}${query ? `?${query}` : ''}${url.hash}`
}

/** An unreachable server says nothing about the session, so keep the id for a reload to retry. */
export function shouldForgetSession(
  reason: 'expired' | 'not_found' | 'unreachable'
): boolean {
  return reason !== 'unreachable'
}

export function buildLiveSocketUrl(baseUrl: string, sessionId: string): string {
  return `${baseUrl}/sessions/${sessionId}/ws`
}

/** Parses a WebSocket frame; anything that is not a known protocol message yields null. */
export function parseServerMessage(raw: unknown): ServerMessage | null {
  if (typeof raw !== 'string') return null

  let data: unknown
  try {
    data = JSON.parse(raw)
  } catch {
    return null
  }
  if (!data || typeof data !== 'object') return null

  const message = data as Record<string, unknown>
  switch (message.type) {
    case 'snapshot':
      if (
        typeof message.code === 'string' &&
        typeof message.config === 'string' &&
        (message.source === 'agent' || message.source === 'user')
      ) {
        return {
          type: 'snapshot',
          code: message.code,
          config: message.config,
          source: message.source,
        }
      }
      return null
    case 'error':
      return typeof message.message === 'string'
        ? { type: 'error', message: message.message }
        : null
    case 'ended':
      return message.reason === 'expired' || message.reason === 'not_found'
        ? { type: 'ended', reason: message.reason }
        : null
    default:
      return null
  }
}

function isSameSnapshot(a: LiveSnapshot, b: LiveSnapshot): boolean {
  return a.code === b.code && a.config === b.config
}

export function shouldSendEdit(
  current: LiveSnapshot,
  lastSynced: LiveSnapshot
): boolean {
  return !isSameSnapshot(current, lastSynced)
}

interface ApplySnapshotDeps {
  current: () => LiveSnapshot
  saveToHistory: (snapshot: LiveSnapshot) => void
  load: (snapshot: LiveSnapshot) => void
}

/**
 * Loads an agent snapshot, keeping the replaced state in history first so it can be recovered.
 * Returns whether the editor content changed.
 */
export function applyAgentSnapshot(
  snapshot: LiveSnapshot,
  { current, saveToHistory, load }: ApplySnapshotDeps
): boolean {
  const before = current()
  if (isSameSnapshot(before, snapshot)) return false
  saveToHistory(before)
  load(snapshot)
  return true
}

/** Exponential backoff in ms (1s to 16s); null once the attempts are exhausted. */
export function nextReconnectDelay(attempt: number): number | null {
  return attempt < MAX_RECONNECT_ATTEMPTS
    ? RECONNECT_BASE_DELAY_MS * 2 ** attempt
    : null
}
