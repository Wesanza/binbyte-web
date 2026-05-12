import { motion } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import { StatusBadge } from '@/components/ui/StatusBadge';
import { FeatureChip } from '@/components/ui/FeatureChip';
import { fadeUp } from '@/lib/animations';
import { cn } from '@/lib/cn';
import type { ProductCardProps } from '@/types';

// ─── Accent colour map ────────────────────────────────────────────────────────

const accentPill: Record<string, string> = {
  blue:   'bg-blue-50   text-blue-600   border border-blue-100',
  teal:   'bg-teal-50   text-teal-600   border border-teal-100',
  purple: 'bg-purple-50 text-purple-600 border border-purple-100',
  slate:  'bg-slate-100 text-slate-600  border border-slate-200',
  amber:  'bg-amber-50  text-amber-600  border border-amber-100',
};

const accentDot: Record<string, string> = {
  blue:   'bg-blue-400',
  teal:   'bg-teal-400',
  purple: 'bg-purple-400',
  slate:  'bg-slate-400',
  amber:  'bg-amber-400',
};

const accentGlow: Record<string, string> = {
  blue:   'from-blue-50/60',
  teal:   'from-teal-50/60',
  purple: 'from-purple-50/60',
  slate:  'from-slate-50/60',
  amber:  'from-amber-50/60',
};

// ─── BB-402: ProductCard ──────────────────────────────────────────────────────

/**
 * BB-402: ProductCard — reusable product card component.
 *
 * highlight=true  → top-row, taller treatment with larger heading and
 *                   a subtle colour-washed gradient at the top of the card.
 * highlight=false → standard bottom-row card.
 *
 * All hover interactions use motion.div whileHover — no CSS-only scale.
 */
export function ProductCard({
  name,
  tagline,
  description,
  features,
  status,
  accentColor,
  highlight,
}: ProductCardProps) {
  const pill  = accentPill[accentColor]  ?? accentPill['blue'];
  const dot   = accentDot[accentColor]   ?? accentDot['blue'];
  const glow  = accentGlow[accentColor]  ?? accentGlow['blue'];

  return (
    <motion.div
      variants={fadeUp}
      whileHover={{ scale: 1.015, y: -2 }}
      transition={{ type: 'spring', stiffness: 280, damping: 22 }}
      className={cn(
        'rounded-4xl bg-white border border-slate-200/60 shadow-sm',
        'hover:border-slate-300 hover:shadow-md transition-colors duration-200',
        'flex flex-col gap-5 overflow-hidden relative',
        highlight ? 'p-8 md:p-10' : 'p-8',
      )}
    >
      {/* Subtle colour wash at card top for highlight cards */}
      {highlight && (
        <div
          className={cn(
            'absolute inset-x-0 top-0 h-32 pointer-events-none',
            `bg-linear-to-b ${glow} to-transparent`,
          )}
          aria-hidden="true"
        />
      )}

      {/* Header row */}
      <div className="relative flex items-start justify-between gap-4">
        <div className="flex flex-col gap-2">
          {/* Accent dot + tagline pill */}
          <div className="flex items-center gap-2">
            <span className={cn('w-2 h-2 rounded-full shrink-0', dot)} aria-hidden="true" />
            <span className={cn('rounded-full px-3 py-1 text-label font-semibold', pill)}>
              {tagline}
            </span>
          </div>

          {/* Product name */}
          <h3
            className={cn(
              'font-display font-medium tracking-tight text-[#0a1b33]',
              highlight ? 'text-[26px] md:text-[28px]' : 'text-[22px]',
            )}
          >
            {name}
          </h3>
        </div>

        <div className="flex items-center gap-2 shrink-0 mt-1">
          <StatusBadge status={status} />
          {/* Arrow icon — decorative affordance */}
          <span className="w-7 h-7 rounded-full border border-slate-200/80 flex items-center justify-center text-slate-300">
            <ArrowUpRight size={13} />
          </span>
        </div>
      </div>

      {/* Description */}
      <p
        className={cn(
          'font-sans text-[#64748b] leading-relaxed relative',
          highlight ? 'text-[14px] max-w-120' : 'text-body-sm',
        )}
      >
        {description}
      </p>

      {/* Feature chips — pushed to card bottom */}
      <div className="flex flex-wrap gap-2 mt-auto pt-2 relative">
        {features.map((f) => (
          <FeatureChip key={f} label={f} />
        ))}
      </div>
    </motion.div>
  );
}
