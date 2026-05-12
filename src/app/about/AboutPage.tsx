/* eslint-disable react-hooks/refs */
"use client";

import { useRef, useEffect, useState } from "react";
import Link from "next/link";
import { DIFFERENTIATORS } from "@/lib/constants";
import SectionLabel from "@/components/ui/SectionLabel";
// import CTASection             from '@/components/home/CTASection';

function IconWrench() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/>
    </svg>
  );
}

function IconGlobe() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <circle cx="12" cy="12" r="10"/>
      <path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"/>
      <path d="M2 12h20"/>
    </svg>
  );
}

function IconFlask() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M9 3h6v7.5l3.5 6.1A2 2 0 0 1 16.8 20H7.2a2 2 0 0 1-1.7-3.4L9 10.5V3z"/>
      <path d="M6.9 14h10.2"/>
    </svg>
  );
}

function IconHandshake() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M11 17a4 4 0 0 0 4-4V7l-2-2H9L7 7v6a4 4 0 0 0 4 4z"/>
      <path d="M7 7 4.5 9.5a2.5 2.5 0 0 0 0 3.5L7 15.5"/>
      <path d="M17 7l2.5 2.5a2.5 2.5 0 0 1 0 3.5L17 15.5"/>
      <path d="M9 17v2a2 2 0 0 0 4 0v-2"/>
    </svg>
  );
}

const VALUES = [
  {
    Icon: IconWrench,
    title: "We Ship What We Promise",
    desc: "Delivery is not a feature. When we scope a project, we deliver it — on time and to spec. Our reputation depends on it and we treat it that way.",
  },
  {
    Icon: IconGlobe,
    title: "Africa-First Thinking",
    desc: "We don't port international solutions to African markets. We build from first principles for the infrastructure, connectivity, and business realities of doing business here.",
  },
  {
    Icon: IconFlask,
    title: "Engineering Rigour",
    desc: "Tests, documentation, code reviews, and proper architecture — not as box-ticking, but because we've seen what happens to systems that skip them at scale.",
  },
  {
    Icon: IconHandshake,
    title: "Long-Term Partnerships",
    desc: "We don't disappear after launch. The best client relationships we have are ones where we're still iterating together years later — that's the kind we seek.",
  },
];

const TIMELINE = [
  { year: "2020", event: "BinByte Engineering founded in Nairobi" },
  { year: "2021", event: "First production SaaS platform deployed for East African client" },
  { year: "2022", event: "Trato v1 launched — first multi-tenant POS platform for Kenyan SMBs" },
  { year: "2023", event: "ByteReach and ByteWear launched. M-PESA Daraja integrations across 3 platforms" },
  { year: "2024", event: "OneTech Computers KE shipped. Trato v2 with KYC, Dev Portal, and Carrier Marketplace" },
  { year: "2025", event: "15+ production systems shipped. Marketing & Growth services launched" },
  { year: "2026", event: "JobPilot in development. Expanding external client partnerships" },
];

const STATS = [
  { num: "15+",   label: "Production Systems" },
  { num: "6+",    label: "Years in Operation"  },
  { num: "3+",    label: "M-PESA Integrations" },
  { num: "99.9%", label: "Uptime SLA"          },
];

function useFadeIn(threshold = 0.15) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [threshold]);
  return { ref, visible };
}

const fadeClass = (visible: boolean) =>
  `transition-all duration-700 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`;

const DOT_BG = {
  backgroundImage: "radial-gradient(circle, #417A52 1px, transparent 1px)",
  backgroundSize: "20px 20px",
  opacity: 0.05,
} as React.CSSProperties;

