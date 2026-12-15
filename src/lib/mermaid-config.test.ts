import { describe, expect, it } from 'vitest'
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
})
