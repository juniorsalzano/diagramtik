import { Container } from "@/components/ui/container"

/**
 * EXEMPLOS DE USO DO CONTAINER COMPONENT
 * 
 * Este arquivo mostra como usar o Container em diferentes cenários
 */

export function ExemplosContainer() {
  return (
    <div className="space-y-8">
      
      {/* 1. Container básico centralizado */}
      <Container>
        <h2>Container Básico</h2>
        <p>Centralizado, max-width xl, padding médio</p>
      </Container>

      {/* 2. Layout em duas colunas */}
      <Container 
        direction="row" 
        gap="lg" 
        align="center"
        className="min-h-[200px]"
      >
        <div className="flex-1 bg-muted p-4 rounded">
          <h3>Coluna Esquerda</h3>
          <p>Conteúdo da esquerda</p>
        </div>
        <div className="flex-1 bg-muted p-4 rounded">
          <h3>Coluna Direita</h3>
          <p>Conteúdo da direita</p>
        </div>
      </Container>

      {/* 3. Header com elementos nas pontas */}
      <Container 
        direction="row" 
        justify="between" 
        align="center"
        padding="md"
        className="bg-card border-b"
      >
        <div className="flex items-center gap-2">
          <h1 className="text-xl font-bold">Logo</h1>
        </div>
        <div className="flex items-center gap-2">
          <button className="px-4 py-2 bg-primary text-primary-foreground rounded">
            Botão
          </button>
        </div>
      </Container>

      {/* 4. Grid de cards */}
      <Container 
        direction="grid" 
        gap="md"
        className="grid-cols-1 md:grid-cols-2 lg:grid-cols-3"
      >
        {[1, 2, 3, 4, 5, 6].map((item) => (
          <div key={item} className="bg-card p-4 rounded border">
            <h3>Card {item}</h3>
            <p>Conteúdo do card</p>
          </div>
        ))}
      </Container>

      {/* 5. Seção de conteúdo vertical */}
      <Container 
        direction="col" 
        gap="lg" 
        align="center"
        size="md"
        className="text-center"
      >
        <h2 className="text-3xl font-bold">Título da Seção</h2>
        <p className="text-muted-foreground max-w-2xl">
          Descrição da seção com texto centralizado e largura limitada
        </p>
        <button className="px-6 py-3 bg-primary text-primary-foreground rounded-lg">
          Call to Action
        </button>
      </Container>

      {/* 6. Container sem padding para backgrounds */}
      <Container padding="none" className="bg-gradient-to-r from-primary to-secondary">
        <Container padding="xl">
          <h2 className="text-primary-foreground text-2xl font-bold">
            Container com Background
          </h2>
          <p className="text-primary-foreground/80">
            Container externo sem padding + interno com padding
          </p>
        </Container>
      </Container>

      {/* 7. Layout responsivo flexível */}
      <Container 
        direction="col" 
        gap="md"
        className="md:flex-row md:items-center"
      >
        <div className="flex-1">
          <h3>Responsivo</h3>
          <p>Coluna no mobile, linha no desktop</p>
        </div>
        <div className="flex-shrink-0">
          <button className="w-full md:w-auto px-4 py-2 bg-secondary text-secondary-foreground rounded">
            Botão Responsivo
          </button>
        </div>
      </Container>

    </div>
  )
}

/**
 * VARIANTES DISPONÍVEIS:
 * 
 * size: "sm" | "md" | "lg" | "xl" | "2xl" | "full" | "none"
 * padding: "none" | "sm" | "md" | "lg" | "xl"
 * center: true | false
 * direction: "row" | "col" | "grid" | "block"
 * align: "start" | "center" | "end" | "stretch"
 * justify: "start" | "center" | "end" | "between" | "around" | "evenly"
 * gap: "none" | "sm" | "md" | "lg" | "xl"
 * 
 */