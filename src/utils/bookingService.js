import { COMPANY_INFO } from '../data/company.js';

/**
 * Booking & Contact Email Delivery Service
 * Dispatches validated booking and contact enquiries directly to the configured
 * Dlight Travel Mates inbox via Web3Forms (if configured) or FormSubmit AJAX.
 */

function createEnquiryId(prefix = 'DLT') {
  const randomDigits = Math.floor(100000 + Math.random() * 900000);
  return `${prefix}-${randomDigits}`;
}

async function dispatchEmailNotification({ subject, replyTo, fields, botField }) {
  // Drop automated bot submissions silently when the hidden honeypot field is filled
  if (botField) {
    return { deliveryMethod: 'filtered' };
  }

  const useWeb3Forms = Boolean(COMPANY_INFO.web3formsAccessKey);
  const endpoint = useWeb3Forms
    ? 'https://api.web3forms.com/submit'
    : COMPANY_INFO.formSubmitEndpoint;

  const body = useWeb3Forms
    ? {
        access_key: COMPANY_INFO.web3formsAccessKey,
        subject,
        from_name: `${COMPANY_INFO.name} Website`,
        replyto: replyTo || undefined,
        ...fields,
      }
    : {
        _subject: subject,
        _replyto: replyTo || undefined,
        _template: 'table',
        _captcha: 'false',
        _honey: '',
        ...fields,
      };

  const response = await fetch(endpoint, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Accept: 'application/json',
    },
    body: JSON.stringify(body),
  });

  const result = await response.json().catch(() => ({}));
  const isSuccess = response.ok && (result.success === true || result.success === 'true');

  if (!isSuccess) {
    throw new Error(
      result.message || 'Unable to send email notification right now. Please try WhatsApp.'
    );
  }

  return {
    deliveryMethod: useWeb3Forms ? 'web3forms' : 'formsubmit',
  };
}

export async function submitBookingEnquiry(formData) {
  const referenceId = createEnquiryId('DLT');
  const submittedAt = new Date().toISOString();

  const { _honey: botField, ...cleanPayload } = formData;
  const routeLabel = `${cleanPayload.pickupLocation || '-'} to ${cleanPayload.destination || '-'}`;

  const delivery = await dispatchEmailNotification({
    subject: `New Booking Enquiry [${referenceId}] — ${cleanPayload.fullName} (${routeLabel})`,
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

  return {
    status: 'enquiry_emailed',
    referenceId,
    submittedAt,
    recipientEmail: COMPANY_INFO.email,
    deliveryMethod: delivery.deliveryMethod,
    payload: cleanPayload,
  };
}

export async function submitContactEnquiry(formData) {
  const referenceId = createEnquiryId('MSG');
  const submittedAt = new Date().toISOString();

  const { _honey: botField, ...cleanPayload } = formData;

  const delivery = await dispatchEmailNotification({
    subject: `New Website Contact [${referenceId}] — ${cleanPayload.subject || cleanPayload.name}`,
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

  return {
    status: 'message_emailed',
    referenceId,
    submittedAt,
    recipientEmail: COMPANY_INFO.email,
    deliveryMethod: delivery.deliveryMethod,
    payload: cleanPayload,
  };
}
