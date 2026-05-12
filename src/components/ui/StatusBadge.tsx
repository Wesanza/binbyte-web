import { cn } from '@/lib/cn';

interface StatusBadgeProps {
  status: 'Live' | 'In Development';
  className?: string;
}

/**
 * BB-402: StatusBadge — Live / In Development pill badge.
 * Live → green · In Development → amber
 */
export function StatusBadge({ status, className }: StatusBadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center rounded-full px-3 py-1',
        'text-[11px] font-semibold',
        status === 'Live'
          ? 'bg-green-50 text-green-700 border border-green-200/60'
          : 'bg-amber-50 text-amber-700 border border-amber-200/60',
        className,
      )}
    >
      {status === 'Live' && (
        <span className="mr-1.5 inline-block w-1.5 h-1.5 rounded-full bg-green-500" />
      )}
      {status}
    </span>
  );
}
