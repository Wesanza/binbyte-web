import { motion } from 'motion/react';
import { ChevronRight } from 'lucide-react';
import { PillButton } from '@/components/ui/PillButton';
import { fadeUp } from '@/lib/animations';
import { NAV_LINKS } from '@/lib/constants';

/**
 * BB-106: Floating pill navbar.
 * Positioned absolute within HeroSection — rendered once at the bottom of the hero card.
 * Uses the fadeUp preset with a 0.4 s delay.
 */
export function Navbar() {
  return (
    <motion.nav
      variants={fadeUp}
      initial="hidden"
      animate="visible"
      transition={{ delay: 0.4 }}
      className={[
        'absolute bottom-10 left-1/2 -translate-x-1/2 z-30',
        'flex items-center gap-1',
        'bg-white/90 backdrop-blur-2xl',
        'px-1.5 py-1.5 rounded-full',
        'shadow-[0_12px_40px_rgba(0,0,0,0.08)]',
        'border border-slate-200/40',
      ].join(' ')}
    >
      {/* Circular logo mark */}
      <div className="w-9 h-9 rounded-full bg-white border border-slate-100 shadow-sm flex items-center justify-center mr-1">
        <span className="text-[#0a1b33] text-[14px]">✦</span>
      </div>

      {/* Text links */}
      {NAV_LINKS.map((link) => (
        <a
          key={link.href}
          href={link.href}
          className="px-4 py-2 text-[12px] font-semibold text-slate-500 hover:text-[#0a1b33] transition-colors rounded-full"
        >
          {link.label}
        </a>
      ))}

      {/* CTA */}
      <PillButton variant="outline" className="ml-1">
        Get in touch
        <ChevronRight size={13} className="text-slate-400" />
      </PillButton>
    </motion.nav>
  );
}
