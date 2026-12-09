/**
 * Isolated Booking & Contact Submission Service
 * Currently handles local enquiry reference generation and validation-ready
 * payloads. Replace the implementation of submitBookingEnquiry / submitContactEnquiry
 * with Firebase Firestore, EmailJS, or a backend REST API when ready.
 */

function createEnquiryId(prefix = 'DLT') {
  const randomDigits = Math.floor(100000 + Math.random() * 900000);
  return `${prefix}-${randomDigits}`;
}

export async function submitBookingEnquiry(formData) {
  // Simulate lightweight network submission delay
  await new Promise((resolve) => setTimeout(resolve, 450));

  return {
    status: 'enquiry_received',
    referenceId: createEnquiryId('DLT'),
    submittedAt: new Date().toISOString(),
    payload: { ...formData },
  };
}

export async function submitContactEnquiry(formData) {
  await new Promise((resolve) => setTimeout(resolve, 400));

  return {
    status: 'message_received',
    referenceId: createEnquiryId('MSG'),
    submittedAt: new Date().toISOString(),
    payload: { ...formData },
  };
}

