/**
 * Centralized Company Configuration & Editable Placeholders
 * Update these fields with verified Dlight Travel Mates contact information,
 * official WhatsApp number, and genuine company milestones before launch.
 */

export const COMPANY_INFO = {
  name: 'Dlight Travel Mates',
  shortName: 'Dlight',
  tagline: 'Your Journey, Our Responsibility.',
  region: 'Kerala, India',

  // Configurable contact placeholders — replace with actual business details
  phoneDisplay: '+91 98000 00000',
  phoneHref: 'tel:+919800000000',
  whatsappNumber: '919800000000', // E.164 digits only (no + or spaces)
  email: 'bookings@dlighttravelmates.example',
  address: 'Office Address Placeholder, NH Bypass, Edappally, Kochi, Kerala 682024',
  businessHours: 'Mon – Sun: 6:00 AM – 10:00 PM IST (24/7 Trip Support Placeholder)',
  mapsQuery: 'Edappally, Kochi, Kerala',

  // Editable metrics placeholders — do not treat as verified historical claims
  metrics: [
    {
      id: 'experience',
      value: 'XX+ Years',
      label: 'Experience in Kerala Travel',
      note: 'Editable placeholder',
    },
    {
      id: 'satisfaction',
      value: 'XX%',
      label: 'Customer Satisfaction',
      note: 'Editable placeholder',
    },
  ],

  socialLinks: [
    { name: 'Instagram', url: 'https://instagram.com', label: '@dlighttravelmates (Placeholder)' },
    { name: 'Facebook', url: 'https://facebook.com', label: 'Dlight Travel Mates (Placeholder)' },
    { name: 'YouTube', url: 'https://youtube.com', label: 'Dlight Travel Mates (Placeholder)' },
  ],
};

export const WHY_CHOOSE_ITEMS = [
  {
    id: 'comfortable-vehicles',
    title: 'Comfortable Vehicles',
    description:
      'Well-kept interiors, clean upholstery, and reliable climate control tailored for both short city rides and long hill climbs.',
    iconName: 'Armchair',
  },
  {
    id: 'experienced-drivers',
    title: 'Experienced Drivers',
    description:
      'Courteous chauffeurs familiar with Kerala highways, ghat roads in Munnar and Wayanad, and coastal town routes.',
    iconName: 'UserCheck',
  },
  {
    id: 'reliable-service',
    title: 'Reliable Service',
    description:
      'Transparent communication from enquiry to drop-off, with inspected vehicles prepared ahead of every trip.',
    iconName: 'ShieldCheck',
  },
  {
    id: 'affordable-travel',
    title: 'Affordable Travel',
    description:
      'Clear route-based quotations without hidden surprises, suited for solo travellers, families, and large groups.',
    iconName: 'BadgeIndianRupee',
  },
  {
    id: 'on-time-pickup',
    title: 'On-Time Pickup',
    description:
      'Prompt arrival at homes, hotels, and railway stations across Kerala so your travel schedule stays on track.',
    iconName: 'Clock',
  },
  {
    id: 'customer-support',
    title: 'Customer Support',
    description:
      'Responsive coordinator assistance via phone and WhatsApp before, during, and after your planned itinerary.',
    iconName: 'Headphones',
  },
];

// Clearly marked sample testimonials until verified customer reviews are supplied
export const SAMPLE_TESTIMONIALS = [
  {
    id: 'sample-1',
    name: 'Arjun Nair',
    route: 'Kochi to Munnar · Toyota Innova Rental',
    rating: 5,
    review:
      'Sample testimonial placeholder: The Innova arrived spotless on time in Kochi, and our driver navigated the Munnar hairpins smoothly and safely throughout the three-day trip.',
    isSample: true,
  },
  {
    id: 'sample-2',
    name: 'Meera & Karthik Menon',
    route: 'Thrissur · Mahindra Thar Roxx Bridal',
    rating: 5,
    review:
      'Sample testimonial placeholder: Our bridal Thar Roxx made an unforgettable wedding entrance and was spotless and punctual across every ceremony venue.',
    isSample: true,
  },
  {
    id: 'sample-3',
    name: 'Thomas Mathew',
    route: 'Ernakulam to Wayanad · Force Urbania / 19-Seater',
    rating: 5,
    review:
      'Sample testimonial placeholder: Booked a Force Urbania for an extended family reunion. Comfortable pushback captain seats, ample luggage space, and polite service across every stop.',
    isSample: true,
  },
];

export const KERALA_POPULAR_LOCATIONS = [
  'Kochi (Ernakulam)',
  'Munnar',
  'Alleppey (Alappuzha)',
  'Wayanad',
  'Thekkady',
  'Thrissur',
  'Thiruvananthapuram',
  'Kovalam',
  'Kozhikode',
  'Kumarakom',
];

