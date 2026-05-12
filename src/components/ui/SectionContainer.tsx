import type { ReactNode } from 'react';
import { cn } from '@/lib/cn';

interface SectionContainerProps {
  children: ReactNode;
  className?: string;
}

/**
 * BB-104: SectionContainer — max-w-[1400px] page-width wrapper.
 * Wrap every section's inner content with this.
 */
export function SectionContainer({ children, className }: SectionContainerProps) {
  return (
    <div className={cn('max-w-[1400px] mx-auto px-8 md:px-16', className)}>
      {children}
    </div>
  );
}
