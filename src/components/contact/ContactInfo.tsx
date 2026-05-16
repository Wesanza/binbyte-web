import Link from 'next/link';

const TRUST_BULLETS = [
  'Every submission reviewed personally',
  'No spam, no cold pitches',
  "If it's not a fit, we'll say so honestly",
];

const SERVICES_OFFERED = [
  'SaaS Platform Development',
  'Fintech & Payment Systems',
  'Marketing, SEO & Growth',
  'Infrastructure & DevOps',
  'Internal Tools & Dashboards',
  'Data & ML Systems',
];

const MailIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <rect x="2" y="4" width="20" height="16" rx="2" />
    <path d="m2 7 10 7 10-7" />
  </svg>
);

const LocationIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7z" />
    <circle cx="12" cy="9" r="2.5" />
  </svg>
);

const ClockIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="10" />
    <path d="M12 6v6l4 2" />
  </svg>
);

export function ContactInfo() {
  return (
    <div className="space-y-5">

      {/* Header card */}
      <div className="rounded-2xl border border-bb-dark-border bg-bb-dark-surface p-7">
        <span className="label-eyebrow mb-4 block" style={{ color: "var(--bb-forest)", opacity: 0.7 }}>
          Get in Touch
        </span>
        <h2
          className="font-display font-bold leading-tight text-bb-mint"
          style={{ fontSize: "clamp(20px, 2vw, 26px)", letterSpacing: "-0.025em" }}
        >
          Let&apos;s build something{' '}
          <span className="text-bb-fern">real</span>.
        </h2>
        <p className="mt-3 text-sm leading-relaxed text-bb-sage-mid">
          Whether you&apos;re validating an idea or scaling an existing system,
          we&apos;re straightforward about what we can deliver — and how.
        </p>

        {/* Contact details */}
        <div className="mt-6 space-y-3 border-t border-bb-dark-border pt-6">
          <ContactDetail icon={<MailIcon />}     label="Email"         value="hello@binbyte.co.ke" href="mailto:hello@binbyte.co.ke" />
          <ContactDetail icon={<LocationIcon />} label="Location"      value="Nairobi, Kenya" />
          <ContactDetail icon={<ClockIcon />}    label="Response time" value="Within 24 hours" />
        </div>
      </div>

      {/* Trust signals */}
      <div className="rounded-2xl border border-bb-dark-border bg-bb-dark-surface p-7">
        <span className="label-eyebrow mb-4 block" >
          Our Commitment
        </span>
        <ul className="space-y-3">
          {TRUST_BULLETS.map((bullet) => (
            <li key={bullet} className="flex items-start gap-3 text-sm text-bb-sage-mid">
              {/* <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-bb-forest/30">
                <span className="h-1.5 w-1.5 rounded-full bg-bb-fern" />
              </span> */}
              {bullet}
            </li>
          ))}
        </ul>
      </div>

      {/* Services we handle */}
      <div className="rounded-2xl border border-bb-dark-border bg-bb-dark-surface p-7">
        <span className="label-eyebrow mb-4 block">What We Handle</span>
        <div className="flex flex-wrap gap-2">
          {SERVICES_OFFERED.map((s) => (
            <span
              key={s}
              className="rounded-full border border-bb-dark-border px-3 py-1 font-sans text-xs text-bb-sage-mid"
            >
              {s}
            </span>
          ))}
        </div>
        <p className="mt-4 text-xs text-bb-sage-mid/60">
          Not sure if we&apos;re the right fit?{' '}
          <Link
            href="mailto:hello@binbyte.co.ke"
            className="text-bb-fern underline underline-offset-2 hover:text-bb-mint"
          >
            Ask us anyway.
          </Link>
        </p>
      </div>
    </div>
  );
}

function ContactDetail({
  icon,
  label,
  value,
  href,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
  href?: string;
}) {
  return (
    <div className="flex items-center gap-3">
      <span
        className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-bb-dark-border bg-bb-dark-bg text-bb-fern"
      >
        {icon}
      </span>
      <div>
        <p className="font-sans text-[10px] tracking-widest uppercase text-bb-sage-mid/60">{label}</p>
        {href ? (
          <a href={href} className="text-sm text-bb-mint transition-colors hover:text-bb-fern">
            {value}
          </a>
        ) : (
          <p className="text-sm text-bb-mint">{value}</p>
        )}
      </div>
    </div>
  );
}

export default ContactInfo;