import { motion } from 'motion/react';
import { SectionContainer } from '@/components/ui/SectionContainer';
import { fadeUp, staggerChildren, inViewProps } from '@/lib/animations';
import { tokens } from '@/lib/tokens';
import { DIFFERENTIATORS } from '@/lib/constants';
import type { DifferentiatorCard } from '@/types';

// ─── BB-304: Single differentiator card ──────────────────────────────────────

function DiffCard({ card }: { card: DifferentiatorCard }) {
  return (
    <motion.div
      variants={fadeUp}
      whileHover={{ scale: 1.02 }}
      transition={{ type: 'spring', stiffness: 320, damping: 22 }}
      className={[
        tokens.innerCard,
        'p-6 flex flex-col gap-3',
        'hover:border-slate-300 hover:shadow transition-colors duration-200',
      ].join(' ')}
    >
      {/* Accent dot */}
      <span className="w-2 h-2 rounded-full bg-[#0a1b33] opacity-30" aria-hidden="true" />

      <h3 className="font-display font-medium text-[15px] text-[#0a1b33] leading-snug">
        {card.title}
      </h3>
      <p className={[tokens.typography.bodySmall, 'leading-relaxed'].join(' ')}>
        {card.body}
      </p>
    </motion.div>
  );
}

// ─── BB-302–BB-304: About section ────────────────────────────────────────────

/**
 * BB-302: AboutSection — same card shell as Hero.
 * BB-303: Left column — "Who We Are" editorial copy with fadeUp on scroll.
 * BB-304: Right column — 2×2 differentiator grid, staggered on scroll.
 *
 * Two-column layout on desktop (md:grid-cols-2), stacked on mobile.
 */
export function AboutSection() {
  return (
    <section className="mt-10" id="about">
      <SectionContainer>
        {/* BB-302: Card shell */}
        <div className={[tokens.cardShell, 'px-8 md:px-16 py-14'].join(' ')}>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-16 items-start">

            {/* BB-303: Editorial copy — left column */}
            <motion.div
              variants={staggerChildren}
              {...inViewProps}
              className="flex flex-col gap-5"
            >
              {/* Eyebrow */}
              <motion.p variants={fadeUp} className={tokens.typography.eyebrow}>
                About
              </motion.p>

              {/* Heading */}
              <motion.h2
                variants={fadeUp}
                className="font-display text-[36px] md:text-[44px] font-medium tracking-tight text-[#0a1b33] leading-[1.1]"
              >
                Who We Are
              </motion.h2>

              {/* Body copy */}
              <motion.p
                variants={fadeUp}
                className={[tokens.typography.body, 'max-w-[480px]'].join(' ')}
              >
                BinByte Engineering is a Nairobi-based software studio that
                builds production-grade SaaS for African businesses. We've
                spent four years shipping systems that survive the realities
                of African infrastructure — unreliable connectivity, mobile
                money payment rails, and last-mile user behaviour.
              </motion.p>

              <motion.p
                variants={fadeUp}
                className={[tokens.typography.body, 'max-w-[480px]'].join(' ')}
              >
                We own everything from the database schema to the user
                interface — one team, one quality standard. Our platforms
                run on Kubernetes with 99.9%+ uptime SLAs, and we integrate
                M-PESA, Africa's Talking, and local compliance requirements
                natively, not as afterthoughts.
              </motion.p>

              <motion.p
                variants={fadeUp}
                className={[tokens.typography.body, 'max-w-[480px]'].join(' ')}
              >
                Whether you're a startup that needs a first product or an
                enterprise with a legacy system to replace, we build
                software that scales from day one.
              </motion.p>
            </motion.div>

            {/* BB-304: Differentiators grid — right column */}
            <motion.div
              variants={staggerChildren}
              {...inViewProps}
              className="grid grid-cols-1 md:grid-cols-2 gap-4"
            >
              {DIFFERENTIATORS.map((card) => (
                <DiffCard key={card.title} card={card} />
              ))}
            </motion.div>

          </div>
        </div>
      </SectionContainer>
    </section>
  );
}
