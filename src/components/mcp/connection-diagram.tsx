import { BRAND_COLORS } from '@/components/brand/logo'

interface ConnectionDiagramProps {
  labels: { agent: string; server: string; editor: string }
}

/*
 * Node positions follow the logo mark (64 × 64 → 400 × 320): the agent is the
 * left node, the MCP server the bottom vertex and the editor the top-right
 * square, so the two edges draw the brand tick (✓).
 */
const AGENT = { x: 78, y: 160 }
const SERVER = { x: 164, y: 246 }
const EDITOR = { x: 318, y: 92 }
const NODE_RADIUS = 15
const EDITOR_SIZE = 38

// Each edge has pathLength=1, so a dash of 1 hides or reveals the whole stroke.
const DRAW_STYLES = `
.mcp-edge {
  stroke-dasharray: 1;
  stroke-dashoffset: 0;
  animation: mcp-edge-draw 360ms cubic-bezier(0.55, 0, 0.75, 0.6) 250ms backwards;
}
.mcp-edge-second {
  animation-duration: 540ms;
  animation-delay: 610ms;
  animation-timing-function: cubic-bezier(0.2, 0.7, 0.3, 1);
}
@keyframes mcp-edge-draw {
  from { stroke-dashoffset: 1; }
  to { stroke-dashoffset: 0; }
}
@media (prefers-reduced-motion: reduce) {
  .mcp-edge { animation: none; }
}
`

/** The hero illustration: agent → DiagramTik MCP → editor, drawn as the logo's tick. */
export function ConnectionDiagram({ labels }: ConnectionDiagramProps) {
  return (
    <figure className="m-0">
      <svg
        viewBox="0 0 400 320"
        role="img"
        aria-label={`${labels.agent} → ${labels.server} → ${labels.editor}`}
        className="h-auto w-full"
      >
        <style>{DRAW_STYLES}</style>
        <rect
          x="1"
          y="1"
          width="398"
          height="318"
          rx="28"
          fill={BRAND_COLORS.navy}
          stroke={BRAND_COLORS.navyEdge}
          strokeWidth="2"
        />

        {/* Faint tracks keep the shape legible before the edges are drawn. */}
        <path
          d={`M${AGENT.x} ${AGENT.y} L${SERVER.x} ${SERVER.y} L${EDITOR.x} ${EDITOR.y}`}
          fill="none"
          stroke={BRAND_COLORS.navyEdge}
          strokeWidth="18"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          className="mcp-edge"
          pathLength={1}
          d={`M${AGENT.x} ${AGENT.y} L${SERVER.x} ${SERVER.y}`}
          fill="none"
          stroke={BRAND_COLORS.mint}
          strokeWidth="18"
          strokeLinecap="round"
        />
        <path
          className="mcp-edge mcp-edge-second"
          pathLength={1}
          d={`M${SERVER.x} ${SERVER.y} L${EDITOR.x} ${EDITOR.y}`}
          fill="none"
          stroke={BRAND_COLORS.mint}
          strokeWidth="18"
          strokeLinecap="round"
        />

        <circle
          cx={AGENT.x}
          cy={AGENT.y}
          r={NODE_RADIUS}
          fill={BRAND_COLORS.node}
        />
        <circle
          cx={SERVER.x}
          cy={SERVER.y}
          r={NODE_RADIUS}
          fill={BRAND_COLORS.node}
        />
        <rect
          x={EDITOR.x - EDITOR_SIZE / 2}
          y={EDITOR.y - EDITOR_SIZE / 2}
          width={EDITOR_SIZE}
          height={EDITOR_SIZE}
          rx="10"
          fill={BRAND_COLORS.node}
        />

        <g
          fill={BRAND_COLORS.node}
          fontSize="17"
          fontWeight="500"
          className="font-sans"
        >
          <text x={AGENT.x} y={AGENT.y - 32} textAnchor="middle">
            {labels.agent}
          </text>
          <text x={SERVER.x} y={SERVER.y + 44} textAnchor="middle">
            {labels.server}
          </text>
          <text x={EDITOR.x} y={EDITOR.y - 36} textAnchor="middle">
            {labels.editor}
          </text>
        </g>
      </svg>
    </figure>
  )
}
