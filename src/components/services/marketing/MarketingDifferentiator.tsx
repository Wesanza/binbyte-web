import SectionLabel from "@/components/ui/SectionLabel";

const POINTS = [
  "Technical SEO backed by real engineering — not just keyword stuffing",
  "Ads managed by people who understand your product deeply",
  "African market expertise built into every campaign and piece of content",
  "One retainer, one team, full accountability",
];

const TIERS = [
  "Monthly retainer — ongoing SEO, content & ads management",
  "Project-based — audits, campaign setup, GA4 configuration",
  "Integrated — bundled with your product engineering contract",
];

export default function MarketingDifferentiator() {
  return (
    <section className="section-py section-px relative overflow-hidden bg-background">
      <div className="relative mx-auto max-w-7xl">

        <div className="mb-4">
          <SectionLabel>Why BinByte for Marketing?</SectionLabel>
          <div className="mt-3">
            <h2
              className="font-display font-bold text-bb-dark-bg"
              style={{ fontSize: "clamp(28px, 4vw, 48px)", letterSpacing: "-0.02em", lineHeight: "1.1" }}
            >
              One Partner. Product{" "}
              <span style={{ color: "var(--bb-amber)" }}>and</span> Growth.
            </h2>
          </div>
        </div>

        <div
          className="rounded-2xl border-2 border-dark-surface p-3"
          style={{ backgroundColor: "rgba(15,30,24,0.04)" }}
        >
          <div className="grid grid-cols-1 gap-2 lg:grid-cols-2">

            {/* Left card — points */}
            <div className="flex flex-col rounded-2xl border-2 border-dark-surface bg-bb-mint p-6 lg:p-8">
              <p className=" text-xs text-bb-dark-bg/55 leading-relaxed mb-8">
                Most agencies build your site, then hand you off to a separate marketing firm. We&apos;re already
                inside your codebase — so when we do SEO, we fix the technical debt too. When we run ads, we
                improve the landing page at the same time. You get integrated execution, not siloed deliverables.
              </p>

              <div className="space-y-4 mt-auto">
                {POINTS.map((point) => (
                  <div key={point} className="flex items-start gap-3">
                    <span
                      className="mt-0.5 h-5 w-5 shrink-0 rounded-full flex items-center justify-center  text-xs font-bold"
                      style={{ backgroundColor: "var(--bb-amber)", color: "var(--bb-dark-bg)" }}
                    >
                      ✓
                    </span>
                    <p className=" text-xs text-bb-dark-bg/70">{point}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Right card — quote + tiers */}
            <div
              className="flex flex-col rounded-2xl border-2 bg-bb-mint p-6 lg:p-8"
              style={{ borderColor: "var(--bb-amber)" }}
            >
              <span
                className="mb-4 self-start rounded-full px-3 py-1  text-[10px] tracking-widest uppercase"
                style={{ backgroundColor: "rgba(232,160,32,0.12)", color: "var(--bb-amber)" }}
              >
                The BinByte Difference
              </span>

              <blockquote
                className="font-display font-bold italic leading-snug mb-4 text-bb-dark-bg"
                style={{ fontSize: "clamp(18px, 2.5vw, 26px)", letterSpacing: "-0.02em" }}
              >
                &ldquo;We build the product AND grow it. One partner, full stack.&rdquo;
              </blockquote>

              <p className=" text-xs text-bb-dark-bg/55 leading-relaxed mb-6">
                From the first line of code to the first page-one ranking — BinByte covers the entire
                journey. No handoffs. No finger-pointing. No gap between what was built and how it performs.
              </p>

              {/* Engagement model inner tray */}
              <div
                className="mt-auto rounded-xl border-2 border-dark-surface p-5"
                style={{ backgroundColor: "rgba(232,160,32,0.04)" }}
              >
                <p
                  className=" text-[10px] tracking-widest uppercase mb-3"
                  style={{ color: "var(--bb-amber)" }}
                >
                  Engagement Model
                </p>
                <div className="space-y-2">
                  {TIERS.map((tier) => (
                    <div key={tier} className="flex items-start gap-2">
                      <span className=" text-xs shrink-0" style={{ color: "var(--bb-amber)" }}>→</span>
                      <p className=" text-xs text-bb-dark-bg/55">{tier}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}