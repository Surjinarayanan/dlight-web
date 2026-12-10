import { COMPANY_INFO } from '../data/company.js';
import {
  buildMailtoUrl,
  formatBookingEmailText,
  formatContactEmailText,
} from './whatsapp.js';

/**
 * Booking & Contact Delivery Service
 * Dispatches enquiries automatically via Formspree, Web3Forms, or Vercel Serverless Gmail SMTP
 * (/api/send-enquiry) without opening an external mail app; falls back cleanly to pre-filled
 * WhatsApp & mailto links when no automated credentials are configured yet.
 */

function createEnquiryId(prefix = 'DLT') {
  const randomDigits = Math.floor(100000 + Math.random() * 900000);
  return `${prefix}-${randomDigits}`;
}

export function isAutomatedEmailDelivery(deliveryMethod) {
  return (
    deliveryMethod === 'vercel-gmail' ||
    deliveryMethod === 'formspree' ||
    deliveryMethod === 'web3forms'
  );
}

export function hasAutomatedEmailEndpoint() {
  return Boolean(
    COMPANY_INFO.formspreeEndpoint ||
      COMPANY_INFO.web3formsAccessKey ||
      import.meta.env?.VITE_VERCEL_EMAIL_CONFIGURED === 'true'
  );
}

async function dispatchEmailNotification({ subject, replyTo, fields, botField }) {
  if (botField) {
    return { deliveryMethod: 'filtered' };
  }

  if (COMPANY_INFO.formspreeEndpoint) {
    const response = await fetch(COMPANY_INFO.formspreeEndpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify({
        _subject: subject,
        _replyto: replyTo || undefined,
        ...fields,
      }),
    });

    const result = await response.json().catch(() => ({}));
    if (!response.ok) {
      const firstErr = Array.isArray(result.errors) ? result.errors[0]?.message : null;
      throw new Error(
        firstErr || result.error || 'Unable to reach Formspree right now. Please try WhatsApp.'
      );
    }

    return { deliveryMethod: 'formspree' };
  }

  if (COMPANY_INFO.web3formsAccessKey) {
    const response = await fetch('https://api.web3forms.com/submit', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify({
        access_key: COMPANY_INFO.web3formsAccessKey,
        subject,
        from_name: `${COMPANY_INFO.name} Website`,
        replyto: replyTo || undefined,
        ...fields,
      }),
    });

    const result = await response.json().catch(() => ({}));
    if (!response.ok || result.success !== true) {
      throw new Error(
        result.message || 'Unable to send email notification right now. Please try WhatsApp.'
      );
    }

    return { deliveryMethod: 'web3forms' };
  }

  if (COMPANY_INFO.vercelEmailEndpoint) {
    const response = await fetch(COMPANY_INFO.vercelEmailEndpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify({
        subject,
        replyTo: replyTo || undefined,
        fields,
        _honey: botField,
      }),
    });

    const contentType = response.headers.get('content-type') || '';
    if (!contentType.includes('application/json')) {
      return { deliveryMethod: 'handover' };
    }

    const result = await response.json().catch(() => ({}));
    if (response.ok && result.sent) {
      return { deliveryMethod: result.deliveryMethod || 'vercel-gmail' };
    }

    if (result.configured === false || response.status === 404) {
      return { deliveryMethod: 'handover' };
    }

    throw new Error(
      result.error || 'Unable to send email notification right now. Please try WhatsApp.'
    );
  }

  // No automated form endpoint configured: prepare handover cleanly with zero network errors
  return { deliveryMethod: 'handover' };
}

export async function submitBookingEnquiry(formData) {
  const referenceId = createEnquiryId('DLT');
  const submittedAt = new Date().toISOString();

  const { _honey: botField, ...cleanPayload } = formData;
  const routeLabel = `${cleanPayload.pickupLocation || '-'} to ${cleanPayload.destination || '-'}`;
  const subject = `New Booking Enquiry [${referenceId}] — ${cleanPayload.fullName} (${routeLabel})`;

  const delivery = await dispatchEmailNotification({
    subject,
    replyTo: cleanPayload.email,
    botField,
    fields: {
      'Enquiry Reference': referenceId,
      'Customer Name': cleanPayload.fullName || '-',
      'Mobile Number': cleanPayload.mobile || '-',
      Email: cleanPayload.email || '-',
      'Pickup Location': cleanPayload.pickupLocation || '-',
      Destination: cleanPayload.destination || '-',
      'Trip Type': cleanPayload.tripType || '-',
      'Pickup Date': cleanPayload.pickupDate || '-',
      'Pickup Time': cleanPayload.pickupTime || '-',
      'Return Date': cleanPayload.returnDate || '-',
      Passengers: cleanPayload.passengers || '-',
      'Vehicle Category': cleanPayload.vehicleCategory || '-',
      'Preferred Vehicle': cleanPayload.preferredVehicle || '-',
      Requirements: cleanPayload.additionalRequirements || '-',
      'Itinerary Notes': cleanPayload.message || '-',
    },
  });

  const isAutomated = isAutomatedEmailDelivery(delivery.deliveryMethod);
  const mailtoUrl = buildMailtoUrl(subject, formatBookingEmailText(cleanPayload, referenceId));

  return {
    status: isAutomated ? 'enquiry_emailed' : 'enquiry_prepared',
    referenceId,
    submittedAt,
    recipientEmail: COMPANY_INFO.email,
    deliveryMethod: delivery.deliveryMethod,
    mailtoUrl,
    payload: cleanPayload,
  };
}

export async function submitContactEnquiry(formData) {
  const referenceId = createEnquiryId('MSG');
  const submittedAt = new Date().toISOString();

  const { _honey: botField, ...cleanPayload } = formData;
  const subject = `New Website Contact [${referenceId}] — ${cleanPayload.subject || cleanPayload.name}`;

  const delivery = await dispatchEmailNotification({
    subject,
    replyTo: cleanPayload.email,
    botField,
    fields: {
      'Message Reference': referenceId,
      Name: cleanPayload.name || '-',
      Phone: cleanPayload.phone || '-',
      Email: cleanPayload.email || '-',
      Subject: cleanPayload.subject || '-',
      Message: cleanPayload.message || '-',
    },
  });

  const isAutomated = isAutomatedEmailDelivery(delivery.deliveryMethod);
  const mailtoUrl = buildMailtoUrl(subject, formatContactEmailText(cleanPayload, referenceId));

  return {
    status: isAutomated ? 'message_emailed' : 'message_prepared',
    referenceId,
    submittedAt,
    recipientEmail: COMPANY_INFO.email,
    deliveryMethod: delivery.deliveryMethod,
    mailtoUrl,
    payload: cleanPayload,
  };
}
