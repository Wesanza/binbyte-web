import SectionLabel from "@/components/ui/SectionLabel";
import {
  Search,
  MousePointerClick,
  Share2,
  Mail,
  FileText,
  BarChart2,
} from "lucide-react";

const MARKETING_SERVICES = [
  {
    icon: Search,
    title: "Search Engine Optimisation (SEO)",
    description: "Technical SEO audits, on-page optimisation, structured data markup, Core Web Vitals improvements, and keyword strategy for East African search intent.",
    deliverables: ["Technical Audit", "On-Page Optimisation", "Structured Data", "Core Web Vitals"],
  },
  {
    icon: MousePointerClick,
    title: "Paid Advertising",
    description: "Google Ads and Meta Ads campaigns designed for East African audiences. Localised copy, budget-efficient bidding, and conversion-focused landing pages.",
    deliverables: ["Google Ads", "Meta Ads", "Local Targeting", "Conversion Tracking"],
  },
  {
    icon: Share2,
    title: "Social Media Management",
    description: "Content calendar creation, community management, brand voice development, and platform-specific strategies for LinkedIn, Instagram, X, and Facebook.",
    deliverables: ["Content Calendar", "Community Mgmt", "Brand Voice", "Platform Strategy"],
  },
  {
    icon: Mail,
    title: "Email Marketing",
    description: "Campaign strategy, list segmentation, automation sequences, drip campaigns, and monthly performance reporting. Built on platforms your team already uses.",
    deliverables: ["Campaign Strategy", "Automation", "Segmentation", "Monthly Reports"],
  },
  {
    icon: FileText,
    title: "Content Strategy",
    description: "Blog articles, thought leadership pieces, SEO content plans, and long-form content that positions your brand as the authority in your category.",
    deliverables: ["SEO Content", "Blog Articles", "Thought Leadership", "Content Audit"],
  },
  {
    icon: BarChart2,
    title: "Analytics & Reporting",
    description: "GA4 setup and configuration, custom dashboard creation, monthly performance reports, and data-driven recommendations for continuous improvement.",
    deliverables: ["GA4 Setup", "Custom Dashboards", "Monthly Reports", "Recommendations"],
  },
];

export default function MarketingServices() {
  return (
    <section
      id="marketing-services"
      className="section-py section-px relative overflow-hidden bg-background"
    >
      <div className="relative mx-auto max-w-7xl">

        <div className="mb-4">
          <SectionLabel>Services Included</SectionLabel>
          <div className="mt-3">
            <h2
              className="font-display font-bold text-bb-dark-bg"
              style={{ fontSize: "clamp(28px, 4vw, 48px)", letterSpacing: "-0.02em", lineHeight: "1.1" }}
            >
              Everything You Need to Grow Online
            </h2>
          </div>
        </div>

        <div
          className="rounded-2xl border-2 border-dark-surface p-3"
          style={{ backgroundColor: "rgba(15,30,24,0.04)" }}
        >
          <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-3">
            {MARKETING_SERVICES.map((svc, i) => {
              const Icon = svc.icon;
              const spanClass = i === 4 ? "lg:col-span-2" : i === 5 ? "lg:col-span-1" : "";
              return (
                <div
                  key={svc.title}
                  className={`flex flex-col rounded-2xl border-2 border-dark-surface bg-bb-mint p-6 ${spanClass}`}
                >
                  {/* Icon */}
                  <div
                    className="mb-5 flex h-9 w-9 items-center justify-center rounded-lg"
                    style={{ backgroundColor: "rgba(232,160,32,0.12)", color: "var(--bb-amber)" }}
                  >
                    <Icon size={18} strokeWidth={1.6} />
                  </div>

                  {/* Title */}
                  <h3 className="mb-2 font-mono text-sm font-semibold leading-snug text-bb-dark-bg">
                    {svc.title}
                  </h3>

                  {/* Description */}
                  <p className="font-mono text-xs text-bb-dark-bg/55 leading-relaxed mb-4">
                    {svc.description}
                  </p>

                  {/* Deliverables */}
                  <div className="mt-auto flex flex-wrap gap-2">
                    {svc.deliverables.map((d) => (
                      <span
                        key={d}
                        className="rounded-full border-2 border-dark-surface px-3 py-0.5 font-mono text-[10px] text-bb-dark-bg/40"
                      >
                        {d}
                      </span>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>

          <div className="mt-3 flex items-center px-2 py-3 border-t border-bb-dark-bg/10">
            <p className="font-mono text-xs text-bb-dark-bg/40 tracking-wide">
              All services are tailored for East African markets — not copy-pasted from a Western playbook.
            </p>
          </div>
        </div>

      </div>
    </section>
  );
}