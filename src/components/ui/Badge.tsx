/**
 * EPIC 1 — Story 1.3: Badge Component
 */
type BadgeVariant = "live" | "dev" | "new" | "amber" | "default" | "outline";

interface BadgeProps {
  variant?:  BadgeVariant;
  dot?:      boolean;
  children:  React.ReactNode;
  className?: string;
}

const VARIANTS: Record<BadgeVariant, string> = {
  live:    "bg-bb-forest/20 text-bb-fern border border-bb-forest/40",
  dev:     "bg-bb-charcoal/40 text-bb-sage-mid border border-bb-dark-border",
  new:     "bg-bb-amber/15 text-bb-amber border border-bb-amber/30",
  amber:   "bg-bb-amber/15 text-bb-amber border border-bb-amber/30",
  default: "bg-bb-dark-surface text-bb-sage-mid border border-bb-dark-border",
  outline: "bg-transparent text-bb-sage-mid border border-bb-dark-border",
};

const DOT_COLORS: Record<BadgeVariant, string> = {
  live:    "bg-bb-fern animate-pulse-dot",
  dev:     "bg-bb-sage-mid",
  new:     "bg-bb-amber animate-pulse-dot",
  amber:   "bg-bb-amber",
  default: "bg-bb-dark-border",
  outline: "bg-bb-dark-border",
};

export default function Badge({ variant = "default", dot, children, className = "" }: BadgeProps) {
  const showDot = dot ?? (variant === "live" || variant === "dev");
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 font-mono text-label font-medium leading-none ${VARIANTS[variant]} ${className}`}
    >
      {showDot && (
        <span className={`h-1.5 w-1.5 shrink-0 rounded-full ${DOT_COLORS[variant]}`} />
      )}
      {children}
    </span>
  );
}
