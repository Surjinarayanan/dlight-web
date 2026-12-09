import forceUrbania from '../assets/images/force-urbania.webp';
import forceUrbaniaInterior from '../assets/images/force-urbania-interior.webp';
import forceTraveller17 from '../assets/images/force-traveller-17.webp';
import forceTraveller19 from '../assets/images/force-traveller-19.webp';
import forceTraveller26 from '../assets/images/force-traveller-26.webp';
import heroDlightFleet from '../assets/images/hero-dlight-fleet.webp';
import toyotaInnova from '../assets/images/toyota-innova.webp';
import toyotaInnovaRoad from '../assets/images/toyota-innova-road.webp';
import marutiSuzukiSwift from '../assets/images/maruti-suzuki-swift.webp';
import marutiSuzukiSwiftRear from '../assets/images/maruti-suzuki-swift-rear.webp';
import mahindraTharRoxx from '../assets/images/mahindra-thar-roxx.webp';
import vehicleBridal from '../assets/images/vehicle-bridal.webp';

/**
 * Centralized Dlight Travel Mates Fleet Catalog
 * Fleet Lineup:
 * - Force Urbania
 * - Force Traveller (17-Seater, 19-Seater, 26-Seater)
 * - Toyota Innova (Rental)
 * - Maruti Suzuki Swift (Rental)
 * - Mahindra Thar Roxx (Bridal)
 * Note: Exact vehicle availability for your travel dates is confirmed upon enquiry.
 */

export const VEHICLE_FILTER_TABS = [
  { key: 'All Vehicles', label: 'All Vehicles' },
  { key: 'Tempo Traveller', label: 'Force Traveller (17/19/26)' },
  { key: 'Force Urbania', label: 'Force Urbania' },
  { key: 'MUV', label: 'Innova Rental' },
  { key: 'Hatchback', label: 'Swift Rental' },
  { key: 'Bridal Cars', label: 'Bridal (Thar Roxx)' },
];

