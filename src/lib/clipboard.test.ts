import { afterEach, describe, expect, it, vi } from 'vitest'
import { copyText } from './clipboard'

describe('copyText', () => {
  afterEach(() => {
    vi.unstubAllGlobals()
  })

  it('returns true when writeText resolves', async () => {
    const written: string[] = []
    const clipboard = {
      writeText: async (text: string) => {
        written.push(text)
      },
    }

    expect(await copyText('hello', clipboard)).toBe(true)
    expect(written).toEqual(['hello'])
  })

  it('returns false when writeText rejects', async () => {
    const clipboard = {
      writeText: async () => {
        throw new Error('denied')
      },
    }

    expect(await copyText('hello', clipboard)).toBe(false)
  })

  it('returns false when there is no clipboard', async () => {
    vi.stubGlobal('navigator', {})

    expect(await copyText('x', undefined)).toBe(false)
  })
})
