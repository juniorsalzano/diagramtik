import type { Metadata } from 'next'
import Link from 'next/link'
import { Logo } from '@/components/brand/logo'
import { ClientTabs } from '@/components/mcp/client-tabs'
import { ConnectionDiagram } from '@/components/mcp/connection-diagram'
import { CopyField } from '@/components/mcp/copy-field'
import {
  MCP_CONNECT_CONTENT,
  MCP_ENDPOINT_URL,
  MCP_SOURCE_URL,
  resolveLanguage,
  type Language,
  type ToolGroup,
} from '@/lib/mcp-connect-content'
import { cn } from '@/lib/utils'

interface McpPageProps {
  searchParams: Promise<{ lang?: string | string[] }>
}

const LANGUAGE_LINKS: readonly {
  language: Language
  label: string
  href: string
}[] = [
  { language: 'pt', label: 'PT', href: '/mcp' },
  { language: 'en', label: 'EN', href: '/mcp?lang=en' },
]

const FOCUS_RING =
  'focus-visible:rounded-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary'

const TEXT_LINK = cn(
  'underline decoration-border decoration-1 underline-offset-4 transition-colors hover:decoration-foreground',
  FOCUS_RING
)

export async function generateMetadata({
  searchParams,
}: McpPageProps): Promise<Metadata> {
  const { lang } = await searchParams
  const { meta } = MCP_CONNECT_CONTENT[resolveLanguage(lang)]
  return { title: meta.title, description: meta.description }
}

function ToolList({ group }: { group: ToolGroup }) {
  return (
    <div>
      <h3 className="font-semibold">{group.title}</h3>
      <ul className="text-muted-foreground mt-3 space-y-2.5">
        {group.items.map((item) => (
          <li key={item.tool}>
            <span className="text-foreground">{item.text}</span> (
            <code className="font-mono text-[0.8125rem]">{item.tool}</code>).
          </li>
        ))}
      </ul>
    </div>
  )
}

export default async function McpPage({ searchParams }: McpPageProps) {
  const { lang } = await searchParams
  const language = resolveLanguage(lang)
  const content = MCP_CONNECT_CONTENT[language]

  return (
    <div
      lang={language === 'en' ? 'en' : undefined}
      className="bg-background text-foreground min-h-screen font-sans"
    >
      <header className="mx-auto flex h-16 max-w-5xl items-center justify-between gap-4 px-5 sm:px-8">
        <Logo />
        <div className="flex items-center gap-3 sm:gap-6">
          <nav
            aria-label={language === 'en' ? 'Language' : 'Idioma'}
            className="border-border flex items-center rounded-md border p-0.5 text-xs font-medium"
          >
            {LANGUAGE_LINKS.map((link) => {
              const isCurrent = link.language === language
              return (
                <Link
                  key={link.language}
                  href={link.href}
                  hrefLang={link.language === 'en' ? 'en' : 'pt-BR'}
                  aria-current={isCurrent ? 'page' : undefined}
                  className={cn(
                    'focus-visible:outline-primary rounded px-2 py-1 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2',
                    isCurrent
                      ? 'bg-panel-strong text-foreground'
                      : 'text-muted-foreground hover:text-foreground'
                  )}
                >
                  {link.label}
                </Link>
              )
            })}
          </nav>
          <Link
            href="/edit"
            className={cn('text-sm font-medium whitespace-nowrap', TEXT_LINK)}
          >
            {content.nav.openEditor}
          </Link>
        </div>
      </header>

      <main className="mx-auto max-w-5xl px-5 pb-16 sm:px-8">
        <section className="grid items-center gap-10 pt-10 pb-16 sm:pt-16 lg:grid-cols-[minmax(0,1fr)_20rem] lg:gap-14 lg:pb-24">
          <div className="max-w-[40rem]">
            <h1 className="text-[2.25rem] leading-[1.08] font-semibold tracking-[-0.025em] text-balance sm:text-5xl">
              {content.hero.title}
            </h1>
            <p className="text-muted-foreground mt-5 max-w-[60ch] text-lg leading-relaxed text-pretty">
              {content.hero.lede}
            </p>
            <div className="mt-8">
              <p className="mb-2 text-sm font-medium">
                {content.hero.endpointLabel}
              </p>
              <CopyField
                value={MCP_ENDPOINT_URL}
                label={content.hero.endpointLabel}
                copyLabel={content.copy.idle}
                copiedLabel={content.copy.done}
              />
              <p className="text-muted-foreground mt-3 text-sm leading-relaxed">
                {content.hero.endpointNote}
              </p>
            </div>
          </div>
          <div className="mx-auto w-full max-w-[20rem] lg:mx-0">
            <ConnectionDiagram labels={content.diagram} />
          </div>
        </section>

        <div className="max-w-[44rem] space-y-16 sm:space-y-20">
          <section aria-labelledby="connect-title">
            <h2
              id="connect-title"
              className="text-2xl font-semibold tracking-[-0.015em]"
            >
              {content.connect.title}
            </h2>
            <div className="mt-6">
              <ClientTabs
                clients={content.connect.clients}
                copyLabel={content.copy.idle}
                copiedLabel={content.copy.done}
                label={content.connect.title}
              />
            </div>
          </section>

          <section aria-labelledby="prompts-title">
            <h2
              id="prompts-title"
              className="text-2xl font-semibold tracking-[-0.015em]"
            >
              {content.prompts.title}
            </h2>
            <ul className="mt-6 space-y-3">
              {content.prompts.items.map((prompt) => (
                <li key={prompt}>
                  <CopyField
                    value={prompt}
                    label={prompt}
                    copyLabel={content.copy.idle}
                    copiedLabel={content.copy.done}
                    multiline
                    variant="text"
                  />
                </li>
              ))}
            </ul>
          </section>

          <section aria-labelledby="tools-title">
            <h2
              id="tools-title"
              className="text-2xl font-semibold tracking-[-0.015em]"
            >
              {content.tools.title}
            </h2>
            <div className="mt-6 grid gap-8 sm:grid-cols-2 sm:gap-10">
              <ToolList group={content.tools.byLink} />
              <ToolList group={content.tools.live} />
            </div>
          </section>

          <section aria-labelledby="privacy-title">
            <h2
              id="privacy-title"
              className="text-2xl font-semibold tracking-[-0.015em]"
            >
              {content.privacy.title}
            </h2>
            <ul className="text-muted-foreground marker:text-border mt-6 list-disc space-y-2.5 pl-5">
              {content.privacy.items.map((item) => (
                <li key={item} className="pl-1.5">
                  <span className="text-foreground">{item}</span>
                </li>
              ))}
            </ul>
          </section>
        </div>
      </main>

      <footer className="mx-auto max-w-5xl px-5 sm:px-8">
        <div className="border-border text-muted-foreground flex flex-wrap gap-x-8 gap-y-3 border-t py-8 text-sm">
          <a
            href={MCP_SOURCE_URL}
            target="_blank"
            rel="noreferrer"
            className={TEXT_LINK}
          >
            {content.footer.source}
          </a>
          <Link href="/edit" className={TEXT_LINK}>
            {content.footer.editor}
          </Link>
        </div>
      </footer>
    </div>
  )
}
