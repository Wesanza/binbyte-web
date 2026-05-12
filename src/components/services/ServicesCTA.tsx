import Link from "next/link";

export default function ServicesCTA() {
  return (
    <section
      className="py-24"
      style={{ backgroundColor: "var(--bb-dark-surface)", borderTop: "1px solid var(--bb-dark-border)" }}
    >
      <div className="mx-auto max-w-7xl px-6">
        <div
          className="rounded-3xl overflow-hidden grid lg:grid-cols-2"
          style={{ border: "1px solid var(--bb-dark-border)" }}
        >
          {/* Left — mint panel */}
          <div className="p-10 md:p-14" style={{ backgroundColor: "var(--bb-mint)" }}>
            <p
              className=" text-label tracking-[0.25em] uppercase mb-4"
              style={{ color: "var(--bb-forest)" }}
            >
              Ready to Start?
            </p>
            <h2
              className=" font-bold mb-6"
              style={{ fontSize: "clamp(24px, 3vw, 40px)", color: "var(--bb-dark-bg)" }}
            >
              Let us Build Something Together
            </h2>
            <p
              className=" text-sm leading-relaxed mb-8 max-w-sm"
              style={{ color: "var(--bb-deep-forest)" }}
            >
              Tell us about your project and we will respond within 24 hours with a clear plan of action.
            </p>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-full px-6 py-3  text-sm font-bold transition-all hover:opacity-90"
              style={{ backgroundColor: "var(--bb-forest)", color: "var(--bb-mint)" }}
            >
              Send an Inquiry →
            </Link>
          </div>

          {/* Right — dark panel with stats */}
          <div
            className="p-10 md:p-14 relative overflow-hidden"
            style={{ backgroundColor: "var(--bb-dark-bg)" }}
          >
            {/* Dot grid */}
            <div
              className="pointer-events-none absolute inset-0"
              style={{
                backgroundImage: "radial-gradient(circle, var(--bb-forest) 1px, transparent 1px)",
                backgroundSize: "20px 20px",
                opacity: 0.07,
              }}
            />

            <div className="relative grid grid-cols-2 gap-6 mb-8">
              {[
                { num: "15+", label: "Production systems shipped" },
                { num: "99.9%", label: "Uptime across live platforms" },
              ].map((s) => (
                <div
                  key={s.label}
                  className="rounded-2xl p-5"
                  style={{ backgroundColor: "var(--bb-dark-surface)", border: "1px solid var(--bb-dark-border)" }}
                >
                  <p
                    className=" font-bold mb-1"
                    style={{ fontSize: "clamp(28px, 4vw, 40px)", color: "var(--bb-mint)" }}
                  >
                    {s.num}
                  </p>
                  <p className=" text-xs" style={{ color: "var(--bb-sage-mid)" }}>
                    {s.label}
                  </p>
                </div>
              ))}
            </div>

            {/* Mini testimonial */}
            <div
              className="relative rounded-2xl p-5"
              style={{ backgroundColor: "var(--bb-dark-surface)", border: "1px solid var(--bb-dark-border)" }}
            >
              <p className=" text-sm italic leading-relaxed mb-3" style={{ color: "var(--bb-sage-mid)" }}>
                They shipped a production-grade M-PESA billing system in 6 weeks. Most agencies would haveve taken 6 months.
              </p>
              <p className=" text-xs" style={{ color: "var(--bb-fern)" }}>
                — Trato Customer, Nairobi
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
