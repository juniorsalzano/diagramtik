'use client'

import { Fragment, useRef, type RefObject } from 'react'
import { Check, Copy } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { useTimedFlag } from '@/hooks/use-timed-flag'
import { copyText } from '@/lib/clipboard'
import { cn } from '@/lib/utils'

interface CopyFieldProps {
  value: string
  /** Accessible name of the field; also names the copy button. */
  label: string
  copyLabel: string
  copiedLabel: string
  /** Keeps line breaks (code blocks, prompts); code wraps instead of scrolling. */
  multiline?: boolean
  /** `code` uses Geist Mono (commands, JSON, URLs); `text` is prose. */
  variant?: 'code' | 'text'
}

function selectContents(element: HTMLElement | null) {
  if (!element) return
  window.getSelection()?.selectAllChildren(element)
}

/** Lets a long URL wrap after `/` and `.` instead of mid-word. */
function withBreakHints(value: string) {
  return value.split(/(?<=[/.])/).map((part, index) => (
    <Fragment key={index}>
      {index > 0 && <wbr />}
      {part}
    </Fragment>
  ))
}

/** A read-only value with a copy button. Falls back to selecting the text. */
export function CopyField({
  value,
  label,
  copyLabel,
  copiedLabel,
  multiline = false,
  variant = 'code',
}: CopyFieldProps) {
  const valueRef = useRef<HTMLElement>(null)
  const [isCopied, flagCopied] = useTimedFlag(2000)

  async function handleCopy() {
    if (await copyText(value)) flagCopied()
    else selectContents(valueRef.current)
  }

  const isCode = variant === 'code'
  const buttonText = isCopied ? copiedLabel : copyLabel

  return (
    <div className="border-border bg-panel flex items-start gap-3 rounded-lg border py-2 pr-2 pl-4">
      {multiline && isCode ? (
        <pre
          ref={valueRef as RefObject<HTMLPreElement>}
          className="min-w-0 flex-1 py-1.5 font-mono text-[0.8125rem] leading-6 whitespace-pre-wrap [line-break:anywhere]"
        >
          <code>{value}</code>
        </pre>
      ) : (
        <p
          ref={valueRef as RefObject<HTMLParagraphElement>}
          className={cn(
            'min-w-0 flex-1 py-1.5',
            isCode
              ? 'font-mono text-[0.8125rem] leading-6 [overflow-wrap:anywhere]'
              : 'text-[0.9375rem] leading-6',
            multiline && 'whitespace-pre-line'
          )}
        >
          {isCode ? withBreakHints(value) : value}
        </p>
      )}
      <Button
        type="button"
        variant="secondary"
        size="sm"
        onClick={handleCopy}
        aria-label={`${buttonText}: ${label}`}
        className="focus-visible:ring-primary focus-visible:ring-offset-panel shrink-0 focus-visible:ring-2 focus-visible:ring-offset-2"
      >
        {isCopied ? (
          <Check aria-hidden="true" className="text-primary h-3.5 w-3.5" />
        ) : (
          <Copy aria-hidden="true" className="h-3.5 w-3.5" />
        )}
        {buttonText}
      </Button>
      <span role="status" className="sr-only">
        {isCopied ? copiedLabel : ''}
      </span>
    </div>
  )
}
