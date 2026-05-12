import { cn } from '@/lib/cn';

interface FeatureChipProps {
  label: string;
  className?: string;
}

/**
 * BB-402: FeatureChip — small rounded-full feature tag.
 * Used in product cards to render features instead of bullet lists.
 */
export function FeatureChip({ label, className }: FeatureChipProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center rounded-full',
        'bg-slate-50 border border-slate-200/60',
        'px-3 py-1 text-[11px] font-medium text-[#64748b]',
        className,
      )}
    >
      {label}
    </span>
  );
}
