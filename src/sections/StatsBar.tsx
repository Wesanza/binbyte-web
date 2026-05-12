import { motion } from 'motion/react';
import { SectionContainer } from '@/components/ui/SectionContainer';
import { fadeUp, staggerChildren, inViewProps } from '@/lib/animations';
import { tokens } from '@/lib/tokens';
import { STATS } from '@/lib/constants';

/**
 * BB-301: StatsBar — five-metric social proof strip.
 *
 * Layout: centered horizontal row, dividers between items on desktop.
 * Numbers: font-display 36px semibold #0a1b33
 * Labels:  font-sans 13px #64748b
 * Animation: staggerChildren on scroll via whileInView, once: true
 */
export function StatsBar() {
  return (
    <section className="mt-10">
      <SectionContainer>
        <div
          className={[
            tokens.cardShell,
            'px-8 md:px-16 py-10',
          ].join(' ')}
        >
          <motion.div
            variants={staggerChildren}
            {...inViewProps}
            className="flex flex-col md:flex-row items-center justify-between gap-8 md:gap-0"
          >
            {STATS.map((stat, i) => (
              <motion.div
                key={stat.label}
                variants={fadeUp}
                className="flex flex-col items-center text-center flex-1 relative"
              >
                {/* Divider — rendered between items, not after the last */}
                {i < STATS.length - 1 && (
                  <span
                    className="hidden md:block absolute right-0 top-1/2 -translate-y-1/2 h-10 w-px bg-slate-200/70"
                    aria-hidden="true"
                  />
                )}

                <span className={tokens.typography.statNumber}>{stat.value}</span>
                <span className={[tokens.typography.bodySmall, 'mt-1.5 max-w-[120px]'].join(' ')}>
                  {stat.label}
                </span>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </SectionContainer>
    </section>
  );
}
