'use client';

import SectionLabel from '@/components/ui/SectionLabel';

const testimonials = [
  {
    quote: "BinByte built our entire POS and inventory system in 8 weeks. It handles 500+ daily M-PESA transactions without a single issue. They genuinely understand how business works in Nairobi.",
    name: 'James Kamau',
    role: 'Operations Director, RetailCo Kenya',
    metric: '500+',
    metricLabel: 'daily transactions',
  },
  {
    quote: "We needed an agency that could integrate with Safaricom's Daraja API and ship fast. BinByte had our billing system live in 6 weeks. The code quality is unlike anything we\'ve seen from local firms.",
    name: 'Amina Hassan',
    role: 'CTO, FinBridge East Africa',
    metric: '6 wks',
    metricLabel: 'to production',
  },
];

export default function TestimonialsSection() {
  return (
    <section className="bg-bb-dark-surface py-24 border-b border-bb-dark-border">
      <div className="max-w-6xl mx-auto px-6 lg:px-12">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-12 gap-4">
          <div>
            <div className="mb-4">
              <SectionLabel>CLIENT FEEDBACK</SectionLabel>
            </div>
            <h2 className="font-sans font-bold text-white" style={{ fontSize: 'clamp(28px, 3.5vw, 48px)' }}>
              What Our Clients Say.
            </h2>
          </div>
          <span className="font-sans text-bb-sage-mid text-sm tracking-wider">
            15+ PRODUCTION SYSTEMS SHIPPED
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          {testimonials.map((t, i) => (
            <div key={i} className="bg-bb-dark-bg border border-bb-dark-border rounded-2xl overflow-hidden group hover:border-bb-fern/50 transition-colors duration-300">
              <div className="grid grid-cols-[1fr_auto]">
                {/* Quote + person */}
                <div className="p-8">
                  <p className="font-sans text-bb-sage-mid text-[14px] leading-relaxed mb-6 italic">
                    "{t.quote}"
                  </p>
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-bb-forest flex items-center justify-center">
                      <span className="font-sans font-bold text-bb-mint text-xs">
                        {t.name.charAt(0)}
                      </span>
                    </div>
                    <div>
                      <div className="font-sans font-semibold text-bb-mint text-sm">{t.name}</div>
                      <div className="font-sans text-bb-sage-mid text-xs">{t.role}</div>
                    </div>
                  </div>
                </div>

                {/* Metric panel */}
                <div className="bg-bb-dark-surface border-l border-bb-dark-border flex flex-col items-center justify-center p-6 min-w-[100px]">
                  <div className="font-sans font-bold text-bb-mint text-3xl leading-none">{t.metric}</div>
                  <div className="font-sans text-bb-fern text-[11px] text-center mt-1 tracking-wide">{t.metricLabel}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
