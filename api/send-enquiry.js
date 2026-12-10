import nodemailer from 'nodemailer';

function escapeHtml(value) {
  return String(value ?? '-')
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

function sanitizeHeader(value) {
  return String(value ?? '').replace(/[\r\n]+/g, ' ').trim();
}

function parseBody(req) {
  if (!req.body) return {};
  if (typeof req.body === 'string') {
    try {
      return JSON.parse(req.body);
    } catch {
      return {};
    }
  }
  return req.body;
}

function buildHtmlEmail({ subject, fields }) {
  const rows = Object.entries(fields)
    .map(([key, value], index) => {
      const bg = index % 2 === 0 ? '#ffffff' : '#f9fafb';
      return `<tr style="background:${bg};">
        <td style="padding:10px 14px;border-bottom:1px solid #e5e7eb;font-weight:600;color:#374151;width:36%;font-size:13px;">${escapeHtml(key)}</td>
        <td style="padding:10px 14px;border-bottom:1px solid #e5e7eb;color:#111827;font-size:13px;">${escapeHtml(value)}</td>
      </tr>`;
    })
    .join('');

  return `<!DOCTYPE html>
<html>
  <body style="margin:0;padding:20px;background:#f3f4f6;font-family:Segoe UI,Arial,sans-serif;">
    <div style="max-width:620px;margin:0 auto;background:#ffffff;border:1px solid #e5e7eb;border-radius:10px;overflow:hidden;">
      <div style="background:#111827;color:#ffffff;padding:18px 22px;border-bottom:3px solid #dc2626;">
        <div style="font-size:12px;letter-spacing:0.08em;text-transform:uppercase;color:#f87171;font-weight:700;">Dlight Travel Mates</div>
        <div style="font-size:18px;font-weight:700;margin-top:4px;">${escapeHtml(subject)}</div>
      </div>
      <div style="padding:18px 22px;">
        <table style="width:100%;border-collapse:collapse;border:1px solid #e5e7eb;">
          ${rows}
        </table>
      </div>
      <div style="padding:12px 22px;background:#f9fafb;border-top:1px solid #e5e7eb;font-size:12px;color:#6b7280;">
        Sent directly from the Dlight Travel Mates website.
      </div>
    </div>
  </body>
</html>`;
}

function buildTextEmail({ subject, fields }) {
  const lines = [subject, '='.repeat(Math.min(subject.length, 60)), ''];
  for (const [key, value] of Object.entries(fields)) {
    lines.push(`${key}: ${String(value ?? '-')}`);
  }
  return lines.join('\n');
}

/**
 * Vercel Serverless Function: sends booking/contact website enquiries directly via Gmail SMTP.
 */
export default async function handler(req, res) {
  if (req.method === 'OPTIONS') {
    return res.status(200).json({ ok: true });
  }

  if (req.method !== 'POST') {
    return res.status(405).json({ ok: false, error: 'Method not allowed.' });
  }

  const body = parseBody(req);
  if (body._honey) {
    return res.status(200).json({ ok: true, filtered: true });
  }

  const subject = sanitizeHeader(body.subject);
  const replyTo = sanitizeHeader(body.replyTo);
  const fields = body.fields && typeof body.fields === 'object' ? body.fields : null;

  if (!subject || !fields || Object.keys(fields).length === 0) {
    return res.status(400).json({ ok: false, error: 'Missing required enquiry details.' });
  }

  const gmailUser = (process.env.GMAIL_USER || 'delighttravelmates@gmail.com').trim();
  const gmailAppPassword = (process.env.GMAIL_APP_PASSWORD || '').replace(/\s+/g, '');
  const recipientEmail = (process.env.ENQUIRY_TO_EMAIL || gmailUser).trim();

  if (!gmailAppPassword) {
    return res.status(501).json({
      ok: false,
      configured: false,
      error: 'Gmail App Password (GMAIL_APP_PASSWORD) is not configured in Vercel.',
    });
  }

  try {
    const transporter = nodemailer.createTransport({
      service: 'gmail',
      auth: {
        user: gmailUser,
        pass: gmailAppPassword,
      },
    });

    const mailOptions = {
      from: `"Dlight Travel Mates Website" <${gmailUser}>`,
      to: recipientEmail,
      subject,
      text: buildTextEmail({ subject, fields }),
      html: buildHtmlEmail({ subject, fields }),
    };

    if (replyTo && replyTo.includes('@')) {
      mailOptions.replyTo = replyTo;
    }

    const info = await transporter.sendMail(mailOptions);
    return res.status(200).json({
      ok: true,
      sent: true,
      deliveryMethod: 'vercel-gmail',
      messageId: info.messageId,
    });
  } catch (error) {
    console.error('Vercel Gmail SMTP dispatch failed:', error);
    return res.status(502).json({
      ok: false,
      configured: true,
      error: 'Unable to send email through Gmail SMTP right now. Please try WhatsApp.',
    });
  }
}

