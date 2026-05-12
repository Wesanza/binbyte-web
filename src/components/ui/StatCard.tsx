/**
 * EPIC 1 — Story 1.3: StatCard Component
 */
interface StatCardProps {
  value:      string;
  label:      string;
  sublabel?:  string;
  className?: string;
}

export default function StatCard({ value, label, sublabel, className = "" }: StatCardProps) {
  return (
    <div className={`flex flex-col gap-1 ${className}`}>
      <span
        className="font-display font-bold text-bb-mint"
        style={{ fontSize: "clamp(28px, 4vw, 44px)", letterSpacing: "-0.025em", lineHeight: 1 }}
      >
        {value}
      </span>
      <span className="font-mono text-xs text-bb-sage-mid leading-snug">{label}</span>
      {sublabel && (
        <span className="font-mono text-[11px] text-bb-dark-border">{sublabel}</span>
      )}
    </div>
  );
}
