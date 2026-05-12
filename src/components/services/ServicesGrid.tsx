"use client";
import Link from "next/link";

const SERVICES = [
  {
    num: "01",
    title: "SaaS Platform Development",
    description:
      "End-to-end multi-tenant SaaS architecture. We design data models, build APIs, craft pixel-perfect UIs, and ship production-grade platforms ready to scale across Africa.",
    href: "/services/saas-development",
    accent: "var(--bb-fern)",
    tags: ["Multi-tenant", "API Design", "TypeScript", "Next.js"],
  },
  {
    num: "02",
    title: "Fintech & Payment Systems",
    description:
      "M-PESA Daraja (STK Push, C2B, B2C), Africa's Talking (SMS, USSD, Voice), subscription billing, reconciliation, and split payment flows built to East African compliance standards.",
    href: "/services/fintech-payments",
    accent: "var(--bb-fern)",
    tags: ["M-PESA Daraja", "Africa's Talking", "USSD", "Billing"],
  },
  {
    num: "03",
    title: "Marketing, SEO & Growth",
    description:
      "We build the product AND grow it. Technical SEO audits, Google Ads, Meta Ads, social media management, email automation, and monthly analytics reporting — tailored for East African markets.",
    href: "/services/marketing-growth",
    accent: "var(--bb-amber)",
    tags: ["SEO", "Google Ads", "Social Media", "Email"],
    highlight: true,
  },
  {
    num: "04",
    title: "Internal Tools & Dashboards",
    description:
      "Custom admin panels, operations dashboards, workflow automation, and reporting tools that give your team real-time visibility and control without the bloat of off-the-shelf software.",
    href: "/services",
    accent: "var(--bb-fern)",
    tags: ["Dashboards", "Automation", "Admin", "Reporting"],
  },
  {
    num: "05",
    title: "API Development & Integrations",
    description:
      "RESTful and GraphQL APIs, webhook pipelines, third-party integrations, and developer portals. We build reliable plumbing that your entire stack depends on.",
    href: "/services",
    accent: "var(--bb-fern)",
    tags: ["REST", "GraphQL", "Webhooks", "Dev Portal"],
  },
  {
    num: "06",
    title: "Data & ML Systems",
    description:
      "Predictive analytics, demand forecasting, customer segmentation, and ML automation pipelines. Turn your operational data into decisions that drive growth.",
    href: "/services",
    accent: "var(--bb-fern)",
    tags: ["ML", "Analytics", "Forecasting", "Python"],
  },
  {
    num: "07",
    title: "Infrastructure & DevOps",
    description:
      "Kubernetes clusters, GitOps workflows, ArgoCD, Terraform, and full observability stacks. We run production systems that handle real load with 99.9% uptime.",
    href: "/services/infrastructure",
    accent: "var(--bb-fern)",
    tags: ["Kubernetes", "ArgoCD", "Terraform", "GitOps"],
  },
];

export default function ServicesGrid() {
  return (
    <section
      id="services-grid"
      className="py-24"
      style={{ backgroundColor: "var(--bb-dark-bg)" }}
    >
      <div className="mx-auto max-w-7xl px-6">
        <p
          className="font-mono text-[11px] tracking-[0.25em] uppercase mb-4"
          style={{ color: "var(--bb-fern)" }}
        >
          What We Do
        </p>
        <h2
          className="font-mono font-bold mb-16"
          style={{ fontSize: "clamp(28px, 4vw, 48px)", color: "var(--bb-mint)" }}
        >
          End-to-End Delivery. One Studio.
        </h2>

        <div className="divide-y" style={{ borderColor: "var(--bb-dark-border)" }}>
          {SERVICES.map((service) => (
            <Link
              key={service.num}
              href={service.href}
              className="group flex flex-col gap-4 py-8 transition-all md:flex-row md:items-start md:gap-12"
            >
              {/* Number */}
              <span
                className="shrink-0 font-mono text-sm font-bold"
                style={{ color: service.accent, minWidth: "32px" }}
              >
                {service.num}
              </span>

              {/* Content */}
              <div className="flex-1">
                <div className="flex flex-wrap items-center gap-3 mb-3">
                  <h3
                    className="font-mono font-bold text-lg transition-colors group-hover:text-[var(--bb-fern)]"
                    style={{ color: "var(--bb-mint)" }}
                  >
                    {service.title}
                  </h3>
                  {service.highlight && (
                    <span
                      className="rounded-full px-2 py-0.5 font-mono text-[10px] font-bold tracking-widest uppercase"
                      style={{ backgroundColor: "var(--bb-amber)", color: "var(--bb-dark-bg)" }}
                    >
                      Growth
                    </span>
                  )}
                </div>
                <p
                  className="font-mono text-sm leading-relaxed mb-4 max-w-2xl"
                  style={{ color: "var(--bb-sage-mid)" }}
                >
                  {service.description}
                </p>
                <div className="flex flex-wrap gap-2">
                  {service.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border px-3 py-1 font-mono text-[11px]"
                      style={{
                        borderColor: "var(--bb-dark-border)",
                        color: "var(--bb-dark-border)",
                      }}
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              {/* Arrow */}
              <span
                className="hidden shrink-0 font-mono text-sm transition-all group-hover:translate-x-1 md:block"
                style={{ color: "var(--bb-dark-border)" }}
              >
                Explore →
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
