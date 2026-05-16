"use client";
import Link from "next/link";
// import SectionLabel from "@/components/ui/SectionLabel";

export default function ServicesHero() {
  return (
    <section
      className="relative overflow-hidden bg-background"
   
    >

      <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-12 pt-16 pb-20">

        {/* Eyebrow */}
        {/* <SectionLabel>Services</SectionLabel> */}

        {/* Headline */}
        <h1
          className="mt-5 mb-6 font-display font-bold text-bb-dark-bg leading-none"
          style={{ fontSize: "clamp(40px, 6vw, 80px)", letterSpacing: "-0.04em", maxWidth: "20ch" }}
        >
          Bespoke Software.{" "}
          <span className="text-bb-forest">Built for Africa.</span>
        </h1>

        {/* Body */}
        <p className="font-sans text-bb-charcoal text-sm leading-relaxed max-w-lg mb-10">
          From SaaS platforms to fintech integrations to full digital growth —
          we deliver end-to-end engineering and marketing under one roof.
        </p>

        {/* CTAs */}
        <div className="flex flex-wrap items-center gap-5 mb-20">
          <Link
            href="/contact"
            className="inline-flex items-center justify-center bg-bb-dark-bg text-bb-mint font-sans text-sm font-medium tracking-wider uppercase px-7 py-3.5 rounded-full hover:bg-bb-deep-forest transition-colors"
          >
            Start a Project
          </Link>
          <Link
            href="#services-grid"
            className="inline-flex items-center gap-2 font-sans text-sm font-semibold tracking-wide"
            style={{ color: "var(--bb-forest)", textDecoration: "underline", textUnderlineOffset: "4px" }}
          >
            EXPLORE SERVICES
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
          className="font-sans text-xs tracking-widest uppercase mb-14"
          style={{ color: "var(--bb-forest)", opacity: 0.55 }}
        >
          Delivering production software across East Africa since 2020
        </p>

        {/* Stats — large, open, no card */}
        <div className="grid grid-cols-2 gap-x-8 gap-y-10 sm:grid-cols-4">
          {[
            { num: "7",     label: "Service Areas"       },
            { num: "15+",   label: "Production Systems Shipped" },
            { num: "4+",    label: "Years in Africa"     },
            { num: "99.9%", label: "Uptime SLA"          },
          ].map((s) => (
            <div key={s.label}>
              <div
                className="font-display font-bold text-bb-dark-bg leading-none"
                style={{ fontSize: "clamp(40px, 5vw, 72px)", letterSpacing: "-0.04em" }}
              >
                {s.num}
              </div>
              <div
                className="font-sans text-label tracking-widest uppercase mt-2"
                style={{ color: "var(--bb-forest)", opacity: 0.6 }}
              >
                {s.label}
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}