import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Mail, MapPin, Clock, Loader2, CheckCircle2 } from 'lucide-react';
import { SectionContainer } from '@/components/ui/SectionContainer';
import { PillButton } from '@/components/ui/PillButton';
import { SelectField } from '@/components/ui/SelectField';
import { fadeUp, staggerChildren, fadeIn, inViewProps } from '@/lib/animations';
import { tokens } from '@/lib/tokens';
import { cn } from '@/lib/cn';
import type { ContactFormState, ContactFormStatus } from '@/types';

// ─── Static option lists ──────────────────────────────────────────────────────

const PROJECT_TYPE_OPTIONS = [
  { value: 'saas',           label: 'SaaS Platform Development' },
  { value: 'fintech',        label: 'Fintech & Payment Integration' },
  { value: 'internal-tools', label: 'Internal Tools & Dashboards' },
  { value: 'api',            label: 'API Development & Integrations' },
  { value: 'data-ml',        label: 'Data & ML Systems' },
  { value: 'devops',         label: 'Infrastructure & DevOps' },
  { value: 'other',          label: 'Other / Not Sure Yet' },
];

const BUDGET_RANGE_OPTIONS = [
  { value: 'under-5k',   label: 'Under $5,000' },
  { value: '5k-15k',     label: '$5,000–$15,000' },
  { value: '15k-50k',    label: '$15,000–$50,000' },
  { value: '50k-plus',   label: '$50,000+' },
  { value: 'discuss',    label: "Let's discuss" },
];

// ─── Initial form state ───────────────────────────────────────────────────────

const EMPTY_FORM: ContactFormState = {
  fullName:      '',
  email:         '',
  company:       '',
  projectType:   '',
  budgetRange:   '',
  description:   '',
  referralSource:'',
};

// ─── Shared field classes (spec BB-602) ───────────────────────────────────────

const fieldCls = cn(
  'rounded-[16px] bg-white border border-slate-200/60 px-4 py-3 w-full',
  'font-sans text-[14px] text-[#0a1b33] placeholder:text-slate-400',
  'focus:outline-none focus:border-slate-400 transition-colors duration-200',
);

// ─── BB-602: Contact form ─────────────────────────────────────────────────────

function ContactForm() {
  const [form,   setForm]   = useState<ContactFormState>(EMPTY_FORM);
  const [status, setStatus] = useState<ContactFormStatus>('idle');

  const set = (field: keyof ContactFormState) =>
    (value: string) => setForm((prev) => ({ ...prev, [field]: value }));

  const handleSubmit = async () => {
    setStatus('loading');

    const endpoint = import.meta.env.VITE_CONTACT_ENDPOINT;

    try {
      if (endpoint) {
        const res = await fetch(endpoint, {
          method:  'POST',
          headers: { 'Content-Type': 'application/json' },
          body:    JSON.stringify(form),
        });
        if (!res.ok) throw new Error('Request failed');
      } else {
        // Dev mode — simulate network latency
        await new Promise((r) => setTimeout(r, 1200));
      }
      setStatus('success');
    } catch {
      setStatus('error');
    }
  };

  // ── BB-603: Success state ──────────────────────────────────────────────────
  if (status === 'success') {
    return (
      <motion.div
        variants={fadeIn}
        initial="hidden"
        animate="visible"
        className="rounded-[32px] bg-white border border-slate-200/60 p-12 text-center flex flex-col items-center gap-4"
      >
        <div className="w-14 h-14 rounded-full bg-green-50 border border-green-200/60 flex items-center justify-center">
          <CheckCircle2 size={24} className="text-green-600" />
        </div>
        <h3 className="font-display text-[22px] font-medium text-[#0a1b33]">
          We've received your inquiry.
        </h3>
        <p className={tokens.typography.bodySmall}>
          We'll respond within 24 hours.
        </p>
        <PillButton
          variant="outline"
          onClick={() => { setForm(EMPTY_FORM); setStatus('idle'); }}
          className="mt-2"
        >
          Send another inquiry
        </PillButton>
      </motion.div>
    );
  }

  const isLoading = status === 'loading';

  // ── BB-602: Form (div wrapper — no <form> tag per cross-cutting criteria) ──
  return (
    <motion.div
      variants={staggerChildren}
      {...inViewProps}
      className="flex flex-col gap-4"
    >
      {/* Row 1: Full Name + Email */}
      <motion.div variants={fadeUp} className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <input
          type="text"
          placeholder="Full Name *"
          value={form.fullName}
          onChange={(e) => set('fullName')(e.target.value)}
          className={fieldCls}
          disabled={isLoading}
        />
        <input
          type="email"
          placeholder="Email Address *"
          value={form.email}
          onChange={(e) => set('email')(e.target.value)}
          className={fieldCls}
          disabled={isLoading}
        />
      </motion.div>

      {/* Row 2: Company */}
      <motion.div variants={fadeUp}>
        <input
          type="text"
          placeholder="Company / Organisation"
          value={form.company}
          onChange={(e) => set('company')(e.target.value)}
          className={fieldCls}
          disabled={isLoading}
        />
      </motion.div>

      {/* Row 3: Project Type + Budget Range */}
      <motion.div variants={fadeUp} className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <SelectField
          value={form.projectType}
          onChange={set('projectType')}
          options={PROJECT_TYPE_OPTIONS}
          placeholder="Project Type *"
          required
        />
        <SelectField
          value={form.budgetRange}
          onChange={set('budgetRange')}
          options={BUDGET_RANGE_OPTIONS}
          placeholder="Budget Range"
        />
      </motion.div>

      {/* Row 4: Project Description */}
      <motion.div variants={fadeUp}>
        <textarea
          rows={5}
          placeholder="Project Description — tell us what you're building and what you need *"
          value={form.description}
          onChange={(e) => set('description')(e.target.value)}
          className={cn(fieldCls, 'resize-none leading-relaxed')}
          disabled={isLoading}
        />
      </motion.div>

      {/* Row 5: Referral source */}
      <motion.div variants={fadeUp}>
        <input
          type="text"
          placeholder="How did you hear about us?"
          value={form.referralSource}
          onChange={(e) => set('referralSource')(e.target.value)}
          className={fieldCls}
          disabled={isLoading}
        />
      </motion.div>

      {/* BB-603: Error message */}
      <AnimatePresence>
        {status === 'error' && (
          <motion.p
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="font-sans text-[13px] text-red-500"
          >
            Something went wrong. Please try again or email us directly at{' '}
            <a href="mailto:hello@binbyte.co.ke" className="underline">
              hello@binbyte.co.ke
            </a>
            .
          </motion.p>
        )}
      </AnimatePresence>

      {/* BB-603: Submit button */}
      <motion.div variants={fadeUp}>
        <PillButton
          variant="dark"
          fullWidth
          disabled={isLoading || !form.fullName || !form.email || !form.projectType || !form.description}
          onClick={handleSubmit}
          className="py-3.5 text-[14px] mt-1"
        >
          {isLoading
            ? <Loader2 size={16} className="animate-spin" />
            : 'Send Inquiry →'}
        </PillButton>
      </motion.div>
    </motion.div>
  );
}

