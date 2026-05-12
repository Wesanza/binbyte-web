import type { ReactNode } from 'react';
import { cn } from '@/lib/cn';

interface MarqueeScrollerProps {
  children: ReactNode;
  /** CSS duration string, e.g. '30s' or '18s'. Default: '30s' */
  duration?: string;
  className?: string;
}

/**
 * BB-205 / BB-504: MarqueeScroller — CSS keyframes infinite scroller.
 * Render the list of items TWICE inside this component for a seamless loop.
 * Pauses on hover. Masked edges via gradient.
 *
 * Used in:
 *   - HeroSection (BB-205)   → logos, duration '30s'
 *   - ServicesSection (BB-504) → tech pills, duration '18s'
 */
export function MarqueeScroller({ children, duration = '30s', className }: MarqueeScrollerProps) {
  return (
    <div
      className={cn('relative overflow-hidden', className)}
      style={{
        maskImage:
          'linear-gradient(to right, transparent 0%, black 8%, black 92%, transparent 100%)',
        WebkitMaskImage:
          'linear-gradient(to right, transparent 0%, black 8%, black 92%, transparent 100%)',
      }}
    >
      <div
        className="animate-marquee flex gap-6 w-max"
        style={{ '--marquee-duration': duration } as React.CSSProperties}
      >
        {/* First copy */}
        <div className="flex gap-6 shrink-0">{children}</div>
        {/* Second copy — seamless loop */}
        <div className="flex gap-6 shrink-0" aria-hidden="true">
          {children}
        </div>
      </div>
    </div>
  );
}
