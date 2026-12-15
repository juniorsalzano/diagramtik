'use client'

import { useId, useRef, useState, type KeyboardEvent } from 'react'
import type { ClientGuide } from '@/lib/mcp-connect-content'
import { cn } from '@/lib/utils'
import { CopyField } from './copy-field'

interface ClientTabsProps {
  clients: readonly ClientGuide[]
  copyLabel: string
  copiedLabel: string
  /** Accessible name of the tab list. */
  label?: string
}

/**
 * Setup steps per MCP client, as a WAI-ARIA tabs widget
 * (roving tabIndex; arrows, Home and End select and focus a tab).
 */
export function ClientTabs({
  clients,
  copyLabel,
  copiedLabel,
  label,
}: ClientTabsProps) {
  const [activeIndex, setActiveIndex] = useState(0)
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([])
  const baseId = useId()

  function selectTab(index: number) {
    const next = (index + clients.length) % clients.length
    setActiveIndex(next)
    tabRefs.current[next]?.focus()
  }

  function handleKeyDown(event: KeyboardEvent<HTMLButtonElement>) {
    const keyActions: Record<string, () => void> = {
      ArrowRight: () => selectTab(activeIndex + 1),
      ArrowLeft: () => selectTab(activeIndex - 1),
      Home: () => selectTab(0),
      End: () => selectTab(clients.length - 1),
    }
    const action = keyActions[event.key]
    if (!action) return
    event.preventDefault()
    action()
  }

  const active = clients[activeIndex]
  const tabId = (index: number) => `${baseId}-tab-${index}`
  const panelId = `${baseId}-panel`

  return (
    <div>
      <div
        role="tablist"
        aria-label={label}
        className="flex overflow-x-auto shadow-[inset_0_-1px_0_var(--border)] sm:gap-1"
      >
        {clients.map((client, index) => {
          const isSelected = index === activeIndex
          return (
            <button
              key={client.id}
              ref={(element) => {
                tabRefs.current[index] = element
              }}
              id={tabId(index)}
              type="button"
              role="tab"
              aria-selected={isSelected}
              aria-controls={panelId}
              tabIndex={isSelected ? 0 : -1}
              onClick={() => setActiveIndex(index)}
              onKeyDown={handleKeyDown}
              className={cn(
                'focus-visible:outline-primary shrink-0 cursor-pointer px-2.5 pt-2 pb-2.5 text-sm font-medium whitespace-nowrap transition-colors focus-visible:rounded-sm focus-visible:outline-2 focus-visible:-outline-offset-2 sm:px-3',
                isSelected
                  ? 'text-foreground shadow-[inset_0_-2px_0_var(--primary)]'
                  : 'text-muted-foreground hover:text-foreground'
              )}
            >
              {client.name}
            </button>
          )
        })}
      </div>

      <div
        id={panelId}
        role="tabpanel"
        aria-labelledby={tabId(activeIndex)}
        tabIndex={active.snippet ? undefined : 0}
        className="focus-visible:outline-primary pt-6 focus-visible:rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4"
      >
        {active.steps.length === 1 ? (
          <p>{active.steps[0]}</p>
        ) : (
          <ol className="marker:text-muted-foreground list-decimal space-y-2 pl-5 marker:font-mono marker:text-sm">
            {active.steps.map((step) => (
              <li key={step} className="pl-1.5">
                {step}
              </li>
            ))}
          </ol>
        )}
        {active.snippet && (
          <div className="mt-4">
            <CopyField
              key={active.id}
              value={active.snippet.code}
              label={active.name}
              copyLabel={copyLabel}
              copiedLabel={copiedLabel}
              multiline
            />
          </div>
        )}
      </div>
    </div>
  )
}
