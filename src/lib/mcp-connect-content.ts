export const MCP_ENDPOINT_URL =
  'https://diagramtik-mcp.diagramtik-mcp.workers.dev/mcp'
export const MCP_SOURCE_URL = 'https://github.com/juniorsalzano/diagramtik-mcp'

export type Language = 'pt' | 'en'

/** `?lang=en` (case-insensitive) selects English; anything else is Portuguese. */
export function resolveLanguage(
  value: string | string[] | undefined
): Language {
  const raw = Array.isArray(value) ? value[0] : value
  return raw?.toLowerCase() === 'en' ? 'en' : 'pt'
}

export type ClientId = 'claude-code' | 'claude' | 'cursor' | 'vscode'

export interface ClientGuide {
  id: ClientId
  name: string
  steps: readonly string[]
  snippet?: { language: 'bash' | 'json'; code: string }
}

export interface ToolItem {
  text: string
  tool: string
}

export interface ToolGroup {
  title: string
  items: readonly ToolItem[]
}

export interface McpConnectContent {
  meta: { title: string; description: string }
  nav: { openEditor: string }
  hero: {
    title: string
    lede: string
    endpointLabel: string
    endpointNote: string
  }
  diagram: { agent: string; server: string; editor: string }
  copy: { idle: string; done: string }
  connect: { title: string; clients: readonly ClientGuide[] }
  prompts: { title: string; items: readonly string[] }
  tools: { title: string; byLink: ToolGroup; live: ToolGroup }
  privacy: { title: string; items: readonly string[] }
  footer: { source: string; editor: string }
}

const claudeCodeSnippet: ClientGuide['snippet'] = {
  language: 'bash',
  code: `claude mcp add --transport http diagramtik ${MCP_ENDPOINT_URL}`,
}

const cursorSnippet: ClientGuide['snippet'] = {
  language: 'json',
  code: JSON.stringify(
    { mcpServers: { diagramtik: { url: MCP_ENDPOINT_URL } } },
    null,
    2
  ),
}

const vscodeSnippet: ClientGuide['snippet'] = {
  language: 'json',
  code: JSON.stringify(
    { servers: { diagramtik: { type: 'http', url: MCP_ENDPOINT_URL } } },
    null,
    2
  ),
}

const pt: McpConnectContent = {
  meta: {
    title: 'Conectar um agente de IA · DiagramTik',
    description:
      'Conecte Claude, Cursor ou VS Code ao DiagramTik pelo MCP e peça diagramas Mermaid que abrem prontos para editar.',
  },
  nav: { openEditor: 'Abrir editor' },
  hero: {
    title: 'Conecte seu agente de IA ao DiagramTik',
    lede: 'Peça um diagrama ao seu agente e ele chega aqui, pronto para editar. No modo ao vivo, você vê o agente desenhar no seu editor e ele lê o que você muda.',
    endpointLabel: 'Endereço do servidor MCP',
    endpointNote:
      'Sem login. Funciona em qualquer cliente MCP que aceite servidores remotos (Streamable HTTP).',
  },
  diagram: {
    agent: 'Seu agente',
    server: 'DiagramTik MCP',
    editor: 'Seu editor',
  },
  copy: { idle: 'Copiar', done: 'Copiado' },
  connect: {
    title: 'Como conectar',
    clients: [
      {
        id: 'claude-code',
        name: 'Claude Code',
        steps: ['Rode no terminal:'],
        snippet: claudeCodeSnippet,
      },
      {
        id: 'claude',
        name: 'Claude',
        steps: [
          'Abra Configurações e depois Conectores.',
          'Escolha Adicionar conector personalizado.',
          'Cole o endereço do servidor MCP e salve.',
        ],
      },
      {
        id: 'cursor',
        name: 'Cursor',
        steps: ['Adicione ao arquivo .cursor/mcp.json:'],
        snippet: cursorSnippet,
      },
      {
        id: 'vscode',
        name: 'VS Code',
        steps: ['Adicione ao arquivo .vscode/mcp.json:'],
        snippet: vscodeSnippet,
      },
    ],
  },
  prompts: {
    title: 'O que pedir',
    items: [
      'Desenhe um diagrama de sequência de um pagamento com antifraude.',
      'Desenhe ao vivo o fluxo de pedidos com uma fila de reprocessamento.',
      'Leia este link do DiagramTik e adicione uma etapa de aprovação.',
    ],
  },
  tools: {
    title: 'O que o agente consegue fazer',
    byLink: {
      title: 'Por link',
      items: [
        {
          text: 'Criar um diagrama e devolver o link para editar',
          tool: 'create_diagram',
        },
        {
          text: 'Ler um link do DiagramTik ou do mermaid.live',
          tool: 'read_diagram',
        },
        { text: 'Listar os 22 tipos de diagrama', tool: 'list_diagram_types' },
        {
          text: 'Consultar a sintaxe de um tipo antes de desenhar',
          tool: 'get_syntax',
        },
      ],
    },
    live: {
      title: 'Ao vivo',
      items: [
        {
          text: 'Abrir uma sessão e devolver o link que você abre aqui',
          tool: 'start_live_session',
        },
        {
          text: 'Trocar o diagrama no seu editor na hora',
          tool: 'update_live_diagram',
        },
        {
          text: 'Ler o diagrama atual, com as suas edições',
          tool: 'read_live_diagram',
        },
      ],
    },
  },
  privacy: {
    title: 'Privacidade e limites',
    items: [
      'Nos diagramas por link, o diagrama vai inteiro dentro do link; o servidor não guarda nada.',
      'A sessão ao vivo expira depois de 2 horas sem atividade.',
      'Quem tem o link da sessão ao vivo pode editar o diagrama. Envie só para quem você quiser.',
      'Código aberto, licença MIT.',
    ],
  },
  footer: { source: 'Código-fonte no GitHub', editor: 'Voltar ao editor' },
}

