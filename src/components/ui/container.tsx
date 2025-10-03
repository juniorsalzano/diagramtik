import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "@/lib/utils"

const containerVariants = cva(
  "w-full", // Base: largura total
  {
    variants: {
      // Tamanhos máximos
      size: {
        sm: "max-w-screen-sm", // 640px
        md: "max-w-screen-md", // 768px
        lg: "max-w-screen-lg", // 1024px
        xl: "max-w-screen-xl", // 1280px
        "2xl": "max-w-screen-2xl", // 1536px
        full: "max-w-full", // sem limite
        none: "", // sem max-width
      },
      // Padding interno
      padding: {
        none: "p-0",
        sm: "p-2 sm:p-4",
        md: "p-4 sm:p-6",
        lg: "p-6 sm:p-8",
        xl: "p-8 sm:p-12",
      },
      // Centralização
      center: {
        true: "mx-auto",
        false: "",
      },
      // Direção do layout
      direction: {
        row: "flex flex-row",
        col: "flex flex-col",
        grid: "grid",
        block: "block",
      },
      // Alinhamento (quando flex)
      align: {
        start: "items-start",
        center: "items-center",
        end: "items-end",
        stretch: "items-stretch",
      },
      // Justificação (quando flex)
      justify: {
        start: "justify-start",
        center: "justify-center",
        end: "justify-end",
        between: "justify-between",
        around: "justify-around",
        evenly: "justify-evenly",
      },
      // Gap entre elementos
      gap: {
        none: "gap-0",
        sm: "gap-2",
        md: "gap-4",
        lg: "gap-6",
        xl: "gap-8",
      },
    },
    defaultVariants: {
      size: "xl",
      padding: "md",
      center: true,
      direction: "block",
      align: "start",
      justify: "start",
      gap: "none",
    },
  }
)

export interface ContainerProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof containerVariants> {
  as?: React.ElementType
}

const Container = React.forwardRef<HTMLDivElement, ContainerProps>(
  ({ 
    className, 
    size, 
    padding, 
    center, 
    direction, 
    align, 
    justify, 
    gap, 
    as: Comp = "div",
    ...props 
  }, ref) => {
    return (
      <Comp
        className={cn(
          containerVariants({ 
            size, 
            padding, 
            center, 
            direction, 
            align, 
            justify, 
            gap, 
            className 
          })
        )}
        ref={ref}
        {...props}
      />
    )
  }
)
Container.displayName = "Container"

export { Container, containerVariants }