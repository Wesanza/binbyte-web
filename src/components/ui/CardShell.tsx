import type { ReactNode } from 'react';
import { cn } from '@/lib/cn';

interface CardShellProps {
  children: ReactNode;
  className?: string;
}

/**
 * BB-104: CardShell — shared rounded-[48px] card wrapper.
 * Exact classes used by every major section (Hero, About, Products, Services, Contact).
 * Never invent your own radius or shadow in section files.
 */
export function CardShell({ children, className }: CardShellProps) {
  return (
    <div
      className={cn(
        'rounded-[48px] bg-white border border-slate-200/50',
        'shadow-[0_40px_100px_-20px_rgba(0,0,0,0.03)]',
        'overflow-hidden',
        className,
      )}
    >
      {children}
    </div>
  );
}
