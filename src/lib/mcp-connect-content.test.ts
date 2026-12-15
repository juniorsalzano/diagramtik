import { describe, expect, it } from 'vitest'
import {
  MCP_CONNECT_CONTENT,
  MCP_ENDPOINT_URL,
  resolveLanguage,
  type Language,
} from './mcp-connect-content'

const LANGUAGES: Language[] = ['pt', 'en']

function collectStrings(value: unknown): string[] {
  if (typeof value === 'string') return [value]
  if (Array.isArray(value)) return value.flatMap(collectStrings)
  if (value && typeof value === 'object') {
    return Object.values(value).flatMap(collectStrings)
  }
  return []
}

function findClient(language: Language, id: string) {
  const client = MCP_CONNECT_CONTENT[language].connect.clients.find(
    (item) => item.id === id
  )
  if (!client) throw new Error(`missing client ${id}`)
  return client
}

describe('resolveLanguage', () => {
  it.each(['en', 'EN', ['en']])('resolves %j to en', (value) => {
    expect(resolveLanguage(value)).toBe('en')
  })

  it.each([undefined, '', 'es', 'en,pt', 'pt'])(
    'resolves %j to pt',
    (value) => {
      expect(resolveLanguage(value)).toBe('pt')
    }
  )
})

describe('MCP_CONNECT_CONTENT', () => {
  it.each(LANGUAGES)(
    'clients are the same four, in order, in %s',
    (language) => {
      expect(
        MCP_CONNECT_CONTENT[language].connect.clients.map((c) => c.id)
      ).toEqual(['claude-code', 'claude', 'cursor', 'vscode'])
    }
  )

  it.each(LANGUAGES)(
    'json snippets are valid and use the endpoint (%s)',
    (language) => {
      const cursor = findClient(language, 'cursor').snippet
      const vscode = findClient(language, 'vscode').snippet

      expect(cursor?.language).toBe('json')
      expect(JSON.parse(cursor?.code ?? '')).toEqual({
        mcpServers: { diagramtik: { url: MCP_ENDPOINT_URL } },
      })
      expect(vscode?.language).toBe('json')
      expect(JSON.parse(vscode?.code ?? '')).toEqual({
        servers: { diagramtik: { type: 'http', url: MCP_ENDPOINT_URL } },
      })
    }
  )

  it.each(LANGUAGES)('claude code command (%s)', (language) => {
    expect(findClient(language, 'claude-code').snippet).toEqual({
      language: 'bash',
      code: `claude mcp add --transport http diagramtik ${MCP_ENDPOINT_URL}`,
    })
  })

  it.each(LANGUAGES)('claude has steps and no snippet (%s)', (language) => {
    const claude = findClient(language, 'claude')
    expect(claude.steps).toHaveLength(3)
    expect(claude.snippet).toBeUndefined()
  })

  it.each(LANGUAGES)('copy is filled (%s)', (language) => {
    const strings = collectStrings(MCP_CONNECT_CONTENT[language])
    expect(strings.length).toBeGreaterThan(20)
    for (const text of strings) {
      expect(text.trim()).not.toBe('')
    }
  })
})
