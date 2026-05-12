/**
 * BB-103: Brand color & design tokens.
 * All components must reference these — no one-off hex values in section files.
 */

export const tokens = {
  color: {
    primaryDark: '#0a1b33',
    primaryText: '#0a152d',
    mutedText:   '#64748b',
    surface:     '#ffffff',
    border:      'rgba(148,163,184,0.6)', // slate-200/60
  },

  /** Shared card shell classes — exact string used across every section */
  cardShell:
    'rounded-[48px] bg-white border border-slate-200/50 shadow-[0_40px_100px_-20px_rgba(0,0,0,0.03)]',

  /** Inner card variant used for differentiator / capability sub-cards */
  innerCard:
    'rounded-[24px] bg-white border border-slate-200/60 shadow-sm',

  /** Product card variant */
  productCard:
    'rounded-[32px] bg-white border border-slate-200/60 shadow-sm p-8 hover:border-slate-300 hover:shadow-md transition-all',

  typography: {
    eyebrow: 'text-[11px] font-semibold tracking-widest text-[#64748b] uppercase',
    headingLg: 'font-display text-[42px] md:text-[56px] font-medium tracking-tight text-[#0a1b33]',
    headingMd: 'font-display text-[32px] md:text-[40px] font-medium tracking-tight text-[#0a1b33]',
    body: 'font-sans text-[14px] md:text-[15px] text-[#64748b] leading-relaxed',
    bodySmall: 'font-sans text-[13px] text-[#64748b]',
    statNumber: 'font-display text-[36px] font-semibold text-[#0a1b33]',
  },
} as const;
