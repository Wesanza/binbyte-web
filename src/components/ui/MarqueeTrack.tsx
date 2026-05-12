'use client';

interface MarqueeTrackProps {
  children: React.ReactNode;
  direction?: 'left' | 'right';
  speed?: number;
  className?: string;
}

export default function MarqueeTrack({
  children,
  direction = 'left',
  speed = 40,
  className = '',
}: MarqueeTrackProps) {
  return (
    <div className={`overflow-hidden ${className}`}>
      <div
        className="flex gap-12 w-max"
        style={{
          animation: `marquee-${direction} ${speed}s linear infinite`,
        }}
      >
        {children}
        {children}
      </div>
    </div>
  );
}
