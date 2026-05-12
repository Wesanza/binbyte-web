import { motion } from 'motion/react';
import type { ReactNode } from 'react';
import { cn } from '@/lib/cn';

interface PillButtonProps {
  variant?: 'dark' | 'outline';
  children: ReactNode;
  onClick?: () => void;
  type?: 'button' | 'submit' | 'reset';
  disabled?: boolean;
  className?: string;
  fullWidth?: boolean;
}

/**
 * BB-104: PillButton — rounded-full motion.button.
 * Used by every section — never use a raw <button> in section files.
 *
 * Variants:
 *   dark    → bg-[#0a152d] white text  (primary CTA)
 *   outline → white bg, slate border, shadow-sm  (secondary CTA)
 */
export function PillButton({
  variant = 'dark',
  children,
  onClick,
  type = 'button',
  disabled = false,
  className,
  fullWidth = false,
}: PillButtonProps) {
  return (
    <motion.button
      type={type}
      onClick={onClick}
      disabled={disabled}
      whileHover={{ scale: disabled ? 1 : 1.02 }}
      whileTap={{ scale: disabled ? 1 : 0.98 }}
      transition={{ type: 'spring', stiffness: 400, damping: 20 }}
      className={cn(
        // Base
        'inline-flex items-center justify-center gap-2 rounded-full px-5 py-2.5',
        'font-sans text-[13px] font-semibold transition-colors duration-200',
        'cursor-pointer select-none disabled:cursor-not-allowed disabled:opacity-50',
        fullWidth && 'w-full',

        // Variants
        variant === 'dark' && [
          'bg-[#0a152d] text-white',
          'hover:bg-[#162540]',
        ],
        variant === 'outline' && [
          'bg-white text-[#0a152d]',
          'border border-slate-200/80 shadow-sm',
          'hover:border-slate-300 hover:shadow',
        ],

        className,
      )}
    >
      {children}
    </motion.button>
  );
}
