/**
 * EPIC 7 — Story 7.4: Performance Targets
 *
 * Lazy-load Framer Motion with ssr: false to avoid blocking initial JS parse.
 * Use these wrappers instead of importing motion directly in page components.
 *
 * Targets:
 *   LCP  < 2.5s  — no hero image (dot-grid is pure CSS), font preconnect in <head>
 *   CLS  < 0.1   — explicit image dimensions via next/image, font preload
 *   INP  < 200ms — Framer Motion code-split below
 *   TTFB         — Next.js App Router RSC streaming
 */

import dynamic from 'next/dynamic';

/**
 * Lazy-loaded motion div — use wherever animated sections appear.
 * SSR disabled so the animation bundle is NOT included in the initial HTML payload.
 *
 * Example:
 *   import { LazyMotionDiv } from '@/lib/performance';
 *   <LazyMotionDiv
 *     initial={{ opacity: 0, y: 24 }}
 *     animate={{ opacity: 1, y: 0 }}
 *     transition={{ duration: 0.6 }}
 *   >
 *     ...
 *   </LazyMotionDiv>
 */
export const LazyMotionDiv = dynamic(
  () => import('framer-motion').then((mod) => mod.motion.div),
  { ssr: false }
);

export const LazyMotionSection = dynamic(
  () => import('framer-motion').then((mod) => mod.motion.section),
  { ssr: false }
);

export const LazyMotionSpan = dynamic(
  () => import('framer-motion').then((mod) => mod.motion.span),
  { ssr: false }
);

/**
 * LazyAnimatePresence — for exit animations (dropdowns, modals, etc.)
 */
export const LazyAnimatePresence = dynamic(
  () => import('framer-motion').then((mod) => mod.AnimatePresence),
  { ssr: false }
);
