/**
 * EPIC 1 — Story 1.3: SectionLabel / Eyebrow component
 */
interface SectionLabelProps {
  children:   React.ReactNode;
  className?: string;
  as?:        "p" | "span" | "div";
}

export default function SectionLabel({
  children,
  className = "",
  as: Tag   = "p",
}: SectionLabelProps) {
  return <Tag className={`label-eyebrow mb-4 ${className}`}>{children}</Tag>;
}
