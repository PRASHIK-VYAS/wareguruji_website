import { cn } from '@/lib/utils';

export type SurfaceVariant = 'light' | 'dark' | 'solid' | 'cream';

/**
 * Unified surface / card primitive, matching the reference design system:
 * - light: flat white card, hairline border, soft diffuse shadow (default card treatment)
 * - dark:  near-black reference panel (active/hero-state card)
 * - solid: Alias of light kept for API compatibility
 * - cream: tinted section card on the page background
 */
const variants: Record<SurfaceVariant, string> = {
  light: 'border border-border bg-white text-ink-900 shadow-card',
  dark: 'border border-ink-900/10 bg-ink-900 text-white shadow-soft',
  solid: 'border border-border bg-white text-ink-900 shadow-card',
  cream: 'border border-border/70 bg-cream-100/60 text-ink-900 shadow-none',
};

export function GlassPanel({
  className,
  children,
  dark,
  variant,
}: {
  className?: string;
  children: React.ReactNode;
  /** @deprecated prefer variant="dark" */
  dark?: boolean;
  variant?: SurfaceVariant;
}) {
  const resolved: SurfaceVariant = variant ?? (dark ? 'dark' : 'light');
  return (
    <div className={cn('rounded-xl', variants[resolved], className)}>{children}</div>
  );
}

/** Alias for design-system naming */
export const Surface = GlassPanel;