// ─── BB-604: Direct contact info panel ───────────────────────────────────────

function ContactInfo() {
  return (
    <motion.div
      variants={staggerChildren}
      {...inViewProps}
      className="flex flex-col gap-8"
    >
      {/* Header */}
      <motion.div variants={fadeUp} className="flex flex-col gap-4">
        <p className={tokens.typography.eyebrow}>Contact</p>
        <h2 className="font-display text-[32px] md:text-[40px] font-medium tracking-tight text-[#0a1b33] leading-[1.1]">
          Let's Build Something Together
        </h2>
        <p className={tokens.typography.body}>
          We respond to every serious inquiry within 24 hours. Tell us what
          you're building and we'll tell you how we can help.
        </p>
      </motion.div>

      {/* Contact details */}
      <motion.div variants={fadeUp} className="flex flex-col gap-5">
        {/* Email */}
        <a
          href="mailto:hello@binbyte.co.ke"
          className="flex items-center gap-3 group"
        >
          <div className={cn(
            tokens.innerCard,
            'w-9 h-9 flex items-center justify-center shrink-0',
            'group-hover:border-slate-300 transition-colors',
          )}>
            <Mail size={15} className="text-[#0a1b33]" />
          </div>
          <span className="font-sans text-[14px] text-[#0a1b33] font-medium group-hover:underline underline-offset-2">
            hello@binbyte.co.ke
          </span>
        </a>

        {/* Location */}
        <div className="flex items-center gap-3">
          <div className={cn(tokens.innerCard, 'w-9 h-9 flex items-center justify-center shrink-0')}>
            <MapPin size={15} className="text-[#0a1b33]" />
          </div>
          <span className="font-sans text-[14px] text-[#64748b]">Nairobi, Kenya</span>
        </div>

        {/* Response time */}
        <div className="flex items-center gap-3">
          <div className={cn(tokens.innerCard, 'w-9 h-9 flex items-center justify-center shrink-0')}>
            <Clock size={15} className="text-[#0a1b33]" />
          </div>
          <span className="font-sans text-[14px] text-[#64748b]">Within 24 hours</span>
        </div>
      </motion.div>

      {/* Contact note */}
      <motion.p
        variants={fadeUp}
        className={cn(tokens.typography.bodySmall, 'italic leading-relaxed max-w-[360px]')}
      >
        We work with startups, scale-ups, and enterprises across East Africa
        and beyond. Every inquiry gets a personal response — no automated
        pipelines, no junior gatekeepers.
      </motion.p>
    </motion.div>
  );
}

// ─── BB-601: ContactSection shell ────────────────────────────────────────────

/**
 * BB-601: ContactSection — hero card shell treatment, two-column layout.
 * BB-602: ContactForm — controlled React state, div wrappers (no <form> tag).
 * BB-603: Submit button with loading spinner and success confirmation card.
 * BB-604: Direct contact info panel — mail, location, response time + note.
 */
export function ContactSection() {
  return (
    <section className="mt-10" id="contact">
      <SectionContainer>
        <div className={[tokens.cardShell, 'px-8 md:px-16 py-14'].join(' ')}>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-20 items-start">

            {/* BB-604: Left — contact info */}
            <ContactInfo />

            {/* BB-602 + BB-603: Right — form */}
            <div>
              <ContactForm />
            </div>

          </div>
        </div>
      </SectionContainer>
    </section>
  );
}