export const VEHICLES = [
  {
    id: 'force-urbania',
    slug: 'force-urbania',
    name: 'Force Urbania',
    sampleModelHint: 'Next-Gen Executive Touring Van · AC',
    category: 'Force Urbania',
    filterCategory: 'Force Urbania',
    matchCategories: ['Force Urbania', 'Tempo Traveller'],
    seats: '10–17 Passengers + Driver',
    passengerMax: 17,
    luggage: '12–16 Suitcases (Dedicated Compartment)',
    transmission: 'Manual',
    ac: 'Individual Louvered Roof AC Vents',
    fuelType: 'Diesel',
    featured: true,
    shortDescription:
      'Premium next-generation Force Urbania touring van featuring plush reclining captain seats, panoramic sealed glass, and whisper-quiet suspension.',
    fullDescription:
      'Built for families, corporate delegations, and discerning tour groups who want luxury coach refinement across Kerala’s highways and hill circuits. Features individual roof AC vents, overhead reading lamps, USB charging ports, and smooth coil-spring ride comfort.',
    idealFor: ['Executive Group Tours', 'Family Vacations', 'Munnar & Wayanad Circuits'],
    passengerNotes:
      'Available in spacious executive seating layouts up to 17 passengers on enquiry, offering generous legroom and luggage space.',
    image: forceUrbania,
    gallery: [
      { src: forceUrbania, caption: 'Dlight Force Urbania exterior (KL 36 N 3139)' },
      { src: forceUrbaniaInterior, caption: 'Force Urbania luxury reclining passenger cabin' },
    ],
  },
  {
    id: 'force-traveller-17',
    slug: 'force-traveller-17-seater',
    name: 'Force Traveller 17-Seater',
    sampleModelHint: '17-Seater AC Group Coach',
    category: 'Tempo Traveller',
    filterCategory: 'Tempo Traveller',
    matchCategories: ['Tempo Traveller'],
    seats: '17 Passengers + Driver',
    passengerMax: 17,
    luggage: '14–16 Suitcases (Dedicated Carrier)',
    transmission: 'Manual',
    ac: 'Full-Cabin AC (Pushback Seats)',
    fuelType: 'Diesel',
    featured: true,
    shortDescription:
      'Kerala’s trusted 17-seater Force Traveller with pushback seating, wide aisle headroom, and sturdy hill-climb performance.',
    fullDescription:
      'Ideal for extended family vacations, pilgrimage tours, and wedding guest transfers. Engineered to handle steep Western Ghats gradients comfortably while keeping all 17 guests cool with roof-ducted cabin air conditioning.',
    idealFor: ['Family Holidays', 'Pilgrimage Trips', 'Wedding Guest Transfers'],
    passengerNotes:
      'Comfortably seats 17 passengers alongside the driver, with rear and roof-rack capacity for group luggage.',
    image: forceTraveller17,
    gallery: [
      { src: forceTraveller17, caption: 'Dlight Force Traveller 17-seater custom exterior (KL 36 L 0039)' },
      { src: forceUrbaniaInterior, caption: 'Illustrative executive multi-row cabin seating' },
    ],
  },
  {
    id: 'toyota-innova-rental',
    slug: 'toyota-innova',
    name: 'Toyota Innova',
    sampleModelHint: 'Innova Crysta · Car Rental',
    category: 'MUV Rental',
    filterCategory: 'MUV',
    matchCategories: ['MUV', 'SUV', 'Innova', 'Car Rental'],
    seats: '6–7 Passengers + Driver',
    passengerMax: 7,
    luggage: '4–5 Suitcases (Foldable Rear)',
    transmission: 'Manual / Automatic',
    ac: 'Multi-Row Roof AC',
    fuelType: 'Diesel',
    featured: true,
    shortDescription:
      'Benchmark 7-seater Toyota Innova for Kerala rentals—renowned for plush second-row comfort and tireless long-distance poise.',
    fullDescription:
      'Whether booking an intercity transfer, railway station pickup, or a week-long Munnar–Thekkady–Alleppey circuit, the Toyota Innova delivers unmatched reliability, quiet suspension, and multi-row AC comfort for families and executives.',
    idealFor: ['Multi-Day Kerala Tours', 'Family Road Trips', 'Corporate & Hotel Transfers'],
    passengerNotes:
      'Best suited for 4 to 6 passengers with full holiday luggage, or up to 7 passengers for day trips.',
    image: toyotaInnova,
    gallery: [
      { src: toyotaInnova, caption: 'Pearl white Toyota Innova Crysta exterior' },
      { src: toyotaInnovaRoad, caption: 'Toyota Innova cruising in monsoon weather' },
    ],
  },
  {
    id: 'force-traveller-19',
    slug: 'force-traveller-19-seater',
    name: 'Force Traveller 19-Seater',
    sampleModelHint: '19-Seater AC Group Coach',
    category: 'Tempo Traveller',
    filterCategory: 'Tempo Traveller',
    matchCategories: ['Tempo Traveller'],
    seats: '19 Passengers + Driver',
    passengerMax: 19,
    luggage: '16–18 Suitcases (Rear & Roof Carrier)',
    transmission: 'Manual',
    ac: 'Full-Cabin AC (Pushback Seats)',
    fuelType: 'Diesel',
    featured: true,
    shortDescription:
      'Extended-wheelbase 19-seater Force Traveller offering extra group capacity without sacrificing reclining seat comfort.',
    fullDescription:
      'When 17 seats fall just short for your family reunion, alumni outing, or team offsite, the 19-seater Force Traveller bridges the gap seamlessly with wide panoramic windows, dedicated aisle space, and strong dual-compressor cooling.',
    idealFor: ['Medium Group Outings', 'Corporate Offsites', 'Family Gatherings'],
    passengerNotes:
      'Seats 19 passengers comfortably with full roof-carrier storage for multi-day group travel.',
    image: forceTraveller19,
    gallery: [
      { src: forceTraveller19, caption: 'Dlight Force Traveller 19-seater exterior (KL 36 M 0039)' },
      { src: forceUrbaniaInterior, caption: 'Illustrative executive multi-row cabin seating' },
    ],
  },
  {
    id: 'force-traveller-26',
    slug: 'force-traveller-26-seater',
    name: 'Force Traveller 26-Seater',
    sampleModelHint: '26-Seater Monobus Group Coach',
    category: 'Tempo Traveller',
    filterCategory: 'Tempo Traveller',
    matchCategories: ['Tempo Traveller'],
    seats: '26 Passengers + Driver',
    passengerMax: 26,
    luggage: '22–26 Suitcases (Large Carrier & Boot)',
    transmission: 'Manual',
    ac: 'High-Capacity Full Cabin AC',
    fuelType: 'Diesel',
    featured: true,
    shortDescription:
      'High-capacity 26-seater Force Traveller Monobus ideal for college tours, large wedding parties, and full-team excursions together.',
    fullDescription:
      'Keep your entire group travelling in a single coordinated vehicle rather than splitting across multiple cars. The 26-seater Force Traveller Monobus provides generous headroom, wide panoramic visibility, easy entry steps, and ample luggage storage.',
    idealFor: ['Wedding Parties', 'College & Institutional Tours', 'Large Family Reunions'],
    passengerNotes:
      'Designed for groups of 20 to 26 passengers travelling together across Kerala and neighbouring states.',
    image: forceTraveller26,
    gallery: [
      { src: forceTraveller26, caption: 'Dlight Force Traveller 26-seater Monobus coach (KL 36 L 3139)' },
      { src: heroDlightFleet, caption: 'Dlight Travel Mates Force Traveller & Urbania fleet lineup' },
    ],
  },
  {
    id: 'maruti-suzuki-swift-rental',
    slug: 'maruti-suzuki-swift',
    name: 'Maruti Suzuki Swift',
    sampleModelHint: 'Swift · Compact Car Rental',
    category: 'Hatchback Rental',
    filterCategory: 'Hatchback',
    matchCategories: ['Hatchback', 'Swift', 'Car Rental'],
    seats: '4 Passengers + Driver',
    passengerMax: 4,
    luggage: '2 Medium Suitcases',
    transmission: 'Manual / Automatic',
    ac: 'AC Equipped',
    fuelType: 'Petrol',
    featured: true,
    shortDescription:
      'Agile, fuel-efficient Maruti Suzuki Swift rental built for city commutes, coastal drives, and economical weekend getaways.',
    fullDescription:
      'Compact dimensions and responsive handling make the Swift ideal for navigating bustling Kerala town centres, beach roads, and tight resort lanes while maintaining crisp air-conditioned cabin comfort for up to four travellers.',
    idealFor: ['City & Town Rides', 'Solo & Couple Travel', 'Budget Day Trips'],
    passengerNotes:
      'Recommended for 2 to 4 guests with light to medium cabin luggage.',
    image: marutiSuzukiSwift,
    gallery: [
      { src: marutiSuzukiSwift, caption: 'Maruti Suzuki Swift front three-quarter view' },
      { src: marutiSuzukiSwiftRear, caption: 'Maruti Suzuki Swift rear profile' },
    ],
  },
  {
    id: 'mahindra-thar-roxx-bridal',
    slug: 'mahindra-thar-roxx-bridal',
    name: 'Mahindra Thar Roxx',
    sampleModelHint: 'Bridal & Wedding Edition · 5-Door SUV',
    category: 'Bridal Cars',
    filterCategory: 'Bridal Cars',
    matchCategories: ['Bridal Cars', 'SUV', 'Thar Roxx'],
    seats: '4 Passengers + Chauffeur',
    passengerMax: 4,
    luggage: 'Ceremonial & Wedding Gear Space',
    transmission: 'Automatic / Manual',
    ac: 'Automatic Cabin AC',
    fuelType: 'Diesel / Petrol',
    featured: true,
    shortDescription:
      'Commanding 5-door Mahindra Thar Roxx styled for statement bridal arrivals, groom entries, and cinematic wedding shoots across Kerala.',
    fullDescription:
      'Make an unforgettable entrance at churches, temples, convention halls, and heritage venues with our 5-door Mahindra Thar Roxx Bridal Edition. Wide rear doors allow effortless entry in bridal attire, paired with optional fresh floral hood decoration and a formally dressed chauffeur.',
    idealFor: ['Bridal & Groom Entrances', 'Wedding Processions', 'Pre-Wedding Shoots'],
    passengerNotes:
      '5-door cabin offers easy rear-door entry and spacious legroom for wedding attire. Custom floral & ribbon colours available on enquiry.',
    image: mahindraTharRoxx,
    gallery: [
      { src: mahindraTharRoxx, caption: 'Pearl white 5-door Mahindra Thar Roxx exterior' },
      { src: vehicleBridal, caption: 'Illustrative fresh rose & orchid bridal floral decor option' },
    ],
  },
];

export const getVehicleBySlug = (slug) => VEHICLES.find((v) => v.slug === slug);
