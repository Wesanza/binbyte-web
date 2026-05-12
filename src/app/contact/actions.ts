// 'use server';
// import { NextRequest, NextResponse } from 'next/server';

export const dynamic = 'force-static';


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

export async function submitContactForm(
  _prevState: ContactFormState,
  formData: FormData
): Promise<ContactFormState> {
  const data: ContactFormData = {
    fullName: formData.get('fullName') as string,
    email: formData.get('email') as string,
    company: formData.get('company') as string,
    projectType: formData.get('projectType') as string,
    budgetRange: formData.get('budgetRange') as string,
    description: formData.get('description') as string,
    howHeard: formData.get('howHeard') as string,
  };

  const errors = validateForm(data);

  if (Object.keys(errors).length > 0) {
    return {
      status: 'error',
      message: 'Please fix the errors below.',
      errors,
    };
  }

  try {
    const RESEND_API_KEY = process.env.RESEND_API_KEY;

    if (!RESEND_API_KEY) {
      // In development without API key, simulate success
      console.log('Contact form submission (no Resend key):', data);
      await new Promise((r) => setTimeout(r, 800)); // simulate network
      return {
        status: 'success',
        message: "Your inquiry has been received. We'll respond within 24 hours.",
      };
    }

    const emailBody = `
New Contact Form Submission — BinByte Engineering
=================================================

Name:         ${data.fullName}
Email:        ${data.email}
Company:      ${data.company || 'Not provided'}
Project Type: ${data.projectType}
Budget Range: ${data.budgetRange}
How Heard:    ${data.howHeard || 'Not provided'}

Project Description:
${data.description}
    `.trim();

    const res = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${RESEND_API_KEY}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: 'BinByte Contact <noreply@binbyte.co.ke>',
        to: ['hello@binbyte.co.ke'],
        reply_to: data.email,
        subject: `New Inquiry: ${data.projectType} — ${data.fullName}`,
        text: emailBody,
      }),
    });

    if (!res.ok) {
      throw new Error(`Resend API error: ${res.status}`);
    }

    return {
      status: 'success',
      message: "Your inquiry has been received. We'll respond within 24 hours.",
    };
  } catch (err) {
    console.error('Contact form error:', err);
    return {
      status: 'error',
      message: 'Something went wrong. Please try emailing us directly at hello@binbyte.co.ke',
    };
  }
}
