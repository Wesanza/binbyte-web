// import { buildMetadata } from '@/lib/metadata';

import HeroSection            from '@/components/home/HeroSection';
import StatsBar               from '@/components/home/StatsBar';
import LogoMarquee            from '@/components/home/LogoMarquee';
import AboutSection           from '@/components/home/AboutSection';
import DifferentiatorsSection from '@/components/home/DifferentiatorsSection';
import ProductsSection        from '@/components/home/ProductsSection';
import ServicesSection        from '@/components/home/ServicesSection';
import ProcessSection         from '@/components/home/ProcessSection';
import CTASection             from '@/components/home/CTASection';
/**
 * App.tsx — Root component.
 * Renders sections in spec order:
 *   Hero → Stats → About → Products → Services → Contact → Footer
 * All sections wrapped in SectionContainer (except Footer which is full-width).
 */
export default function App() {
  return (
    <>
      {/* ── EPIC 3.1: Hero ─────────────────────────────────────────── */}
      <HeroSection />

      {/* ── EPIC 3.2: Stats bar ────────────────────────────────────── */}
      <StatsBar />

      {/* ── EPIC 3.3: Logo marquee ─────────────────────────────────── */}
      <LogoMarquee />

      {/* ── EPIC 3.4: About / Who We Are ───────────────────────────── */}
      <AboutSection />

      {/* ── EPIC 3.5: Differentiators ──────────────────────────────── */}
      <DifferentiatorsSection />

      {/* ── EPIC 3.6: Products ─────────────────────────────────────── */}
      <ProductsSection />

      {/* ── EPIC 3.7: Services ─────────────────────────────────────── */}
      <ServicesSection />

      {/* ── EPIC 3.8: Process / How We Work ───────────────────────── */}
      <ProcessSection />

      {/* ── EPIC 3.9: CTA ──────────────────────────────────────────── */}
      <CTASection />
    </>
  );
}
