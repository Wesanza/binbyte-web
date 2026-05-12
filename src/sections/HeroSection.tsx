import { motion } from 'motion/react';
import { Navbar } from '@/components/Navbar';
import { MarqueeScroller } from '@/components/MarqueeScroller';
import { PillButton } from '@/components/ui/PillButton';
import { fadeUp, staggerChildren } from '@/lib/animations';
import { TECH_LOGOS } from '@/lib/constants';
import type { LogoItem } from '@/types';

// ─── BB-205: Individual logo card ────────────────────────────────────────────

function LogoCard({ logo }: { logo: LogoItem }) {
  return (
    <div
      className={[
        'group relative h-24 w-40 shrink-0',
        'flex items-center justify-center',
        'rounded-full bg-white border border-slate-200/60 shadow-sm',
        'hover:border-slate-300 transition-all overflow-hidden cursor-default',
      ].join(' ')}
    >
      {/* Gradient hover overlay */}
      <div
        className={[
          'absolute inset-0 scale-150 opacity-0',
          'group-hover:scale-100 group-hover:opacity-100',
          'transition-all duration-500',
          `bg-gradient-to-br ${logo.hoverGradient}`,
        ].join(' ')}
      />

      {/* Logo label — text fallback until SVG assets are dropped in */}
      <span
        className={[
          'relative z-10 font-sans text-[12px] font-semibold text-[#64748b]',
          'group-hover:text-white transition-colors duration-300',
        ].join(' ')}
      >
        {logo.name}
      </span>
    </div>
  );
}

// ─── BB-205: Marquee logo row ─────────────────────────────────────────────────

function LogoMarquee() {
  return (
    <div className="mt-10 pb-4">
      <p className="text-center text-[10px] font-semibold tracking-widest text-slate-400 uppercase mb-6">
        Technologies &amp; Partners
      </p>
      <MarqueeScroller duration="32s">
        {TECH_LOGOS.map((logo) => (
          <LogoCard key={logo.id} logo={logo} />
        ))}
      </MarqueeScroller>
    </div>
  );
}

// ─── BB-201–BB-204: Main hero section ────────────────────────────────────────

/**
 * BB-201–BB-205: HeroSection
 *
 * BB-201: Outer hero card shell — rounded-[48px], 600px height
 * BB-202: Video background layer — absolute inset-0, autoPlay loop muted
 * BB-203: Hero text — eyebrow, headline, subheadline with fadeUp stagger
 * BB-204: CTAs — "See Our Products" (dark) + "Work With Us" (outline)
 * BB-205: MarqueeScroller with logo cards below the card
 *
 * Navbar (BB-106) is rendered inside the hero card at absolute bottom-10.
 */
export function HeroSection() {
  const videoUrl = import.meta.env.VITE_VIDEO_URL as string | undefined;

  return (
    <section className="mt-10">
      {/* BB-201: Hero container */}
      <div
        className={[
          'relative w-full max-w-[1400px] mx-auto',
          'rounded-[48px] bg-white',
          'border border-slate-200/50',
          'shadow-[0_40px_100px_-20px_rgba(0,0,0,0.03)]',
          'overflow-hidden h-[600px] flex flex-col',
        ].join(' ')}
      >
        {/* BB-202: Video background layer */}
        <div className="absolute inset-0 pointer-events-none z-0 overflow-hidden select-none">
          {videoUrl ? (
            <video
              src={videoUrl}
              autoPlay
              loop
              muted
              playsInline
              className="w-full h-full object-cover scale-105 transition-transform duration-1000"
            />
          ) : (
            /* Fallback decorative gradient when VITE_VIDEO_URL is not set */
            <div
              className="w-full h-full"
              style={{
                background: [
                  'radial-gradient(ellipse 80% 60% at 65% 35%, rgba(14,165,233,0.08) 0%, transparent 60%)',
                  'radial-gradient(ellipse 50% 50% at 15% 85%, rgba(99,102,241,0.07) 0%, transparent 55%)',
                  'radial-gradient(ellipse 40% 40% at 85% 80%, rgba(16,185,129,0.05) 0%, transparent 50%)',
                  'linear-gradient(160deg, #f8fafc 0%, #f1f5f9 100%)',
                ].join(', '),
              }}
            />
          )}
        </div>

        {/* BB-203: Hero text content */}
        <motion.div
          variants={staggerChildren}
          initial="hidden"
          animate="visible"
          className="z-20 flex-1 px-8 md:px-16 pt-12 md:pt-16 flex flex-col items-start"
        >
          {/* Eyebrow label */}
          <motion.p
            variants={fadeUp}
            className="text-[11px] font-semibold tracking-widest text-[#64748b] uppercase mb-5"
          >
            Building for Africa. Scaling for the World.
          </motion.p>

          {/* Headline */}
          <motion.h1
            variants={fadeUp}
            className="font-display text-[42px] md:text-[56px] font-medium tracking-tight text-[#0a1b33] max-w-[680px] leading-[1.1]"
          >
            We Build SaaS That Actually Works for African Businesses.
          </motion.h1>

          {/* Subheadline */}
          <motion.p
            variants={fadeUp}
            className="font-sans text-[14px] md:text-[15px] text-[#64748b] max-w-[580px] leading-relaxed mt-6"
          >
            BinByte Engineering designs and ships production-grade software for
            African markets — with native M-PESA, Africa's Talking, and
            local-compliance integrations built in from day one. No adapters.
            No workarounds. Just software that works.
          </motion.p>

          {/* BB-204: Hero CTAs */}
          <motion.div variants={fadeUp} className="mt-8 flex gap-3 flex-wrap">
            <PillButton variant="dark">See Our Products</PillButton>
            <PillButton variant="outline">Work With Us</PillButton>
          </motion.div>
        </motion.div>

        {/* BB-106: Floating pill navbar — rendered inside hero card */}
        <Navbar />
      </div>

      {/* BB-205: Marquee logo scroller — sits directly below the hero card */}
      <LogoMarquee />
    </section>
  );
}
