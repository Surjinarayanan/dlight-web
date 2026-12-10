/**
 * Centralized Company Configuration for Dlight Travel Mates
 * Official contact details, Kaduthuruthy hub coordinates, and service highlights.
 */

export const COMPANY_INFO = {
  name: 'Dlight Travel Mates',
  shortName: 'Dlight',
  tagline: 'Your Journey, Our Responsibility.',
  region: 'Kaduthuruthy, Kottayam, Kerala, India',

  // Official contact details
  phoneDisplay: '+91 97474 23152',
  phoneHref: 'tel:+919747423152',
  secondaryPhoneDisplay: '+91 79944 12851',
  secondaryPhoneHref: 'tel:+917994412851',
  phones: [
    {
      display: '+91 97474 23152',
      href: 'tel:+919747423152',
      label: 'Primary Booking & Call Desk',
    },
    {
      display: '+91 79944 12851',
      href: 'tel:+917994412851',
      label: 'Alternate Dispatch Desk',
    },
  ],
  whatsappNumber: '918113989961', // E.164 digits only (no + or spaces)
  whatsappDisplay: '+91 81139 89961',
  email: 'delighttravelmates@gmail.com',
  // Direct background email via Vercel Serverless (/api/send-enquiry), Formspree, or Web3Forms
  vercelEmailEndpoint: import.meta.env?.VITE_VERCEL_EMAIL_ENDPOINT || '/api/send-enquiry',
  formspreeEndpoint: import.meta.env?.VITE_FORMSPREE_ENDPOINT || '',
  web3formsAccessKey: import.meta.env?.VITE_WEB3FORMS_ACCESS_KEY || '',
  address: 'Mangattunirapu, Kaduthuruthy, Keralam 686604',
  shortLocation: 'Mangattunirapu, Kaduthuruthy',
  businessHours: 'Mon – Sun: Open All Days · 24/7 Trip Coordination & Support',
  mapsQuery: 'Mangattunirapu, Kaduthuruthy, Keralam 686604',
  mapsUrl: 'https://maps.app.goo.gl/PhFJGcWRFhq2nGwC7',
  mapsDirectionsUrl: 'https://www.google.com/maps/dir/?api=1&destination=9.783712,76.489767',
  mapsEmbedUrl:
    'https://www.google.com/maps/embed?origin=mfe&pb=!1m3!2m1!1s9.783712,76.489767!6i15',
  mapsCoords: {
    lat: 9.783712,
    lng: 76.489767,
    label: '9.7837° N, 76.4898° E',
  },

  metrics: [
    {
      id: 'hub',
      value: 'Kaduthuruthy',
      label: 'Kottayam Hub · All-Kerala Coverage',
      note: 'Mangattunirapu, PIN 686604',
    },
    {
      id: 'fleet',
      value: '17–26 Seater',
      label: 'Urbania, Travellers & Chauffeur Cars',
      note: 'AC Coaches, Innova & Bridal Thar Roxx',
    },
  ],

  socialLinks: [
    {
      name: 'Instagram',
      handle: '@_d_light__travelmates_',
      url: 'https://www.instagram.com/_d_light__travelmates_?evlk=MzU4djZweGJuaGgx',
      label: 'Dlight Travel Mates on Instagram (@_d_light__travelmates_)',
    },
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

export const KERALA_POPULAR_LOCATIONS = [
  'Kaduthuruthy (Kottayam)',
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

