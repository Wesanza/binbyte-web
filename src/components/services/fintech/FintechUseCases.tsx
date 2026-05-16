import SectionLabel from "@/components/ui/SectionLabel";

const USE_CASES = [
  {
    title: "Subscription Billing",
    description: "Automated recurring payments via M-PESA STK Push. Handle free trials, upgrades, downgrades, failed payment retries, and churn management.",
    tags: ["SaaS Billing", "Recurring", "Retry Logic"],
  },
  {
    title: "Payment Reconciliation",
    description: "Real-time transaction matching between your database and M-PESA float. Full audit trails, dispute management, and daily reconciliation reports.",
    tags: ["Reconciliation", "Audit Trail", "Reporting"],
  },
  {
    title: "Split Payments",
    description: "Route payments to multiple beneficiaries in a single transaction. Built for marketplaces, agent networks, and commission-based models.",
    tags: ["Marketplace", "Agent Network", "Commissions"],
  },
  {
    title: "USSD Commerce",
    description: "Sell products, collect payments, and serve customers with zero smartphone requirement. Feature phone compatible, works on 2G networks.",
    tags: ["USSD", "Feature Phones", "Last-Mile"],
  },
];

export default function FintechUseCases() {
  return (
    <section className="section-py section-px relative overflow-hidden bg-background">
      <div className="relative mx-auto max-w-7xl">

        <div className="mb-4">
          <SectionLabel>Common Use Cases</SectionLabel>
          <div className="mt-3">
            <h2
              className="font-display font-bold text-bb-dark-bg"
              style={{ fontSize: "clamp(28px, 4vw, 48px)", letterSpacing: "-0.02em", lineHeight: "1.1" }}
            >
              Built for Real Business Problems
            </h2>
          </div>
        </div>

        <div
          className="rounded-2xl border-2 border-dark-surface p-3"
          style={{ backgroundColor: "rgba(15,30,24,0.04)" }}
        >
          <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
            {USE_CASES.map((uc) => (
              <div
                key={uc.title}
                className="flex flex-col rounded-2xl border-2 border-dark-surface bg-bb-mint p-6"
              >
                <h3 className="font-sans text-sm font-semibold text-bb-dark-bg leading-snug mb-2">
                  {uc.title}
                </h3>
                <p className="font-sans text-xs text-bb-dark-bg/55 leading-relaxed mb-4">
                  {uc.description}
                </p>
                <div className="mt-auto flex flex-wrap gap-2">
                  {uc.tags.map((t) => (
                    <span
                      key={t}
                      className="rounded-full border-2 border-dark-surface px-3 py-0.5 font-sans text-[10px] text-bb-forest"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}