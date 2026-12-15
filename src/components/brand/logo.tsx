import { cn } from '@/lib/utils';

/**
 * DiagramTik brand mark: a three-node flowchart whose edges draw a tick (✓).
 * Keep in sync with `src/app/icon.svg` and `public/logo.svg`.
 */
export const BRAND_COLORS = {
  navy: '#14213D',
  navyEdge: '#2B3D66',
  mint: '#2EE6A6',
  node: '#FFFFFF',
} as const;

interface LogoMarkProps {
  className?: string;
  title?: string;
}

export function LogoMark({ className, title }: LogoMarkProps) {
  return (
    <svg
      viewBox="0 0 64 64"
      className={className}
      role={title ? 'img' : undefined}
      aria-hidden={title ? undefined : true}
      aria-label={title}
    >
      <rect x="0.75" y="0.75" width="62.5" height="62.5" rx="15" fill={BRAND_COLORS.navy} stroke={BRAND_COLORS.navyEdge} strokeWidth="1.5" />
      <path d="M15 31 L27 43 L46 21" fill="none" stroke={BRAND_COLORS.mint} strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="15" cy="31" r="5" fill={BRAND_COLORS.node} />
      <circle cx="27" cy="43" r="5" fill={BRAND_COLORS.node} />
      <rect x="40" y="14" width="13" height="13" rx="3.5" fill={BRAND_COLORS.node} />
    </svg>
  );
}

interface LogoProps {
  className?: string;
  /** Text shown after the mark; the product name by default. */
  label?: string;
}

export function Logo({ className, label = 'DiagramTik' }: LogoProps) {
  return (
    <span className={cn('inline-flex items-center gap-2.5', className)}>
      <LogoMark className="h-8 w-8 shrink-0" />
      <span className="text-lg font-semibold tracking-[-0.01em] text-foreground">{label}</span>
    </span>
  );
}
