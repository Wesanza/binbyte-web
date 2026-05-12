import { motion } from 'motion/react';
import {
  Layers,
  CreditCard,
  LayoutDashboard,
  Webhook,
  Brain,
  Server,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { SectionContainer } from '@/components/ui/SectionContainer';
import { MarqueeScroller } from '@/components/MarqueeScroller';
import { fadeUp, staggerChildren, inViewProps } from '@/lib/animations';
import { tokens } from '@/lib/tokens';
import { cn } from '@/lib/cn';
import { CAPABILITIES, PROCESS_STEPS, TECH_PILLS } from '@/lib/constants';
import type { CapabilityCard, ProcessStep, TechPill } from '@/types';

// ─── Icon registry ────────────────────────────────────────────────────────────
// Maps the string icon name stored in constants.ts → the actual lucide component.

const ICON_MAP: Record<string, LucideIcon> = {
  Layers,
  CreditCard,
  LayoutDashboard,
  Webhook,
  Brain,
  Server,
};

// ─── BB-502: Capability card ──────────────────────────────────────────────────

function CapCard({ card }: { card: CapabilityCard }) {
  const Icon = ICON_MAP[card.icon] ?? Layers;

  return (
    <motion.div
      variants={fadeUp}
      whileHover={{ scale: 1.02, y: -2 }}
      transition={{ type: 'spring', stiffness: 300, damping: 22 }}
      className={cn(
        tokens.innerCard,
        'p-5 flex flex-col gap-3',
        'hover:border-slate-300 hover:shadow transition-colors duration-200',
      )}
    >
      {/* Icon container */}
      <div className="w-9 h-9 rounded-xl bg-slate-50 border border-slate-200/60 flex items-center justify-center shrink-0">
        <Icon size={16} className="text-[#0a1b33]" strokeWidth={1.75} />
      </div>

      <h3 className="font-display font-medium text-[14px] text-[#0a1b33] leading-snug">
        {card.title}
      </h3>
      <p className={cn(tokens.typography.bodySmall, 'leading-relaxed')}>
        {card.body}
      </p>
    </motion.div>
  );
}

// ─── BB-503: Process step ─────────────────────────────────────────────────────

function StepItem({
  step,
  isLast,
}: {
  step: ProcessStep;
  isLast: boolean;
}) {
  return (
    <motion.div variants={fadeUp} className="flex gap-4">
      {/* Left rail: number badge + connector line */}
      <div className="flex flex-col items-center shrink-0">
        <div className="w-8 h-8 rounded-full bg-[#0a1b33] text-white flex items-center justify-center text-[12px] font-semibold font-sans shrink-0">
          {step.number}
        </div>
        {!isLast && (
          <div className="w-px flex-1 bg-slate-200 mt-2" aria-hidden="true" />
        )}
      </div>

      {/* Right content */}
      <div className={cn('flex flex-col gap-1', isLast ? 'pb-0' : 'pb-7')}>
        <h4 className="font-display font-medium text-[15px] text-[#0a1b33]">
          {step.title}
        </h4>
        <p className={cn(tokens.typography.bodySmall, 'leading-relaxed')}>
          {step.body}
        </p>
      </div>
    </motion.div>
  );
}

// ─── BB-504: Tech pill ────────────────────────────────────────────────────────

function TechPillItem({ pill }: { pill: TechPill }) {
  return (
    <div className="rounded-full bg-white border border-slate-200/60 shadow-sm px-4 py-2 text-[12px] font-semibold text-[#0a1b33] shrink-0 whitespace-nowrap">
      {pill.label}
    </div>
  );
}

// ─── BB-501–BB-504: ServicesSection ──────────────────────────────────────────

/**
 * BB-501: ServicesSection shell — same CardShell aesthetic.
 *         Eyebrow "Services", headline "Bespoke Software Development".
 *
 * BB-502: Left panel — 2×3 capability grid (CapCard × 6).
 * BB-503: Right panel — 5-step vertical process timeline.
 * BB-504: Full-width tech stack MarqueeScroller below the two-panel layout,
 *         reusing the same <MarqueeScroller> as BB-205 at a faster speed (18s).
 */
export function ServicesSection() {
  return (
    <section className="mt-10" id="services">
      <SectionContainer>
        <div className={[tokens.cardShell, 'px-8 md:px-16 py-14'].join(' ')}>

          {/* ── Section header ── */}
          <motion.div
            variants={staggerChildren}
            {...inViewProps}
            className="flex flex-col gap-4 mb-12"
          >
            <motion.p variants={fadeUp} className={tokens.typography.eyebrow}>
              Services
            </motion.p>
            <motion.h2
              variants={fadeUp}
              className="font-display text-[36px] md:text-[44px] font-medium tracking-tight text-[#0a1b33] leading-[1.1]"
            >
              Bespoke Software Development
            </motion.h2>
            <motion.p
              variants={fadeUp}
              className={[tokens.typography.body, 'max-w-[520px]'].join(' ')}
            >
              From a single integration to a full product build — we take
              complete ownership of the problem and deliver production-ready
              systems on time, with SLA-backed support after launch.
            </motion.p>
          </motion.div>

          {/* ── Two-panel layout: capability grid left, timeline right ── */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-16 mb-14">

            {/* BB-502: Capability grid — 2×3 on desktop, 1×6 on mobile */}
            <div>
              <motion.p
                variants={fadeUp}
                {...inViewProps}
                className={[tokens.typography.eyebrow, 'mb-6'].join(' ')}
              >
                What We Build
              </motion.p>

              <motion.div
                variants={staggerChildren}
                {...inViewProps}
                className="grid grid-cols-1 md:grid-cols-2 gap-4"
              >
                {CAPABILITIES.map((cap) => (
                  <CapCard key={cap.title} card={cap} />
                ))}
              </motion.div>
            </div>

            {/* BB-503: Process timeline */}
            <div>
              <motion.p
                variants={fadeUp}
                {...inViewProps}
                className={[tokens.typography.eyebrow, 'mb-6'].join(' ')}
              >
                How We Work
              </motion.p>

              <motion.div
                variants={staggerChildren}
                {...inViewProps}
                className="flex flex-col"
              >
                {PROCESS_STEPS.map((step, i) => (
                  <StepItem
                    key={step.number}
                    step={step}
                    isLast={i === PROCESS_STEPS.length - 1}
                  />
                ))}
              </motion.div>
            </div>
          </div>

          {/* ── BB-504: Tech stack marquee ── */}
          <div>
            <motion.p
              variants={fadeUp}
              {...inViewProps}
              className={[tokens.typography.eyebrow, 'text-center mb-6'].join(' ')}
            >
              Our Stack
            </motion.p>

            <MarqueeScroller duration="18s">
              {TECH_PILLS.map((pill) => (
                <TechPillItem key={pill.label} pill={pill} />
              ))}
            </MarqueeScroller>
          </div>

        </div>
      </SectionContainer>
    </section>
  );
}
