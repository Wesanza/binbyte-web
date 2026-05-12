/**
 * EPIC 1 — Story 1.3: DotGrid Component
 * Pure CSS dot-grid background pattern. Zero JS, zero images.
 * Renders as absolute overlay — parent must be position: relative.
 */
interface DotGridProps {
  className?: string;
  opacity?:   number;
  size?:      number;  /* grid cell size in px, default 26 */
  color?:     string;  /* dot color, default bb-forest */
}

export default function DotGrid({
  className  = "",
  opacity    = 0.08,
  size       = 26,
  color      = "#417A52",
}: DotGridProps) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 ${className}`}
      style={{
        backgroundImage:  `radial-gradient(circle, ${color} 1px, transparent 1px)`,
        backgroundSize:   `${size}px ${size}px`,
        opacity,
      }}
    />
  );
}
