import { NextRequest, NextResponse } from 'next/server';

/**
 * app/api/contact/route.ts
 *
 * Acts as a proxy between the Next.js frontend and the Django comms API.
 * The form POSTs here (camelCase), we remap to snake_case and forward to Django.
 * Django handles persistence + email notifications (Epic 4).
 *
 * Set in binbyte-web/.env.local:
 *   COMMS_API_URL=http://localhost:8000        ← dev
 *   COMMS_API_URL=https://api.binbyte.co.ke   ← production
 *
 * COMMS_API_URL is server-only (no NEXT_PUBLIC_) — never exposed to the browser.
 */

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const {
      fullName,
      email,
      company,
      projectType,
      budgetRange,
      description,
      howHeard,
      // legacy field name support
      howDidYouHear,
    } = body;

    // ── Basic validation ────────────────────────────────────────────────────
    if (!fullName || !email || !description) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 });
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json({ error: 'Invalid email address' }, { status: 400 });
    }

    // ── Remap camelCase → snake_case for Django ─────────────────────────────
    const djangoPayload = {
      full_name:    fullName,
      email:        email,
      company:      company      ?? '',
      project_type: projectType  ?? '',
      budget_range: budgetRange  ?? '',
      description:  description,
      how_heard:    howHeard ?? howDidYouHear ?? '',
    };

    // ── Dev mode — no Django URL configured ─────────────────────────────────
    const COMMS_API_URL = process.env.COMMS_API_URL;

    if (!COMMS_API_URL) {
      console.warn('[route.ts] COMMS_API_URL not set — logging submission locally.');
      console.log('[ContactForm] Payload that would be sent to Django:', djangoPayload);
      return NextResponse.json({ success: true, dev: true });
    }

    // ── Forward to Django ────────────────────────────────────────────────────
    const djangoRes = await fetch(`${COMMS_API_URL}/api/contacts/inquiries/`, {
      method:  'POST',
      headers: { 'Content-Type': 'application/json' },
      body:    JSON.stringify(djangoPayload),
    });

    // ── Django validation errors (400) ───────────────────────────────────────
    if (djangoRes.status === 400) {
      const djangoErrors = await djangoRes.json();
      console.warn('[route.ts] Django validation errors:', djangoErrors);

      // Remap snake_case error keys back to camelCase for the frontend
      const DJANGO_TO_CAMEL: Record<string, string> = {
        full_name:    'fullName',
        email:        'email',
        company:      'company',
        project_type: 'projectType',
        budget_range: 'budgetRange',
        description:  'description',
        how_heard:    'howHeard',
      };

      const remapped: Record<string, string> = {};
      for (const [key, messages] of Object.entries(djangoErrors)) {
        const camelKey = DJANGO_TO_CAMEL[key] ?? key;
        remapped[camelKey] = Array.isArray(messages)
          ? (messages as string[])[0]
          : (messages as string);
      }

      return NextResponse.json({ error: 'Validation failed', errors: remapped }, { status: 400 });
    }

    // ── Rate limited ─────────────────────────────────────────────────────────
    if (djangoRes.status === 429) {
      return NextResponse.json(
        { error: 'Too many submissions. Please wait a moment and try again.' },
        { status: 429 },
      );
    }

    // ── Any other Django error ───────────────────────────────────────────────
    if (!djangoRes.ok) {
      console.error(`[route.ts] Django API error: ${djangoRes.status}`);
      return NextResponse.json({ error: 'Failed to submit inquiry' }, { status: 500 });
    }

    // ── Success ──────────────────────────────────────────────────────────────
    const result = await djangoRes.json();
    console.log(`[route.ts] Inquiry created: ${result.id}`);

    return NextResponse.json({ success: true, id: result.id });

  } catch (err) {
    console.error('[route.ts] Unexpected error:', err);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}