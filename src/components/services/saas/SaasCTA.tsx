import Link from "next/link";
import SectionLabel from "@/components/ui/SectionLabel";

export default function SaasCTA() {
  return (
    <section className="section-py section-px relative overflow-hidden bg-background">
      <div className="relative mx-auto max-w-7xl">

        <div
          className="rounded-2xl border-2 border-dark-surface p-10 sm:p-14 flex flex-col items-center text-center"
          style={{ backgroundColor: "rgba(15,30,24,0.04)" }}
        >
          <SectionLabel>Get Started</SectionLabel>

          <h2
            className="mt-4 mb-5 font-display font-bold text-bb-dark-bg leading-none"
            style={{ fontSize: "clamp(28px, 4vw, 52px)", letterSpacing: "-0.03em", maxWidth: "20ch" }}
          >
            Let&apos;s Architect Your Platform Together
          </h2>

          <p className="font-mono text-sm text-bb-dark-bg/55 leading-relaxed max-w-lg mb-10">
            Share your idea and we&apos;ll come back with an architecture proposal, tech stack
            recommendation, and a timeline — before you commit to anything.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4">
            <Link
              href="/contact"
              className="inline-flex items-center justify-center bg-bb-dark-bg text-bb-mint font-mono text-sm font-medium tracking-wider uppercase px-7 py-3.5 rounded-full hover:bg-bb-deep-forest transition-colors"
            >
              Start a Conversation
            </Link>
            <Link
              href="/services"
              className="inline-flex items-center gap-2 font-mono text-sm font-semibold tracking-wide"
              style={{ color: "var(--bb-forest)", textDecoration: "underline", textUnderlineOffset: "4px" }}
            >
              ← ALL SERVICES
            </Link>
          </div>
        </div>

      </div>
    </section>
  );
}