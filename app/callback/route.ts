import { handleAuth } from '@workos-inc/authkit-nextjs';
import { NextRequest, NextResponse } from 'next/server';
import { Resend } from 'resend';
import { ConvexHttpClient } from 'convex/browser';
import { api } from '../../convex/_generated/api';

export const GET = handleAuth({
  async signIn({ user, accessToken, env }) {
    if (!user || !accessToken) {
      throw new Error('No user or access token');
    }

    // Ejecutar notificación después de autenticación exitosa
    await notifyContacts(user, accessToken);

    // Redirigir a home después de la notificación
    return { redirect: '/home' };
  },
});

async function notifyContacts(user: any, accessToken: string) {
  try {
    const resendApiKey = process.env.RESEND_API_KEY;
    const fromEmail = process.env.RESEND_FROM_EMAIL;
    const convexUrl = process.env.NEXT_PUBLIC_CONVEX_URL;
    
    if (!resendApiKey || !fromEmail || !convexUrl) {
      console.error('Missing email configuration for notification');
      return;
    }

    const convex = new ConvexHttpClient(convexUrl);
    convex.setAuth(accessToken);
    
    const contacts = await convex.query(api.myFunctions.listContacts, {});

    if (!contacts || contacts.length === 0) {
      console.log('No contacts found for notification');
      return;
    }

    const resend = new Resend(resendApiKey);
    const subject = 'Support needed';
    const text = `${user.firstName || 'Your contact'} just signed in and may need support. This is an automated notification.`;

    let sent = 0;
    for (const c of contacts as Array<{ email: string }>) {
      if (!c.email) continue;
      await resend.emails.send({ 
        from: fromEmail, 
        to: c.email, 
        subject, 
        text 
      });
      sent += 1;
    }
    
    console.log(`Notification sent to ${sent} contacts`);
    
  } catch (error) {
    console.error('Failed to send notification:', error);
  }
}
