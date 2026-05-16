'use server';

/**
 * app/contact/actions.ts — Epic 6, Story 6.1
 *
 * Replaced Resend direct call with a POST to the Django comms API.
 * Field-level errors from Django are mapped back to ContactFormState.errors
 * so the existing ContactForm.tsx UX (inline field errors, success banner)
 * is completely unchanged.
 *
 * Story 6.2: app/api/contact/route.ts has been deleted.
 * Verify with: grep -r "/api/contact" apps/web --include="*.ts" --include="*.tsx"
 */

export type ContactFormState = {
  status: 'idle' | 'success' | 'error';
  message: string;
  errors?: Record<string, string>;
};

export type ContactFormData = {
  fullName: string;
  email: string;
  company?: string;
  projectType: string;
  budgetRange: string;
  description: string;
  howHeard?: string;
};

// ── Field name mapping ────────────────────────────────────────────────────────
// Next.js form uses camelCase; Django API uses snake_case.
// We map both directions so error keys from Django surface on the right fields.

const NEXTJS_TO_DJANGO: Record<string, string> = {
  fullName:    'full_name',
  email:       'email',
  company:     'company',
  projectType: 'project_type',
  budgetRange: 'budget_range',
  description: 'description',
  howHeard:    'how_heard',
};

const DJANGO_TO_NEXTJS: Record<string, string> = Object.fromEntries(
  Object.entries(NEXTJS_TO_DJANGO).map(([k, v]) => [v, k])
);

// ── Client-side validation (runs before the network call) ─────────────────────
function validateForm(data: ContactFormData): Record<string, string> {
  const errors: Record<string, string> = {};

  if (!data.fullName || data.fullName.trim().length < 2) {
    errors.fullName = 'Full name must be at least 2 characters.';
  }
  if (!data.email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) {
    errors.email = 'Please enter a valid email address.';
  }
  if (!data.projectType) {
    errors.projectType = 'Please select a project type.';
  }
  if (!data.budgetRange) {
    errors.budgetRange = 'Please select a budget range.';
  }
  if (!data.description || data.description.trim().length < 20) {
    errors.description = 'Please describe your project (at least 20 characters).';
  }

  return errors;
}

// ── Main server action ────────────────────────────────────────────────────────
export async function submitContactForm(
  _prevState: ContactFormState,
  formData: FormData,
): Promise<ContactFormState> {

  // 1. Extract form values
  const data: ContactFormData = {
    fullName:    formData.get('fullName')    as string,
    email:       formData.get('email')       as string,
    company:     formData.get('company')     as string,
    projectType: formData.get('projectType') as string,
    budgetRange: formData.get('budgetRange') as string,
    description: formData.get('description') as string,
    howHeard:    formData.get('howHeard')    as string,
  };

  // 2. Client-side validation — avoids a network round-trip for obvious errors
  const clientErrors = validateForm(data);
  if (Object.keys(clientErrors).length > 0) {
    return { status: 'error', message: 'Please fix the errors below.', errors: clientErrors };
  }

  // 3. Build snake_case payload for Django
  const payload: Record<string, string> = {
    full_name:    data.fullName,
    email:        data.email,
    company:      data.company     ?? '',
    project_type: data.projectType,
    budget_range: data.budgetRange,
    description:  data.description,
    how_heard:    data.howHeard    ?? '',
  };

  // 4. Dev mode — no API URL set
  const API_URL = process.env.NEXT_PUBLIC_API_URL;
console.log('ENV CHECK:', process.env.NEXT_PUBLIC_API_URL)
  if (!API_URL) {
    console.warn('[actions] NEXT_PUBLIC_API_URL not set — simulating success in dev.');
    await new Promise((r) => setTimeout(r, 600));
    return {
      status:  'success',
      message: "Your inquiry has been received. We'll respond within 24 hours.",
    };
  }

  // 5. POST to Django
  try {
    const res = await fetch(`${API_URL}/api/contacts/inquiries/`, {
      method:  'POST',
      headers: { 'Content-Type': 'application/json' },
      body:    JSON.stringify(payload),
    });

    // 5a. Validation errors from Django (400)
    if (res.status === 400) {
      const djangoErrors: Record<string, string[]> = await res.json();

      // Remap snake_case Django keys → camelCase Next.js field names
      const mappedErrors: Record<string, string> = {};
      for (const [djangoKey, messages] of Object.entries(djangoErrors)) {
        const nextKey = DJANGO_TO_NEXTJS[djangoKey] ?? djangoKey;
        mappedErrors[nextKey] = Array.isArray(messages) ? messages[0] : messages;
      }

      return {
        status:  'error',
        message: 'Please fix the errors below.',
        errors:  mappedErrors,
      };
    }

    // 5b. Rate limited (429)
    if (res.status === 429) {
      return {
        status:  'error',
        message: 'Too many submissions. Please wait a moment and try again.',
      };
    }

    // 5c. Any other non-2xx
    if (!res.ok) {
      console.error(`[actions] Django API error: ${res.status}`);
      throw new Error(`API responded with ${res.status}`);
    }

    // 5d. Success
    return {
      status:  'success',
      message: "Your inquiry has been received. We'll respond within 24 hours.",
    };

  } catch (err) {
    console.error('[actions] submitContactForm error:', err);
    return {
      status:  'error',
      message: 'Something went wrong. Please try emailing us directly at hello@binbyte.co.ke',
    };
  }
}