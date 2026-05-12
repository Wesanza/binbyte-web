import type { Variants } from 'motion/react';

/**
 * BB-105: Shared motion variants.
 * ALL section files import from here — no one-off motion configs in section files.
 */

/** Fade in + slide up 16 px, 0.6 s ease */
export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 16 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.25, 0.1, 0.25, 1] },
  },
};

/** Opacity only */
export const fadeIn: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { duration: 0.6, ease: 'easeOut' },
  },
};

/** Parent variant — staggers children by 0.1 s */
export const staggerChildren: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.1,
    },
  },
};

/**
 * Shared whileInView props.
 * Spread onto motion containers that should animate on scroll.
 * Fires once; does not re-trigger on scroll up (once: true).
 */
export const inViewProps = {
  initial: 'hidden',
  whileInView: 'visible',
  viewport: { once: true, margin: '-80px' },
} as const;
