import Link from "next/link";
import SectionLabel from "@/components/ui/SectionLabel";

export default function MarketingCTA() {
  return (
    <section className="section-py section-px relative overflow-hidden bg-background">
      <div className="relative mx-auto max-w-7xl">

        <div
          className="rounded-2xl border-2 border-dark-surface p-10 sm:p-14 flex flex-col items-center text-center"
          style={{ backgroundColor: "rgba(232,160,32,0.04)" }}
        >
          <SectionLabel>Get Started</SectionLabel>

          <h2
            className="mt-4 mb-5 font-display font-bold text-bb-dark-bg leading-none"
            style={{ fontSize: "clamp(28px, 4vw, 52px)", letterSpacing: "-0.03em", maxWidth: "20ch" }}
          >
            Ready to grow your African business online?
          </h2>

          <p className="font-sans text-sm text-bb-dark-bg/55 leading-relaxed max-w-lg mb-10">
            Whether you need a full SEO overhaul, a Google Ads campaign, or an integrated monthly
            retainer — let&apos;s talk about what will actually move the needle for your business.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4">
            <Link
              href="/contact"
              className="inline-flex items-center justify-center font-sans text-sm font-medium tracking-wider uppercase px-7 py-3.5 rounded-full transition-colors hover:opacity-90"
              style={{ backgroundColor: "var(--bb-amber)", color: "var(--bb-dark-bg)" }}
            >
              Discuss Your Growth
            </Link>
            <Link
              href="/services"
              className="inline-flex items-center gap-2 font-sans text-sm font-semibold tracking-wide"
              style={{ color: "var(--bb-amber)", textDecoration: "underline", textUnderlineOffset: "4px" }}
            >
              ← BACK TO ALL SERVICES
            </Link>
          </div>
        </div>

      </div>
    </section>
  );
}