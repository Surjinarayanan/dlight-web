import { COMPANY_INFO } from '../data/company.js';

/**
 * Generates a WhatsApp deep link using the configurable company number.
 * @param {string} message - Plain text message to prefill in WhatsApp.
 * @returns {string} Valid https://wa.me/... URL
 */
export function buildWhatsAppUrl(message) {
  const digits = COMPANY_INFO.whatsappNumber.replace(/\D/g, '');
  const encoded = encodeURIComponent(message);
  return `https://wa.me/${digits}?text=${encoded}`;
}

/**
 * Formats a complete booking enquiry payload into a structured WhatsApp message.
 */
export function formatBookingWhatsAppMessage(booking) {
  const lines = [
    '*New Booking Enquiry — Dlight Travel Mates*',
    '',
    `*Customer:* ${booking.fullName || '-'}`,
    `*Mobile:* ${booking.mobile || '-'}`,
    booking.email ? `*Email:* ${booking.email}` : null,
    '',
    '*Trip Details*',
    `• Pickup: ${booking.pickupLocation || '-'}`,
    `• Destination: ${booking.destination || '-'}`,
    `• Trip Type: ${booking.tripType || '-'}`,
    `• Pickup Date & Time: ${booking.pickupDate || '-'}${booking.pickupTime ? ` at ${booking.pickupTime}` : ''}`,
    booking.returnDate ? `• Return Date: ${booking.returnDate}` : null,
    `• Passengers: ${booking.passengers || '-'}`,
    '',
    '*Vehicle Preference*',
    `• Category: ${booking.vehicleCategory || '-'}`,
    booking.preferredVehicle ? `• Preferred Vehicle: ${booking.preferredVehicle}` : null,
    booking.additionalRequirements ? `• Requirements: ${booking.additionalRequirements}` : null,
    booking.message ? `• Notes: ${booking.message}` : null,
    '',
    'Please share vehicle availability and quotation for this journey.',
  ].filter(Boolean);

  return lines.join('\n');
}

/**
 * Formats a vehicle-specific enquiry message for quick WhatsApp outreach.
 */
export function formatVehicleWhatsAppMessage(vehicle) {
  const lines = [
    '*Vehicle Availability Enquiry — Dlight Travel Mates*',
    '',
    `Hello team, I would like to enquire about the *${vehicle.name}* (${vehicle.category}).`,
    `• Capacity: ${vehicle.seats}`,
    `• Climate: ${vehicle.ac}`,
    '',
    'Please share availability and estimated tariff details for my upcoming Kerala trip.',
  ];
  return lines.join('\n');
}

/**
 * Generates a pre-filled mailto link targeting the company inbox.
 */
export function buildMailtoUrl(subject, body) {
  return `mailto:${COMPANY_INFO.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

/**
 * Formats a booking enquiry payload into plain text suitable for an email body.
 */
export function formatBookingEmailText(booking, referenceId) {
  const lines = [
    `Booking Enquiry — ${COMPANY_INFO.name}`,
    referenceId ? `Reference: ${referenceId}` : null,
    '',
    `Customer: ${booking.fullName || '-'}`,
    `Mobile: ${booking.mobile || '-'}`,
    `Email: ${booking.email || '-'}`,
    '',
    'Trip Details:',
    `- Pickup: ${booking.pickupLocation || '-'}`,
    `- Destination: ${booking.destination || '-'}`,
    `- Trip Type: ${booking.tripType || '-'}`,
    `- Pickup Date & Time: ${booking.pickupDate || '-'}${booking.pickupTime ? ` at ${booking.pickupTime}` : ''}`,
    booking.returnDate ? `- Return Date: ${booking.returnDate}` : null,
    `- Passengers: ${booking.passengers || '-'}`,
    '',
    'Vehicle Preference:',
    `- Category: ${booking.vehicleCategory || '-'}`,
    booking.preferredVehicle ? `- Preferred Vehicle: ${booking.preferredVehicle}` : null,
    booking.additionalRequirements ? `- Requirements: ${booking.additionalRequirements}` : null,
    booking.message ? `- Notes: ${booking.message}` : null,
    '',
    'Please share availability and quotation for this journey.',
  ].filter((line) => line !== null);

  return lines.join('\n');
}

/**
 * Formats a contact enquiry payload into plain text suitable for an email body.
 */
export function formatContactEmailText(contact, referenceId) {
  const lines = [
    `Website Contact Message — ${COMPANY_INFO.name}`,
    referenceId ? `Reference: ${referenceId}` : null,
    '',
    `Name: ${contact.name || '-'}`,
    `Phone: ${contact.phone || '-'}`,
    `Email: ${contact.email || '-'}`,
    `Subject: ${contact.subject || '-'}`,
    '',
    'Message:',
    contact.message || '-',
  ].filter((line) => line !== null);

  return lines.join('\n');
}

/**
 * Formats a general contact/quick message for WhatsApp.
 */
export function formatGeneralWhatsAppMessage(customText) {
  return (
    customText ||
    'Hello Dlight Travel Mates, I would like to enquire about renting a vehicle in Kerala.'
  );
}
