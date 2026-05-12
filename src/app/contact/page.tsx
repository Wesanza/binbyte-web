import { Metadata } from 'next';
import { localBusinessSchema } from '@/lib/structured-data-contact';
import ContactHero from '@/components/contact/ContactHero';
import ContactForm from '@/components/contact/ContactForm';
import ContactInfo from '@/components/contact/ContactInfo';

export const metadata: Metadata = {
  title: 'Contact | BinByte Engineering',
  description:
    'Reach out to BinByte Engineering. We build custom software, fintech integrations, and growth systems for African businesses. Every inquiry reviewed personally.',
  alternates: { canonical: 'https://binbyte.co.ke/contact' },
  openGraph: {
    title: 'Contact | BinByte Engineering',
    description:
      'Reach out to BinByte Engineering. We build custom software, fintech integrations, and growth systems for African businesses.',
    url: 'https://binbyte.co.ke/contact',
    siteName: 'BinByte Engineering',
    locale: 'en_KE',
    type: 'website',
  },
};

export default function ContactPage() {
  return (
    <>
      {/* JSON-LD LocalBusiness */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessSchema()) }}
      />

      <ContactHero />

      {/* Main content — continues the light background */}
      <section
        className="section-py section-px section-pb relative overflow-hidden bg-background"

      >

        <div className="relative z-10 mx-auto max-w-7xl">
          <div className="grid gap-12 lg:grid-cols-[1fr_400px] xl:grid-cols-[1fr_440px]">

            {/* Left — Form */}
            <div className='py-24'>
              <div className="mb-8">
                <span
                  className="label-eyebrow mb-3 block"
                  style={{ color: "var(--bb-forest)", opacity: 0.7 }}
                >
                  Send an Inquiry
                </span>
                <h2
                  className="font-display font-bold text-bb-dark-bg"
                  style={{ fontSize: "clamp(22px, 2.5vw, 32px)", letterSpacing: "-0.025em" }}
                >
                  Start the conversation
                </h2>
                <p className="mt-2 text-sm text-bb-charcoal">
                  Fill in the details below and we&apos;ll come back to you within 24 hours.
                </p>
              </div>

              {/* Form wrapper — mint card on light bg */}
              <div className="rounded-2xl border border-bb-dark-border/30 bg-bb-dark-surface p-7 md:p-10">
                <ContactForm />
              </div>
            </div>

            {/* Right — Info */}
            <div className="lg:sticky lg:top-24 lg:self-start">
              <ContactInfo />
            </div>

          </div>
        </div>
      </section>
    </>
  );
}