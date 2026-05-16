const STEPS = [
  {
    num: "01",
    title: "Discovery",
    description:
      "We start by understanding your business, your users, and the real problem — not just the brief. No assumptions, no skipping to solutions.",
  },
  {
    num: "02",
    title: "Architecture",
    description:
      "Data models, API contracts, and infrastructure layout agreed upfront. We design for scale from the first line of code.",
  },
  {
    num: "03",
    title: "Build",
    description:
      "Focused build cycles with regular demos. You see working software early, not a big reveal at the end.",
  },
  {
    num: "04",
    title: "Launch",
    description:
      "Full deployment, monitoring, and knowledge transfer. We don't disappear after handoff — we're here through go-live.",
  },
  {
    num: "05",
    title: "Support",
    description:
      "Ongoing iteration, performance optimisation, and a long-term engineering partnership. We're invested in your success.",
  },
];

export default function ServicesProcess() {
  return (
    <section
      className="section-py section-px py-24 bg-background"

    >
      {/* Wavy lines */}
      <svg
        className="pointer-events-none absolute inset-0 h-full w-full opacity-[0.35]"
        xmlns="http://www.w3.org/2000/svg"
        preserveAspectRatio="xMidYMid slice"
        aria-hidden="true"
      >
        {Array.from({ length: 18 }).map((_, i) => {
          const y = i * 55 - 40;
          return (
            <path
              key={i}
              d={`M -300 ${y} C 100 ${y - 35}, 350 ${y + 35}, 650 ${y} S 1050 ${y - 35}, 1350 ${y} S 1700 ${y + 35}, 2000 ${y}`}
              fill="none"
              stroke="rgba(15, 30, 24, 0.12)"
              strokeWidth="1"
            />
          );
        })}
      </svg>

      <div className="relative z-10 mx-auto max-w-7xl">
        <div className="grid gap-16 lg:grid-cols-[1fr_2fr]">

          {/* Left — sticky intro */}
          <div className="lg:sticky lg:top-32 lg:self-start">
            <p
              className="font-sans text-label tracking-[0.25em] uppercase mb-4"
              style={{ color: "var(--bb-forest)", opacity: 0.7 }}
            >
              How We Work
            </p>
            <h2
              className="font-display font-bold text-bb-dark-bg mb-6"
              style={{ fontSize: "clamp(24px, 3vw, 40px)", letterSpacing: "-0.025em" }}
            >
              From Brief to Shipped.{" "}
              <span className="text-bb-forest">No Surprises.</span>
            </h2>
            <p className="font-sans text-sm leading-relaxed text-bb-charcoal">
              A structured process that respects your time, your money, and your users.
            </p>
          </div>

          {/* Right — timeline steps */}
          <div className="relative">
            {/* Vertical spine */}
            <div
              className="absolute left-4.75 top-0 bottom-0 w-px"
              style={{ backgroundColor: "rgba(15, 30, 24, 0.15)" }}
            />

            <div className="space-y-0">
              {STEPS.map((step, i) => (
                <div key={step.num} className="relative flex gap-8 pb-12 last:pb-0">
                  {/* Circle */}
                  <div
                    className="relative z-10 flex h-10 w-10 shrink-0 items-center justify-center rounded-full border-2 font-sans text-xs font-bold"
                    style={{
                      backgroundColor: "var(--bb-background)",
                      borderColor: "var(--bb-forest)",
                      color: "var(--bb-forest)",
                    }}
                  >
                    {i + 1}
                  </div>

                  {/* Content */}
                  <div className="pt-1.5">
                    <div className="flex items-center gap-3 mb-2">
                      <span
                        className="font-sans text-[10px] tracking-widest uppercase"
                        style={{ color: "var(--bb-forest)", opacity: 0.4 }}
                      >
                        {step.num}
                      </span>
                      <h3
                        className="font-display font-bold text-bb-dark-bg"
                        style={{ fontSize: "clamp(16px, 1.5vw, 20px)", letterSpacing: "-0.02em" }}
                      >
                        {step.title}
                      </h3>
                    </div>
                    <p className="font-sans text-sm leading-relaxed text-bb-charcoal max-w-lg">
                      {step.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}