const en: McpConnectContent = {
  meta: {
    title: 'Connect an AI agent · DiagramTik',
    description:
      'Connect Claude, Cursor or VS Code to DiagramTik over MCP and ask for Mermaid diagrams that open ready to edit.',
  },
  nav: { openEditor: 'Open editor' },
  hero: {
    title: 'Connect your AI agent to DiagramTik',
    lede: 'Ask your agent for a diagram and it lands here, ready to edit. In live mode you watch the agent draw in your editor, and it reads your changes.',
    endpointLabel: 'MCP server address',
    endpointNote:
      'No sign-in. Works with any MCP client that supports remote servers (Streamable HTTP).',
  },
  diagram: {
    agent: 'Your agent',
    server: 'DiagramTik MCP',
    editor: 'Your editor',
  },
  copy: { idle: 'Copy', done: 'Copied' },
  connect: {
    title: 'How to connect',
    clients: [
      {
        id: 'claude-code',
        name: 'Claude Code',
        steps: ['Run in your terminal:'],
        snippet: claudeCodeSnippet,
      },
      {
        id: 'claude',
        name: 'Claude',
        steps: [
          'Open Settings, then Connectors.',
          'Choose Add custom connector.',
          'Paste the MCP server address and save.',
        ],
      },
      {
        id: 'cursor',
        name: 'Cursor',
        steps: ['Add to .cursor/mcp.json:'],
        snippet: cursorSnippet,
      },
      {
        id: 'vscode',
        name: 'VS Code',
        steps: ['Add to .vscode/mcp.json:'],
        snippet: vscodeSnippet,
      },
    ],
  },
  prompts: {
    title: 'What to ask',
    items: [
      'Draw a sequence diagram of a payment with a fraud check.',
      'Draw the order flow live, with a retry queue.',
      'Read this DiagramTik link and add an approval step.',
    ],
  },
  tools: {
    title: 'What the agent can do',
    byLink: {
      title: 'By link',
      items: [
        {
          text: 'Create a diagram and return a link to edit it',
          tool: 'create_diagram',
        },
        {
          text: 'Read a DiagramTik or mermaid.live link',
          tool: 'read_diagram',
        },
        { text: 'List the 22 diagram types', tool: 'list_diagram_types' },
        {
          text: "Look up a type's syntax before drawing",
          tool: 'get_syntax',
        },
      ],
    },
    live: {
      title: 'Live',
      items: [
        {
          text: 'Start a session and return the link you open here',
          tool: 'start_live_session',
        },
        {
          text: 'Replace the diagram in your editor instantly',
          tool: 'update_live_diagram',
        },
        {
          text: 'Read the current diagram, including your edits',
          tool: 'read_live_diagram',
        },
      ],
    },
  },
  privacy: {
    title: 'Privacy and limits',
    items: [
      'For link diagrams, the whole diagram travels inside the link; the server stores nothing.',
      'A live session expires after 2 hours without activity.',
      'Anyone with the live session link can edit the diagram. Share it only with people you choose.',
      'Open source, MIT license.',
    ],
  },
  footer: { source: 'Source code on GitHub', editor: 'Back to the editor' },
}

export const MCP_CONNECT_CONTENT: Record<Language, McpConnectContent> = {
  pt,
  en,
}
