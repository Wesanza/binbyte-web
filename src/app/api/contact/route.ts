import { NextRequest, NextResponse } from 'next/server';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { fullName, email, company, projectType, budgetRange, description, howDidYouHear } =
      body;

    // Basic validation
    if (!fullName || !email || !description) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 });
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return NextResponse.json({ error: 'Invalid email address' }, { status: 400 });
    }

    const RESEND_API_KEY = process.env.RESEND_API_KEY;

    if (!RESEND_API_KEY) {
      // Dev mode: log and return success
      console.log('[ContactForm] Submission received (no Resend key configured):');
      console.log({ fullName, email, company, projectType, budgetRange, description, howDidYouHear });
      return NextResponse.json({ success: true, dev: true });
    }

    const emailBody = `
New inquiry from BinByte.co.ke

━━━━━━━━━━━━━━━━━━━━━━━━━━━
CONTACT DETAILS
━━━━━━━━━━━━━━━━━━━━━━━━━━━
Name:          ${fullName}
Email:         ${email}
Company:       ${company || 'Not provided'}

━━━━━━━━━━━━━━━━━━━━━━━━━━━
PROJECT DETAILS
━━━━━━━━━━━━━━━━━━━━━━━━━━━
Project Type:  ${projectType || 'Not specified'}
Budget Range:  ${budgetRange || 'Not specified'}
Referral:      ${howDidYouHear || 'Not specified'}

Description:
${description}

━━━━━━━━━━━━━━━━━━━━━━━━━━━
Submitted via binbyte.co.ke/contact
    `.trim();

    const resendResponse = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${RESEND_API_KEY}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: 'BinByte Website <noreply@binbyte.co.ke>',
        to: ['hello@binbyte.co.ke'],
        reply_to: email,
        subject: `New Inquiry: ${projectType || 'General'} — ${fullName}`,
        text: emailBody,
      }),
    });

    if (!resendResponse.ok) {
      const error = await resendResponse.text();
      console.error('[ContactForm] Resend error:', error);
      return NextResponse.json({ error: 'Failed to send email' }, { status: 500 });
    }

    return NextResponse.json({ success: true });
  } catch (err) {
    console.error('[ContactForm] Unexpected error:', err);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
