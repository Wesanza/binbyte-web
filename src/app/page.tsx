/**
 * Home Page — EPIC 3 (Stories 3.1–3.9) + EPIC 7 (Story 7.3)
 *
 * Section order per spec:
 *   HeroSection → StatsBar → LogoMarquee → AboutSection →
 *   DifferentiatorsSection → ProductsSection → ServicesSection →
 *   ProcessSection → TestimonialsSection → CTASection
 *
 * Layout shell (AnnouncementBar, Navbar, Footer) lives in layout.tsx.
 * Each section manages its own padding via section-px / section-py utilities.
 */
import { buildMetadata } from '@/lib/metadata';

import HeroSection            from '@/components/home/HeroSection';
import StatsBar               from '@/components/home/StatsBar';
import LogoMarquee            from '@/components/home/LogoMarquee';
import AboutSection           from '@/components/home/AboutSection';
import DifferentiatorsSection from '@/components/home/DifferentiatorsSection';
import ProductsSection        from '@/components/home/ProductsSection';
import ServicesSection        from '@/components/home/ServicesSection';
import ProcessSection         from '@/components/home/ProcessSection';
import CTASection             from '@/components/home/CTASection';

// ── Page metadata (EPIC 7 — Story 7.3) ────────────────────────────────────
export const metadata = buildMetadata({
  title:       'Building for Africa. Scaling for the World.',
  description: 'BinByte Engineering designs and ships production-grade software platforms for businesses across Africa and beyond — built for the way African markets actually operate.',
  path:        '/',
  keywords: [
    'SaaS development Kenya',
    'software development Nairobi',
    'African tech studio',
    'custom software Africa',
    'fintech development Kenya',
    'M-PESA integration developer',
  ],
});

export default function HomePage() {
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