<p align="center">
  <img src="public/logo.svg" width="96" height="96" alt="Logo do DiagramTik: um fluxograma de três nós cujas ligações formam um check">
</p>

<h1 align="center">DiagramTik</h1>

> Um clone moderno do Mermaid.live com foco em performance, experiência do usuário e monetização sustentável.

## 🎯 Visão Geral

DiagramTik é uma aplicação web moderna que replica e aprimora a funcionalidade do Mermaid.live, oferecendo edição de diagramas em tempo real, preview instantâneo, compartilhamento e capacidades de exportação. Construído com performance e experiência do usuário como prioridades máximas.

## ✨ Features (Phase 1 - MVP)

- 🖥️ **Editor em Tempo Real** - Monaco Editor com syntax highlighting
- 👁️ **Preview Instantâneo** - Renderização em tempo real com Mermaid.js
- 📤 **Exportação Básica** - PNG/SVG client-side
- 🌙 **Theme Toggle** - Modo escuro/claro
- 💾 **Persistência Local** - Auto-save com LocalStorage
- 🔗 **Compartilhamento** - Share via URL params
- 📱 **Design Responsivo** - Mobile-first approach

## 🛠️ Stack Tecnológica

### Core Framework
- **Next.js 14** - App Router para desenvolvimento React moderno
- **React 18** - Server Components + Client Components
- **TypeScript** - Type safety completa na aplicação

### UI & Styling
- **Tailwind CSS** - Framework CSS utility-first
- **Lucide React** - Biblioteca de ícones moderna
- **Framer Motion** - Animações e transições suaves

### Editor & Diagramas
- **Mermaid.js** - Engine de renderização de diagramas
- **Monaco Editor** - Experiência de editor VS Code
- **React-Monaco-Editor** - Wrapper de integração React

### Estado & Dados
- **Zustand** - Gerenciamento de estado leve
- **Local Storage** - Persistência client-side

## 🏗️ Arquitetura

```
src/
├── app/                 # Next.js 14 App Router
│   ├── (main)/         # Grupo de layout principal
│   ├── api/            # Rotas de API
│   └── globals.css     # Estilos globais
├── components/         # Componentes UI reutilizáveis
├── lib/               # Utilitários e configurações
├── hooks/             # Custom React hooks
├── stores/            # Gerenciamento de estado
└── types/             # Definições TypeScript
```

## 🚀 Getting Started

### Pré-requisitos
- Node.js 18+ 
- npm, yarn, pnpm ou bun

### Instalação

1. Clone o repositório:
```bash
git clone https://github.com/juniorsalzano/diagramtik.git
cd diagramtik
```

2. Instale as dependências:
```bash
npm install
# ou
yarn install
# ou
pnpm install
```

3. Execute o servidor de desenvolvimento:
```bash
npm run dev
# ou
yarn dev
# ou
pnpm dev
```

4. Abra [http://localhost:3000](http://localhost:3000) no seu navegador.

## 📋 Roadmap

### Phase 1 - MVP (Atual)
- [x] Configuração inicial do projeto
- [x] Editor Monaco com syntax highlighting (abas Code / Config)
- [x] Preview em tempo real com Mermaid.js (zoom, pan, reset e tela cheia em `/view`)
- [x] Sistema de temas (dark/light)
- [x] Persistência local
- [x] Exportação básica (PNG/SVG)
- [x] Compartilhamento via URL (formato `#pako:` compatível com links do mermaid.live)
- [x] Layout fiel ao mermaid.live: Sample Diagrams, Actions (PNG/SVG/MMD, copiar imagem e Markdown), Share com embed, histórico (Saved/Timeline), modo rough, grade e divisor redimensionável
- [x] Mermaid 12 com temas `redux-*` acompanhando o modo claro/escuro da interface

### Phase 2 - Freemium
- [ ] Sistema de autenticação
- [ ] Armazenamento em nuvem
- [ ] Links de compartilhamento curtos
- [ ] Galeria de diagramas
- [ ] Exportação premium
- [ ] Histórico de versões

### Phase 3 - Business
- [ ] Colaboração em tempo real
- [ ] Workspaces de equipe
- [ ] Sistema de permissões
- [ ] SSO empresarial
- [ ] API access
- [ ] Analytics avançado

## 🎨 Identidade visual

A marca é um fluxograma de três nós cujas ligações desenham um ✓ (o "Tik" do nome).

| Token | Cor | Uso |
| --- | --- | --- |
| Navy | `#14213D` | Fundo do selo, `theme-color` |
| Mint | `#2EE6A6` | O ✓ da marca |
| Primary (claro) | `#0B7A5C` | Botões e destaques no tema claro |
| Primary (escuro) | `#5EF0BF` | Botões e destaques no tema escuro |

Arquivos: [`src/components/brand/logo.tsx`](src/components/brand/logo.tsx) (componente), [`src/app/icon.svg`](src/app/icon.svg) (favicon), [`src/app/apple-icon.png`](src/app/apple-icon.png) e [`public/logo.svg`](public/logo.svg).

## 🎨 Design Guidelines

- Usar componentes Server por padrão, Client quando necessário
- Seguir convenções do Next.js 14 App Router
- Mobile-first responsive design
- Utilizar Tailwind CSS utility classes
- Implementar error boundaries apropriados

## 🧪 Estratégia de Testes

- Testes unitários com Jest + React Testing Library
- Testes de integração para rotas API
- Testes E2E com Playwright (futuro)
- Testes de regressão visual para diagramas

## 📊 Métricas de Sucesso (Phase 1)

- 1,000 MAU (Monthly Active Users)
- 50+ diagramas criados/dia
- 20% retention (7 dias)

## 🤝 Contribuindo

1. Fork o projeto
2. Crie uma branch para sua feature (`git checkout -b feature/AmazingFeature`)
3. Commit suas mudanças (`git commit -m 'Add some AmazingFeature'`)
4. Push para a branch (`git push origin feature/AmazingFeature`)
5. Abra um Pull Request

## 📄 Licença

Este projeto está licenciado sob a licença MIT - veja o arquivo [LICENSE](LICENSE) para detalhes.

## 👨‍💻 Autor

**Junior Salzano**
- GitHub: [@juniorsalzano](https://github.com/juniorsalzano)
- Email: junior_salzano@hotmail.com

## 🙏 Acknowledgments

- [Mermaid.js](https://mermaid.js.org/) pela excelente biblioteca de diagramas
- [Monaco Editor](https://microsoft.github.io/monaco-editor/) pela experiência de editor
- [Next.js](https://nextjs.org/) pelo framework incrível
- [Vercel](https://vercel.com/) pela plataforma de deployment

---

⭐ **Star este repositório se ele te ajudou!**
