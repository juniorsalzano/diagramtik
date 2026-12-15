import { describe, expect, it, vi } from 'vitest'
import {
  applyAgentSnapshot,
  buildLiveSocketUrl,
  nextReconnectDelay,
  parseServerMessage,
  readLiveSessionId,
  shouldSendEdit,
} from './live-session'

const ID = 'abcdefghijklmnopqrstuv'

describe('readLiveSessionId', () => {
  it('reads a valid id', () =>
    expect(readLiveSessionId(`?live=${ID}`)).toBe(ID))
  it.each(['', '?live=abc', '?live=', '?other=1', `?live=${ID}x`])(
    'rejects %j',
    (search) => {
      expect(readLiveSessionId(search)).toBeNull()
    }
  )
})

describe('buildLiveSocketUrl', () => {
  it('builds the ws url', () => {
    expect(buildLiveSocketUrl('ws://localhost:8787', ID)).toBe(
      `ws://localhost:8787/sessions/${ID}/ws`
    )
  })
})

describe('parseServerMessage', () => {
  it('accepts the protocol messages', () => {
    const snapshot = {
      type: 'snapshot',
      code: 'a',
      config: '{}',
      source: 'agent',
    }
    expect(parseServerMessage(JSON.stringify(snapshot))).toEqual(snapshot)
    expect(parseServerMessage('{"type":"error","message":"boom"}')).toEqual({
      type: 'error',
      message: 'boom',
    })
    expect(parseServerMessage('{"type":"ended","reason":"expired"}')).toEqual({
      type: 'ended',
      reason: 'expired',
    })
    expect(parseServerMessage('{"type":"ended","reason":"not_found"}')).toEqual(
      { type: 'ended', reason: 'not_found' }
    )
  })

  it.each([
    'x',
    '{"type":"snapshot","code":1}',
    '{"type":"ended","reason":"other"}',
    'null',
    '{"type":"snapshot","code":"a","config":"{}","source":"bot"}',
  ])('rejects %j', (raw) => expect(parseServerMessage(raw)).toBeNull())

  it('rejects non-strings', () =>
    expect(parseServerMessage(new ArrayBuffer(1))).toBeNull())
})

describe('shouldSendEdit', () => {
  const synced = { code: 'a', config: '{}' }
  it('is false when nothing changed', () =>
    expect(shouldSendEdit({ ...synced }, synced)).toBe(false))
  it('is true when code or config changed', () => {
    expect(shouldSendEdit({ code: 'b', config: '{}' }, synced)).toBe(true)
    expect(shouldSendEdit({ code: 'a', config: '{"x":1}' }, synced)).toBe(true)
  })
})

describe('applyAgentSnapshot', () => {
  it('saves before loading', () => {
    const calls: string[] = []
    const current = { code: 'old', config: '{}' }
    const next = { code: 'new', config: '{}' }
    const saveToHistory = vi.fn(() => calls.push('save'))
    const load = vi.fn(() => calls.push('load'))
    applyAgentSnapshot(next, { current: () => current, saveToHistory, load })
    expect(saveToHistory).toHaveBeenCalledWith(current)
    expect(load).toHaveBeenCalledWith(next)
    expect(calls).toEqual(['save', 'load'])
  })

  it('does nothing when the snapshot equals the current state', () => {
    const saveToHistory = vi.fn()
    const load = vi.fn()
    applyAgentSnapshot(
      { code: 'a', config: '{}' },
      { current: () => ({ code: 'a', config: '{}' }), saveToHistory, load }
    )
    expect(saveToHistory).not.toHaveBeenCalled()
    expect(load).not.toHaveBeenCalled()
  })
})

describe('nextReconnectDelay', () => {
  it('backs off exponentially then gives up', () => {
    expect([0, 1, 2, 3, 4].map(nextReconnectDelay)).toEqual([
      1000, 2000, 4000, 8000, 16000,
    ])
    expect(nextReconnectDelay(5)).toBeNull()
  })
})
