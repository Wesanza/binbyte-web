/**
 * EPIC 1 — Story 1.3: ProductStatusBadge
 * Specialised badge for product live/dev status
 */
import Badge from "./Badge";

interface ProductStatusBadgeProps {
  status: 'live' | 'In Development' | 'Beta' | 'Deprecated';
  
  className?: string;
}

export default function ProductStatusBadge({ status, className }: ProductStatusBadgeProps) {
  return (
    <Badge variant={status === "live" ? "live" : "dev"} className={className}>
      {status === "live" ? "LIVE" : "IN DEV"}
    </Badge>
  );
}