export default function AboutPage() {
  const heroFade     = useFadeIn(0.1);
  const whoFade      = useFadeIn();
  const diffFade     = useFadeIn();
  const valuesFade   = useFadeIn();
  const timelineFade = useFadeIn();
//   const ctaFade      = useFadeIn();

  return (
    <div className="relative overflow-hidden bg-background">
      <div className="relative z-10 mx-auto max-w-7xl ">

        {/* ── Hero — open layout, no card ── */}
        <section className="pt-24 pb-12" ref={heroFade.ref}>
          <div className={fadeClass(heroFade.visible)}>

            <SectionLabel>About BinByte Engineering</SectionLabel>

            <h1
              className="mt-5 mb-6 font-display font-bold text-bb-dark-bg leading-none"
              style={{ fontSize: "clamp(40px, 6vw, 82px)", letterSpacing: "-0.04em", maxWidth: "18ch" }}
            >
              Engineers Who Care About
              <span className="text-bb-forest"> What We Ship.</span>
            </h1>

            <p className=" text-bb-charcoal text-sm leading-relaxed max-w-xl mb-10">
              BinByte Engineering is a software product studio based in Nairobi, Kenya. We build
              production-grade SaaS platforms, fintech infrastructure, and digital marketing solutions
              for African businesses — and we run our own products on the same stack we build for clients.
            </p>

            {/* CTAs */}
            <div className="flex flex-wrap items-center gap-5 mb-16">
              <Link
                href="/contact"
                className="inline-flex items-center justify-center bg-bb-dark-bg text-bb-mint  text-sm font-medium tracking-wider uppercase px-7 py-3.5 rounded-full hover:bg-bb-deep-forest transition-colors"
              >
                Work With Us →
              </Link>
              <Link
                href="/products"
                className="inline-flex items-center gap-2  text-sm font-semibold tracking-wide"
                style={{ color: "var(--bb-forest)", textDecoration: "underline", textUnderlineOffset: "4px" }}
              >
                SEE OUR PRODUCTS
                <span
                  className="flex h-6 w-6 items-center justify-center rounded-full"
                  style={{ backgroundColor: "var(--bb-forest)", color: "var(--bb-mint)" }}
                >
                  <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
                    <path d="M2 5h6M5 2l3 3-3 3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </span>
              </Link>
            </div>

            {/* Tagline */}
            <p
              className=" text-xs tracking-widest uppercase mb-14"
              style={{ color: "var(--bb-forest)", opacity: 0.55 }}
            >
              Building for African businesses since 2020 · Nairobi, Kenya
            </p>

            {/* Stats — large, open, no card */}
            <div className="grid grid-cols-2 gap-x-8 gap-y-10 sm:grid-cols-4">
              {STATS.map((s) => (
                <div key={s.label}>
                  <div
                    className="font-display font-bold text-bb-dark-bg leading-none"
                    style={{ fontSize: "clamp(40px, 5vw, 72px)", letterSpacing: "-0.04em" }}
                  >
                    {s.num}
                  </div>
                  <div
                    className=" text-label tracking-widest uppercase mt-2"
                    style={{ color: "var(--bb-forest)", opacity: 0.6 }}
                  >
                    {s.label}
                  </div>
                </div>
              ))}
            </div>

          </div>
        </section>

        {/* ── Who we are — split: copy left, pull-quote right ── */}
        <section className="pb-10" ref={whoFade.ref}>
          <div
            className={`grid grid-cols-1 lg:grid-cols-[1.1fr_0.9fr] rounded-2xl overflow-hidden border border-bb-dark-border ${fadeClass(whoFade.visible)}`}
          >
            <div className="bg-bb-mint px-10 py-12 flex flex-col justify-between">
              <div>
                <SectionLabel>Who We Are</SectionLabel>
                <h2
                  className="mt-4 mb-5 font-display font-bold text-bb-dark-bg leading-[1.1]"
                  style={{ fontSize: "clamp(26px, 3vw, 42px)", letterSpacing: "-0.025em" }}
                >
                  Not a Traditional Agency.{" "}
                  <span className="text-bb-forest">A Studio That Understands Africa.</span>
                </h2>
                <div className="space-y-4  text-bb-charcoal text-sm leading-relaxed">
                  <p>
                    BinByte Engineering is a software product studio focused on building SaaS
                    platforms for African businesses. We don&apos;t just write code — we understand
                    the infrastructure, payment systems, and operational realities of doing
                    business in Africa, and we build around them.
                  </p>
                  <p>
                    Our products are live. Our systems handle real transactions. Our work spans
                    fintech, business management, retail, and workforce tools — all built from
                    the ground up for markets that deserve better software.
                  </p>
                </div>
              </div>
              <Link
                href="/products"
                className="mt-8 self-start  text-sm font-medium tracking-wider uppercase text-bb-forest border-b border-bb-forest/40 pb-0.5 hover:text-bb-deep-forest hover:border-bb-deep-forest transition-colors"
              >
                See Our Products →
              </Link>
            </div>

            <div className="bg-bb-dark-surface px-10 py-12 relative overflow-hidden flex items-center">
              <div className="absolute inset-0 pointer-events-none" style={DOT_BG} />
              <div className="relative z-10 w-full">
                <div
                  className=" font-bold text-bb-forest/30 select-none mb-4"
                  style={{ fontSize: "80px", lineHeight: "1" }}
                >
                  &ldquo;
                </div>
                <blockquote
                  className=" italic text-bb-mint leading-relaxed mb-6"
                  style={{ fontSize: "clamp(16px, 1.6vw, 22px)" }}
                >
                  We do not just write code — we understand the infrastructure, payment systems, and
                  operational realities of doing business in Africa.
                </blockquote>
                <div className="border-t border-bb-dark-border pt-5">
                  <span className=" text-bb-sage-mid text-label tracking-wider uppercase">
                    BinByte Engineering, Nairobi
                  </span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ── Differentiators — full-width dark card, 2×2 grid ── */}
        <section className="pb-10" ref={diffFade.ref}>
          <div
            className={`rounded-2xl overflow-hidden border border-bb-dark-border ${fadeClass(diffFade.visible)}`}
          >
            <div className="bg-bb-dark-surface relative overflow-hidden px-10 py-12 md:px-14">
              <div className="absolute inset-0 pointer-events-none" style={DOT_BG} />
              <div className="relative z-10">
                <SectionLabel>What Makes Us Different</SectionLabel>
                <h2
                  className="mt-4 mb-10 font-display font-bold text-bb-mint leading-[1.1]"
                  style={{ fontSize: "clamp(24px, 3vw, 40px)", letterSpacing: "-0.025em" }}
                >
                  Four Things We Don&apos;t Compromise On.
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {DIFFERENTIATORS.map((d, i) => (
                    <div
                      key={d.title}
                      className="bg-bb-dark-bg border border-bb-dark-border rounded-xl p-6 transition-colors hover:border-bb-fern"
                    >
                      <span
                        className="font-display font-bold block mb-3 leading-none"
                        style={{ fontSize: "36px", color: "var(--bb-dark-border)", letterSpacing: "-0.04em" }}
                      >
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <h3 className="font-display font-bold text-bb-mint text-body-md mb-2">{d.title}</h3>
                      <p className=" text-bb-sage-mid text-xs leading-relaxed">{d.body}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ── Values — full-width mint card, 2×2 grid ── */}
        <section className="pb-10" ref={valuesFade.ref}>
          <div
            className={`rounded-2xl overflow-hidden border border-bb-dark-border ${fadeClass(valuesFade.visible)}`}
          >
            <div className="bg-bb-mint px-10 py-12 md:px-14">
              <SectionLabel>Our Values</SectionLabel>
              <h2
                className="mt-4 mb-10 font-display font-bold text-bb-dark-bg leading-[1.1]"
                style={{ fontSize: "clamp(24px, 3vw, 40px)", letterSpacing: "-0.025em" }}
              >
                How We Work Every Day.
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {VALUES.map((v) => (
                  <div
                    key={v.title}
                    className="bg-white/40 border border-bb-dark-border/20 rounded-xl p-6 flex gap-4"
                  >
                    <span className="shrink-0 mt-0.5 text-bb-forest">
                      <v.Icon />
                    </span>
                    <div>
                      <h3 className="font-display font-bold text-bb-dark-bg text-body-md mb-1.5">{v.title}</h3>
                      <p className=" text-bb-charcoal text-xs leading-relaxed">{v.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ── Timeline — dark card, vertical spine ── */}
        <section className="pb-10" ref={timelineFade.ref}>
          <div
            className={`rounded-2xl overflow-hidden border border-bb-dark-border ${fadeClass(timelineFade.visible)}`}
          >
            <div className="bg-bb-dark-surface relative overflow-hidden px-10 py-12 md:px-14">
              <div className="absolute inset-0 pointer-events-none" style={DOT_BG} />
              <div className="relative z-10 flex flex-col lg:flex-row lg:gap-20">

                {/* Left: heading */}
                <div className="lg:w-56 lg:shrink-0 mb-10 lg:mb-0">
                  <SectionLabel>Our Story</SectionLabel>
                  <h2
                    className="mt-4 font-display font-bold text-bb-mint leading-[1.1]"
                    style={{ fontSize: "clamp(24px, 3vw, 38px)", letterSpacing: "-0.025em" }}
                  >
                    Built in Nairobi, From Day One.
                  </h2>
                  <p className="mt-4  text-bb-sage-mid text-sm leading-relaxed">
                    Every milestone earned through shipping real products for real businesses in East Africa.
                  </p>
                </div>

                {/* Right: timeline */}
                <div className="flex-1">
                  {TIMELINE.map((item, i) => (
                    <div key={item.year} className="flex gap-6">
                      <div className="flex flex-col items-center">
                        <div
                          className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full  font-bold border-2 border-bb-dark-border"
                          style={{
                            backgroundColor: i === TIMELINE.length - 1 ? "var(--bb-forest)" : "var(--bb-dark-bg)",
                            color: "var(--bb-mint)",
                            fontSize: "9px",
                          }}
                        >
                          {item.year.slice(2)}
                        </div>
                        {i < TIMELINE.length - 1 && (
                          <div
                            className="w-px flex-1 my-1 bg-bb-dark-border"
                            style={{ minHeight: "24px" }}
                          />
                        )}
                      </div>
                      <div className="pb-6 pt-1 flex-1">
                        <span className=" text-bb-fern text-xs font-medium">{item.year}</span>
                        <p
                          className="mt-1  text-sm leading-snug"
                          style={{
                            color: i === TIMELINE.length - 1 ? "var(--bb-mint)" : "var(--bb-sage-mid)",
                          }}
                        >
                          {item.event}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

      {/* ── EPIC 3.9: CTA ──────────────────────────────────────────── */}
    
    <section
      className="pb-10" ref={valuesFade.ref}>

        {/* Section header */}
        <div className="mb-10">
          <SectionLabel>START A PROJECT</SectionLabel>
          <div className="mt-3 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <h2
              className="font-display font-bold text-bb-dark-bg"
              style={{ fontSize: 'clamp(28px, 4vw, 52px)', letterSpacing: '-0.025em', lineHeight: '1.05' }}
            >
              Let us Build Something Together.
            </h2>
            <div className="flex flex-col gap-2 sm:items-end">
              <p className="text-sm text-bb-dark-bg/55 leading-relaxed max-w-xs sm:text-right">
                We review every submission personally and respond within 24 hours.
              </p>
            </div>
          </div>
        </div>


          <div
            className="grid grid-cols-1 lg:grid-cols-[1.1fr_0.9fr] overflow-hidden rounded-xl border-2 border-bb-dark-border"
            style={{ boxShadow: '0 4px 16px 0 rgba(15,30,24,0.10), 0 1.5px 4px 0 rgba(15,30,24,0.07)' }}
          >
            {/* Left — light panel */}
            <div className="bg-bb-mint px-10 py-12 flex flex-col justify-between">
              <div>
                <p className=" text-bb-charcoal text-body-md leading-relaxed mb-8 max-w-sm">
                  Tell us about your project. We review every submission personally and respond within 24 hours.
                </p>
              </div>
              <div className="flex flex-col sm:flex-row gap-3">
                <Link
                  href="/contact"
                  className="inline-flex items-center justify-center bg-bb-dark-bg text-bb-mint  text-sm font-medium tracking-wider uppercase px-7 py-3.5 rounded-full hover:bg-bb-deep-forest transition-colors"
                >
                  Send Inquiry →
                </Link>
                <Link
                  href="/services"
                  className="inline-flex items-center justify-center  text-sm font-medium tracking-wider uppercase px-7 py-3.5 rounded-full border border-bb-forest text-bb-forest hover:bg-bb-sage-light transition-colors"
                >
                  View Services
                </Link>
              </div>
            </div>

            {/* Right — dark stats panel */}
            <div className="bg-bb-dark-surface px-10 py-12 relative overflow-hidden">
              <div
                className="absolute inset-0 pointer-events-none"
                style={{
                  backgroundImage: 'radial-gradient(circle, #417A52 1px, transparent 1px)',
                  backgroundSize: '20px 20px',
                  opacity: 0.05,
                }}
              />
              <div className="relative z-10">
                <div className="grid grid-cols-2 gap-4 mb-4">
                  <div className="bg-bb-dark-bg border border-bb-dark-border rounded-xl p-5 text-center">
                    <div className=" font-bold text-bb-mint text-3xl mb-1">15+</div>
                    <div className=" text-bb-sage-mid text-xs tracking-wide">Production systems shipped</div>
                  </div>
                  <div className="bg-bb-dark-bg border border-bb-dark-border rounded-xl p-5 text-center">
                    <div className=" font-bold text-bb-mint text-3xl mb-1">99.9%</div>
                    <div className=" text-bb-sage-mid text-xs tracking-wide">Uptime across live platforms</div>
                  </div>
                </div>

                {/* Mini testimonial */}
                <div className="bg-bb-dark-bg border border-bb-dark-border rounded-xl p-5">
                  <p className=" text-bb-sage-mid text-body-sm italic leading-relaxed mb-3">
                    They built our entire system in 8 weeks. It handles 500+ daily M-PESA transactions without a single issue.
                  </p>
                  <div className="flex items-center gap-2">
                    <div className="w-6 h-6 rounded-full bg-bb-forest flex items-center justify-center">
                      <span className=" font-bold text-bb-mint text-[9px]">JK</span>
                    </div>
                    <div>
                      <div className=" text-bb-mint text-xs font-semibold">James Kamau</div>
                      <div className=" text-bb-sage-mid text-[10px]">Operations Director, RetailCo Kenya</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

    </section>

      </div>
    </div>
  );
}