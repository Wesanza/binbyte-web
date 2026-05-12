import Link from "next/link";
import SectionLabel from "@/components/ui/SectionLabel";
import {
  Server,
  CreditCard,
  TrendingUp,
  LayoutDashboard,
  Plug,
  BrainCircuit,
  Container,
} from "lucide-react";

const SERVICES = [
  {
    num: "01",
    href: "/services/saas-development",
    title: "SaaS Platform Development",
    desc: "End-to-end multi-tenant SaaS products — architecture, database design, frontend UI, and DevOps.",
    accent: false,
    icon: Server,
  },
  {
    num: "02",
    href: "/services/fintech-payments",
    title: "Fintech & Payment Systems",
    desc: "M-PESA Daraja STK Push / C2B / B2C, Africa's Talking, subscription billing, and reconciliation.",
    accent: false,
    icon: CreditCard,
  },
  {
    num: "03",
    href: "/services/marketing-growth",
    title: "Marketing, SEO & Growth",
    desc: "SEO audits, Google & Meta Ads, social media management, email campaigns, and content strategy for African markets.",
    accent: true,
    icon: TrendingUp,
  },
  {
    num: "04",
    href: "/services",
    title: "Internal Tools & Dashboards",
    desc: "Custom admin platforms, operations dashboards, reporting systems, and workflow automation.",
    accent: false,
    icon: LayoutDashboard,
  },
  {
    num: "05",
    href: "/services",
    title: "API Development & Integrations",
    desc: "RESTful and GraphQL APIs, webhook infrastructure, and developer portals built to be a pleasure to use.",
    accent: false,
    icon: Plug,
  },
  {
    num: "06",
    href: "/services",
    title: "Data & ML Systems",
    desc: "Predictive analytics, demand forecasting, anomaly detection, and ML-powered automation in production.",
    accent: false,
    icon: BrainCircuit,
  },
  {
    num: "07",
    href: "/services/infrastructure",
    title: "Infrastructure & DevOps",
    desc: "Kubernetes, GitOps with ArgoCD and Terraform, zero-downtime pipelines, Prometheus + Grafana observability.",
    accent: false,
    icon: Container,
  },
];

export default function ServicesSection() {
  return (
    <section
      className="section-py section-px relative overflow-hidden bg-background"

    >
      <div className="relative mx-auto max-w-7xl">

        {/* Section header */}
        <div className="mb-4">
          <SectionLabel>Services</SectionLabel>
          <div className="mt-3">
            <h2
              className="font-display font-bold text-bb-dark-bg"
              style={{ fontSize: "clamp(28px, 4vw, 48px)", letterSpacing: "-0.02em", lineHeight: "1.1" }}
            >
              End-to-End Delivery. One Studio.
            </h2>
          </div>
        </div>

        {/* Outer enclosing tray */}
        <div
          className="rounded-2xl border-2 border-dark-surface p-3 bg-bb-mint"
          style={{ backgroundColor: "rgba(15,30,24,0.04)" }}
        >
          <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-3">
            {SERVICES.map((s, i) => {
              const Icon = s.icon;
              const spanClass =
                i === 4 ? "lg:col-span-2" :
                i === 6 ? "sm:col-span-2 lg:col-span-1" :
                "";

              return (
                <Link
                  key={s.num}
                  href={s.href}
                  className={`group relative flex flex-col rounded-2xl border-2 p-6 transition-all duration-200 ${
                    s.accent
                      ? "border-bb-amber/60 bg-bb-mint/50"
                      : "border-dark-surface bg-bb-mint/50 hover:border-bb-fern"
                  } ${spanClass}`}
                  // style={{ boxShadow: "0 1px 4px 0 rgba(15,30,24,0.08), 0 1px 2px 0 rgba(15,30,24,0.05)" }}
                >
                  {/* Icon */}
                  <div
                    className={`mb-5 flex h-9 w-9 items-center justify-center rounded-lg ${
                      s.accent
                        ? "bg-bb-amber/15 text-bb-amber"
                        : "bg-bb-dark-bg/8 text-bb-dark-bg/60"
                    }`}
                  >
                    <Icon size={18} strokeWidth={1.6} />
                  </div>

                  {/* Number */}
                  <span className="mb-1 font-mono text-[10px] text-bb-dark-bg/25 tracking-widest">
                    {s.num}
                  </span>

                  {/* Title row */}
                  <div className="mb-2 flex items-center gap-2">
                    <h3
                      className={`font-mono text-sm font-semibold leading-snug transition-colors ${
                        s.accent
                          ? "text-bb-amber"
                          : "text-bb-dark-bg group-hover:text-bb-forest"
                      }`}
                    >
                      {s.title}
                    </h3>
                    {s.accent && (
                      <span className="rounded-full bg-bb-amber/20 px-2 py-0.5 font-mono text-[10px] text-bb-amber border border-bb-amber/30">
                        NEW
                      </span>
                    )}
                  </div>

                  {/* Description */}
                  <p className="font-mono text-xs text-bb-dark-bg/55 leading-relaxed">
                    {s.desc}
                  </p>

                  {/* Arrow */}
                  <span
                    className={`mt-4 self-end font-mono text-xs transition-colors ${
                      s.accent
                        ? "text-bb-amber"
                        : "text-bb-dark-bg/20 group-hover:text-bb-forest"
                    }`}
                  >
                    →
                  </span>
                </Link>
              );
            })}
          </div>

          {/* Tray footer */}
          <div className="mt-3 flex items-center justify-between gap-2 py-3 px-2 border-t border-bb-dark-bg/10">
            <div className="flex items-center gap-2">

              <p className="font-mono text-xs text-bb-dark-bg/40 tracking-wide">
                From database schema to paid ads — we own the entire product lifecycle.
              </p>
            </div>

            <Link
              href="/services"
              className="font-mono text-xs font-medium text-bb-forest hover:text-bb-dark-bg transition-colors shrink-0"
            >
              ALL SERVICES →
            </Link>
          </div>

        </div>{/* end outer tray */}

      </div>
    </section>
  );
}