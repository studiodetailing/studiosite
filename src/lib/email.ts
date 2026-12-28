import { Resend } from 'resend';

export async function sendContactNotification(contact: {
  name: string;
  email: string;
  phone?: string;
  message: string;
}): Promise<void> {
  const apiKey = process.env.RESEND_API_KEY?.trim();
  if (!apiKey) {
    console.warn('RESEND_API_KEY not set — skipping notification email');
    return;
  }

  const fromEmail = process.env.RESEND_FROM_EMAIL?.trim() || 'onboarding@resend.dev';
  const notifyEmail = process.env.RESEND_NOTIFY_EMAIL?.trim() || 'admin@eveningcodes.com';
  const resend = new Resend(apiKey);

  try {
    await resend.emails.send({
      from: fromEmail,
      to: notifyEmail,
      subject: `New Enquiry — The Detailing Studio (${contact.name})`,
      html: `
        <h3>New Contact Form Submission</h3>
        <p><b>Name:</b> ${escapeHtml(contact.name)}</p>
        <p><b>Email:</b> ${escapeHtml(contact.email)}</p>
        <p><b>Phone:</b> ${escapeHtml(contact.phone || '-')}</p>
        <p><b>Message:</b> ${escapeHtml(contact.message)}</p>
      `,
    });
  } catch (err) {
    // Best-effort email — DB save is the source of truth
    console.error('Failed to send Resend notification email:', err);
  }
}

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}
