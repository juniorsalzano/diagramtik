import { describe, expect, it } from 'vitest'
import type { MermaidConfig } from 'mermaid'
import { buildMermaidInitConfig } from './mermaid-config'

describe('buildMermaidInitConfig', () => {
  it('forces strict security', () => {
    const config = buildMermaidInitConfig(
      { securityLevel: 'loose', theme: 'dark' },
      false
    )
    expect(config.securityLevel).toBe('strict')
    expect(config.theme).toBe('dark')
    expect(config.startOnLoad).toBe(false)
    expect(config.look).toBeUndefined()
  })

  it('applies the hand drawn look when rough', () => {
    expect(buildMermaidInitConfig({}, true).look).toBe('handDrawn')
  })

  it('drops dompurifyConfig but keeps other keys', () => {
    const config = buildMermaidInitConfig(
      {
        dompurifyConfig: { ADD_ATTR: ['onerror'] },
        theme: 'dark',
      } as MermaidConfig,
      false
    )
    expect('dompurifyConfig' in config).toBe(false)
    expect(config.theme).toBe('dark')
  })
})
