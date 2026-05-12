'use client';

import { useActionState, useEffect, useRef } from 'react';
import { submitContactForm, ContactFormState } from '@/app/contact/actions';

const PROJECT_TYPES = [
  'SaaS Platform Development',
  'Fintech & Payment Integration',
  'Marketing, SEO & Growth',
  'Internal Tools & Dashboards',
  'API Development & Integrations',
  'Data & ML Systems',
  'Infrastructure & DevOps',
];

const BUDGET_RANGES = [
  'Under $5,000',
  '$5,000 – $15,000',
  '$15,000 – $50,000',
  '$50,000 – $100,000',
  '$100,000+',
];

const HOW_HEARD_OPTIONS = [
  'Google Search',
  'LinkedIn',
  'Twitter / X',
  'Referral from someone',
  'Saw your product (Trato, etc.)',
  'Other',
];

const initialState: ContactFormState = {
  status: 'idle',
  message: '',
};

export default function ContactForm() {
  const [state, formAction, isPending] = useActionState(submitContactForm, initialState);
  const formRef = useRef<HTMLFormElement>(null);

  useEffect(() => {
    if (state.status === 'success' && formRef.current) {
      formRef.current.reset();
    }
  }, [state.status]);

  const fieldError = (field: string) => state.errors?.[field];

  return (
    <form ref={formRef} action={formAction} noValidate className="space-y-6">

      {/* Success Banner */}
      {state.status === 'success' && (
        <div className="rounded-xl border border-bb-forest/40 bg-bb-forest/10 px-5 py-4">
          <div className="flex items-start gap-3">
            <span className="mt-0.5 text-bb-forest">✓</span>
            <div>
              <p className="font-display text-sm font-medium text-bb-dark-bg">Inquiry sent successfully</p>
              <p className="mt-0.5 text-xs text-bb-charcoal">{state.message}</p>
            </div>
          </div>
        </div>
      )}

      {/* Top-level error */}
      {state.status === 'error' && !state.errors && (
        <div className="rounded-xl border border-red-300 bg-red-50 px-5 py-4">
          <p className="text-sm text-red-600">{state.message}</p>
        </div>
      )}

      {/* Row 1: Full Name + Email */}
      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Full Name"      name="fullName" type="text"  placeholder="Amara Osei"           required error={fieldError('fullName')} />
        <Field label="Email Address"  name="email"    type="email" placeholder="amara@company.co.ke"  required error={fieldError('email')} />
      </div>

      {/* Row 2: Company */}
      <Field label="Company / Organisation" name="company" type="text" placeholder="Acme Ltd (optional)" error={fieldError('company')} />

      {/* Row 3: Project Type + Budget */}
      <div className="grid gap-5 sm:grid-cols-2">
        <SelectField label="Project Type"  name="projectType"  options={PROJECT_TYPES}   placeholder="Select type..."  required error={fieldError('projectType')} />
        <SelectField label="Budget Range"  name="budgetRange"  options={BUDGET_RANGES}   placeholder="Select range..." required error={fieldError('budgetRange')} />
      </div>

      {/* Row 4: Description */}
      <div className="space-y-2">
        <label className="label-eyebrow text-bb-dark-bg">
          Project Description <span className="text-bb-forest">*</span>
        </label>
        <textarea
          name="description"
          rows={5}
          placeholder="Tell us what you're building, the problem you're solving, and any constraints or timeline you have in mind..."
          className={`w-full resize-none rounded-xl border bg-white px-4 py-3  text-sm text-bb-dark-bg placeholder:text-bb-charcoal/40 outline-none transition-all duration-200 focus:border-bb-forest focus:ring-1 focus:ring-bb-forest/20 ${
            fieldError('description') ? 'border-red-400' : 'border-bb-dark-border/30'
          }`}
        />
        {fieldError('description') && (
          <p className="text-xs text-red-500">{fieldError('description')}</p>
        )}
      </div>

      {/* Row 5: How heard */}
      <SelectField
        label="How did you hear about us?"
        name="howHeard"
        options={HOW_HEARD_OPTIONS}
        placeholder="Select... (optional)"
        error={fieldError('howHeard')}
      />

      {/* Submit */}
      <button
        type="submit"
        disabled={isPending}
        className="group relative w-full overflow-hidden rounded-full bg-bb-dark-bg px-8 py-4 font-display text-sm font-medium tracking-widest text-bb-mint uppercase transition-all duration-300 hover:bg-bb-deep-forest disabled:cursor-not-allowed disabled:opacity-60"
      >
        <span className={`transition-opacity duration-200 ${isPending ? 'opacity-0' : 'opacity-100'}`}>
          Send Inquiry →
        </span>
        {isPending && (
          <span className="absolute inset-0 flex items-center justify-center">
            <span className="h-4 w-4 animate-spin rounded-full border-2 border-bb-mint/30 border-t-bb-mint" />
          </span>
        )}
      </button>

      <p className="text-center text-xs text-bb-mint/50">
        No spam. No cold pitches. Every submission reviewed personally.
      </p>
    </form>
  );
}

/* ── Sub-components ── */

function Field({
  label, name, type, placeholder, required, error,
}: {
  label: string; name: string; type: string; placeholder?: string; required?: boolean; error?: string;
}) {
  return (
    <div className="space-y-2">
      <label className="label-eyebrow text-bb-dark-bg">
        {label} {required && <span className="text-bb-forest">*</span>}
      </label>
      <input
        type={type}
        name={name}
        placeholder={placeholder}
        className={`w-full rounded-xl border bg-white px-4 py-3  text-sm text-bb-dark-bg placeholder:text-bb-charcoal/40 outline-none transition-all duration-200 focus:border-bb-forest focus:ring-1 focus:ring-bb-forest/20 ${
          error ? 'border-red-400' : 'border-bb-dark-border/30'
        }`}
      />
      {error && <p className="text-xs text-red-500">{error}</p>}
    </div>
  );
}

function SelectField({
  label, name, options, placeholder, required, error,
}: {
  label: string; name: string; options: string[]; placeholder?: string; required?: boolean; error?: string;
}) {
  return (
    <div className="space-y-2">
      <label className="label-eyebrow text-bb-dark-bg">
        {label} {required && <span className="text-bb-forest">*</span>}
      </label>
      <select
        name={name}
        defaultValue=""
        className={`w-full rounded-xl border bg-white px-4 py-3  text-sm text-bb-dark-bg outline-none transition-all duration-200 focus:border-bb-forest focus:ring-1 focus:ring-bb-forest/20 ${
          error ? 'border-red-400' : 'border-bb-dark-border/30'
        }`}
      >
        <option value="" disabled className="text-bb-charcoal/40">
          {placeholder}
        </option>
        {options.map((opt) => (
          <option key={opt} value={opt} className="text-bb-dark-bg">
            {opt}
          </option>
        ))}
      </select>
      {error && <p className="text-xs text-red-500">{error}</p>}
    </div>
  );
}