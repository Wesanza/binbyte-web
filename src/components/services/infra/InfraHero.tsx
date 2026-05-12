import Link from "next/link";
import SectionLabel from "@/components/ui/SectionLabel";

export default function InfraHero() {
  return (
    <section className="relative overflow-hidden bg-background">
      <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-12 pt-16 pb-20">

        <SectionLabel>Services / Infrastructure & DevOps</SectionLabel>

        <h1
          className="mt-5 mb-6 font-display font-bold text-bb-dark-bg leading-none"
          style={{ fontSize: "clamp(36px, 6vw, 80px)", letterSpacing: "-0.04em", maxWidth: "22ch" }}
        >
          Infrastructure Built to{" "}
          <span className="text-bb-forest">Handle Real Load.</span>
        </h1>

        <p className="font-mono text-bb-charcoal text-sm leading-relaxed max-w-lg mb-10">
          Kubernetes, GitOps, ArgoCD, Terraform, and full observability stacks.
          We run production systems that scale, self-heal, and hit 99.9% uptime.
        </p>

        <div className="flex flex-wrap items-center gap-5 mb-14">
          <Link
            href="/contact"
            className="inline-flex items-center justify-center bg-bb-dark-bg text-bb-mint font-mono text-sm font-medium tracking-wider uppercase px-7 py-3.5 rounded-full hover:bg-bb-deep-forest transition-colors"
          >
            Talk Infrastructure
          </Link>
          <Link
            href="#infra-services"
            className="inline-flex items-center gap-2 font-mono text-sm font-semibold tracking-wide"
            style={{ color: "var(--bb-forest)", textDecoration: "underline", textUnderlineOffset: "4px" }}
          >
            WHAT WE RUN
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

        <div className="flex flex-wrap gap-2 mb-14">
          {["Kubernetes", "ArgoCD", "Terraform", "GitOps", "Prometheus", "Grafana", "Docker", "Helm"].map((t) => (
            <span
              key={t}
              className="rounded-full border-2 border-dark-surface bg-bb-mint px-4 py-1.5 font-mono text-xs text-bb-forest"
            >
              {t}
            </span>
          ))}
        </div>

        <p
          className="font-mono text-xs tracking-widest uppercase"
          style={{ color: "var(--bb-forest)", opacity: 0.55 }}
        >
          Delivering production software across East Africa since 2020
        </p>

      </div>
    </section>
  );
}