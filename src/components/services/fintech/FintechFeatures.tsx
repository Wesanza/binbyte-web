import SectionLabel from "@/components/ui/SectionLabel";

const MPESA_FEATURES = [
  { title: "STK Push", description: "Trigger payment prompts directly on customer phones. Seamless checkout with real-time confirmation." },
  { title: "C2B (Customer to Business)", description: "Accept payments via paybill and buy goods. Full webhook handling and transaction reconciliation." },
  { title: "B2C (Business to Customer)", description: "Disburse funds, pay salaries, send refunds, and settle commissions at scale." },
  { title: "Webhook Management", description: "Reliable callback handling with retry logic, idempotency, and full audit trails." },
];

const AT_FEATURES = [
  { title: "SMS Messaging", description: "Bulk SMS, transactional notifications, and two-way messaging with delivery receipts." },
  { title: "USSD Applications", description: "Build menu-driven USSD flows for feature phone users — no smartphone required." },
  { title: "Voice Calls", description: "Automated IVR, call masking, and outbound dialling for customer engagement." },
  { title: "Airtime API", description: "Programmatic airtime disbursement as incentives, rewards, or staff benefits." },
];

function FeatureTray({ badge, sub, features }: { badge: string; sub: string; features: { title: string; description: string }[] }) {
  return (
    <div
      className="rounded-2xl border-2 border-dark-surface p-3"
      style={{ backgroundColor: "rgba(15,30,24,0.04)" }}
    >
      {/* Tray header */}
      <div className="flex items-center gap-3 px-2 py-3 mb-1">
        <span className="rounded-full bg-bb-dark-bg text-bb-mint font-mono text-xs font-semibold tracking-widest uppercase px-4 py-1.5">
          {badge}
        </span>
        <span className="font-mono text-[10px] tracking-widest uppercase text-bb-dark-bg/30">
          {sub}
        </span>
      </div>

      {/* Cards */}
      <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-4">
        {features.map((f) => (
          <div
            key={f.title}
            className="flex flex-col rounded-2xl border-2 border-dark-surface bg-bb-mint p-5"
          >
            <h3 className="font-mono text-sm font-semibold text-bb-dark-bg leading-snug mb-2">
              {f.title}
            </h3>
            <p className="font-mono text-xs text-bb-dark-bg/55 leading-relaxed">
              {f.description}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function FintechFeatures() {
  return (
    <section className="section-py section-px relative overflow-hidden bg-background">
      <div className="relative mx-auto max-w-7xl space-y-4">

        <div className="mb-4">
          <SectionLabel>Integrations</SectionLabel>
          <div className="mt-3">
            <h2
              className="font-display font-bold text-bb-dark-bg"
              style={{ fontSize: "clamp(28px, 4vw, 48px)", letterSpacing: "-0.02em", lineHeight: "1.1" }}
            >
              What We Wire Up
            </h2>
          </div>
        </div>

        <FeatureTray
          badge="M-PESA Daraja"
          sub="Safaricom API Integration"
          features={MPESA_FEATURES}
        />

        <FeatureTray
          badge="Africa's Talking"
          sub="Communications API"
          features={AT_FEATURES}
        />

      </div>
    </section>
  );
}