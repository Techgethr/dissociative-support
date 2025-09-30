import { NextRequest, NextResponse } from 'next/server';
import { withAuth } from '@workos-inc/authkit-nextjs';
import { Resend } from 'resend';
import { ConvexHttpClient } from 'convex/browser';
import { api } from '../../../convex/_generated/api';

export async function POST(req: NextRequest) {
  const { user, accessToken } = await withAuth();
  if (!user) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const resendApiKey = process.env.RESEND_API_KEY;
  const fromEmail = process.env.RESEND_FROM_EMAIL;
  const convexUrl = process.env.NEXT_PUBLIC_CONVEX_URL;
  if (!resendApiKey || !fromEmail || !convexUrl) {
    return NextResponse.json({ error: 'Missing email configuration' }, { status: 500 });
  }

  try {
    const convex = new ConvexHttpClient(convexUrl);
    if (accessToken) {
      convex.setAuth(accessToken);
    }
    const contacts = await convex.query(api.myFunctions.listContacts, {});

    if (!contacts || contacts.length === 0) {
      return NextResponse.json({ sent: 0 });
    }

    const resend = new Resend(resendApiKey);
    const subject = 'Support needed';
    const text = `Your contact just signed in and may need support. This is an automated notification.`;

    let sent = 0;
    for (const c of contacts as Array<{ email: string }>) {
      if (!c.email) continue;
      await resend.emails.send({ from: fromEmail, to: c.email, subject, text });
      sent += 1;
    }
    return NextResponse.json({ sent });
  } catch (e) {
    return NextResponse.json({ error: 'Failed to notify' }, { status: 500 });
  }
}


