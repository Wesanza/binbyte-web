import Link from "next/link";
import SectionLabel from "@/components/ui/SectionLabel";

export default function MarketingHero() {
  return (
    <section className="relative overflow-hidden bg-background">
      <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-12 pt-16 pb-20">

        <SectionLabel>Services / Marketing & Growth</SectionLabel>

        <h1
          className="mt-5 mb-6 font-display font-bold text-bb-dark-bg leading-none"
          style={{ fontSize: "clamp(36px, 6vw, 80px)", letterSpacing: "-0.04em", maxWidth: "22ch" }}
        >
          Grow Your Business.{" "}
          <span style={{ color: "var(--bb-amber)" }}>Not Just Your Codebase.</span>
        </h1>

        <p className="font-sans text-bb-charcoal text-sm leading-relaxed max-w-lg mb-10">
          We build the product AND grow it. One partner, full stack — from technical SEO to
          paid ads to social media, all tailored for East African markets.
        </p>

        <div className="flex flex-wrap items-center gap-5 mb-14">
          <Link
            href="/contact"
            className="inline-flex items-center justify-center font-sans text-sm font-medium tracking-wider uppercase px-7 py-3.5 rounded-full transition-colors hover:opacity-90"
            style={{ backgroundColor: "var(--bb-amber)", color: "var(--bb-dark-bg)" }}
          >
            Discuss Your Growth
          </Link>
          <Link
            href="#marketing-services"
            className="inline-flex items-center gap-2 font-sans text-sm font-semibold tracking-wide"
            style={{ color: "var(--bb-amber)", textDecoration: "underline", textUnderlineOffset: "4px" }}
          >
            WHAT&apos;S INCLUDED
            <span
              className="flex h-6 w-6 items-center justify-center rounded-full"
              style={{ backgroundColor: "var(--bb-amber)", color: "var(--bb-dark-bg)" }}
            >
              <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
                <path d="M2 5h6M5 2l3 3-3 3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </span>
          </Link>
        </div>

        {/* Differentiator callout — tray style */}
        <div
          className="inline-flex items-center gap-3 rounded-2xl border-2 px-6 py-4 mb-14"
          style={{ backgroundColor: "rgba(232,160,32,0.06)", borderColor: "var(--bb-amber)" }}
        >
         
          <span className="font-sans text-sm text-bb-dark-bg/70">
            We don&apos;t just write code — we understand African market dynamics, consumer behaviour, and growth levers.
          </span>
        </div>

        <p
          className="font-sans text-xs tracking-widest uppercase"
          style={{ color: "var(--bb-amber)", opacity: 0.55 }}
        >
          Delivering production software across East Africa since 2020
        </p>

      </div>
    </section>
  );
}