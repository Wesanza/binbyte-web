import SectionLabel from "@/components/ui/SectionLabel";
import {
  Layers,
  Plug,
  ShieldCheck,
  CreditCard,
  Activity,
  Database,
} from "lucide-react";

const FEATURES = [
  { num: "01", icon: Layers,      title: "Multi-Tenancy Architecture", description: "Row-level security, tenant isolation, custom domains, and per-tenant configuration. Built to onboard thousands of customers without architectural debt." },
  { num: "02", icon: Plug,        title: "API-First Design",           description: "Every feature ships with a documented API. RESTful by default, GraphQL on request. Your platform stays integrable from day one." },
  { num: "03", icon: ShieldCheck, title: "Auth & Access Control",      description: "Role-based access control, SSO via OAuth2/OIDC, two-factor authentication, and audit logs built in — not bolted on." },
  { num: "04", icon: CreditCard,  title: "Billing & Subscriptions",    description: "Integrated subscription management with M-PESA, Stripe, and bank transfer support. Free trials, usage-based pricing, and dunning management." },
  { num: "05", icon: Activity,    title: "Observability & Uptime",     description: "Structured logging, distributed tracing, alerting, and SLA monitoring. We target 99.9% uptime and we instrument everything to prove it." },
  { num: "06", icon: Database,    title: "Scalable Data Layer",        description: "PostgreSQL with read replicas, Redis caching, background job queues, and database migration strategies designed for zero-downtime deployments." },
];

export default function SaasFeatures() {
  return (
    <section className="section-py section-px relative overflow-hidden bg-background">
      <div className="relative mx-auto max-w-7xl">

        {/* Header */}
        <div className="mb-4">
          <SectionLabel>What&apos;s Included</SectionLabel>
          <div className="mt-3">
            <h2
              className="font-display font-bold text-bb-dark-bg"
              style={{ fontSize: "clamp(28px, 4vw, 48px)", letterSpacing: "-0.02em", lineHeight: "1.1" }}
            >
              Production-Grade from Day One
            </h2>
          </div>
        </div>

        {/* Outer tray — mirrors ServicesSection */}
        <div
          className="rounded-2xl border-2 border-dark-surface p-3"
          style={{ backgroundColor: "rgba(15,30,24,0.04)" }}
        >
          <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-3">
            {FEATURES.map((f) => {
              const Icon = f.icon;
              return (
                <div
                  key={f.num}
                  className="group relative flex flex-col rounded-2xl border-2 border-dark-surface bg-bb-mint p-6"
                >
                  {/* Icon */}
                  <div className="mb-5 flex h-9 w-9 items-center justify-center rounded-lg bg-bb-dark-bg/8 text-bb-dark-bg/60">
                    <Icon size={18} strokeWidth={1.6} />
                  </div>

                  {/* Number */}
                  <span className="mb-1 font-sans text-[10px] text-bb-dark-bg/25 tracking-widest">
                    {f.num}
                  </span>

                  {/* Title */}
                  <h3 className="mb-2 font-sans text-sm font-semibold leading-snug text-bb-dark-bg">
                    {f.title}
                  </h3>

                  {/* Description */}
                  <p className="font-sans text-xs text-bb-dark-bg/55 leading-relaxed">
                    {f.description}
                  </p>
                </div>
              );
            })}
          </div>

          {/* Tray footer */}
          <div className="mt-3 flex items-center px-2 py-3 border-t border-bb-dark-bg/10">
            <p className="font-sans text-xs text-bb-dark-bg/40 tracking-wide">
              Every feature is production-ready — not a prototype, not a proof-of-concept.
            </p>
          </div>
        </div>

      </div>
    </section>
  );
}