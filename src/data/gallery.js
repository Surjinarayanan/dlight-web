import heroDlightFleet from '../assets/images/hero-dlight-fleet.webp';
import heroKeralaSuv from '../assets/images/hero-kerala-suv.webp';
import aboutKeralaJourney from '../assets/images/about-kerala-journey.webp';
import keralaCoastSedan from '../assets/images/kerala-coast-sedan.webp';
import keralaHighlandsSuv from '../assets/images/kerala-highlands-suv.webp';
import keralaBackwatersSedan from '../assets/images/kerala-backwaters-sedan.webp';
import forceUrbania from '../assets/images/force-urbania.webp';
import forceUrbaniaInterior from '../assets/images/force-urbania-interior.webp';
import forceTraveller17 from '../assets/images/force-traveller-17.webp';
import forceTraveller19 from '../assets/images/force-traveller-19.webp';
import forceTraveller26 from '../assets/images/force-traveller-26.webp';
import toyotaInnova from '../assets/images/toyota-innova.webp';
import toyotaInnovaRoad from '../assets/images/toyota-innova-road.webp';
import marutiSuzukiSwift from '../assets/images/maruti-suzuki-swift.webp';
import mahindraTharRoxx from '../assets/images/mahindra-thar-roxx.webp';
import vehicleBridal from '../assets/images/vehicle-bridal.webp';

export const GALLERY_CATEGORIES = [
  'All',
  'Cars',
  'SUVs',
  'Traveller',
  'Bridal Cars',
  'Travel Moments',
];

export const GALLERY_ITEMS = [
  {
    id: 'force-urbania-exterior',
    title: 'Force Urbania Executive Touring Van',
    category: 'Traveller',
    location: 'Dlight Executive Group Fleet · KL 36 N 3139',
    src: forceUrbania,
    alt: 'Dlight metallic charcoal Force Urbania executive touring van with marigold garland',
  },
  {
    id: 'force-urbania-cabin',
    title: 'Force Urbania Quilted Captain-Seat Cabin',
    category: 'Traveller',
    location: 'Individual AC Vents & Panoramic Glass',
    src: forceUrbaniaInterior,
    alt: 'Force Urbania passenger cabin interior with diamond-stitched seats and wooden flooring',
  },
  {
    id: 'force-traveller-17',
    title: 'Force Traveller 17-Seater Tourer',
    category: 'Traveller',
    location: 'Kerala Intercity & Hill Circuits · KL 36 L 0039',
    src: forceTraveller17,
    alt: 'Dlight custom white Force Traveller 17-seater with blue LED grille accent',
  },
  {
    id: 'force-traveller-19',
    title: 'Force Traveller 19-Seater Group Coach',
    category: 'Traveller',
    location: 'Extended Family & Corporate Trips · KL 36 M 0039',
    src: forceTraveller19,
    alt: 'Dlight white Force Traveller 19-seater parked in morning sunlight',
  },
  {
    id: 'force-traveller-26',
    title: 'Force Traveller 26-Seater Monobus',
    category: 'Traveller',
    location: 'Weddings & Large Group Tours · KL 36 L 3139',
    src: forceTraveller26,
    alt: 'Dlight custom white 26-seater Force Traveller coach framed by tropical foliage',
  },
  {
    id: 'dlight-fleet-lineup',
    title: 'Dlight Travel Mates Group Fleet Lineup',
    category: 'Traveller',
    location: 'Force Urbania & Force Travellers · Kerala',
    src: heroDlightFleet,
    alt: 'Five Dlight Travel Mates Force Traveller and Force Urbania coaches lined up side-by-side',
  },
  {
    id: 'toyota-innova-crysta',
    title: 'Toyota Innova Crysta Family Rental',
    category: 'SUVs',
    location: 'All-Kerala Touring',
    src: toyotaInnova,
    alt: 'Pearl white Toyota Innova Crysta three-quarter front view',
  },
  {
    id: 'toyota-innova-monsoon',
    title: 'Toyota Innova Monsoon Road Readiness',
    category: 'SUVs',
    location: 'Highways & Ghat Roads',
    src: toyotaInnovaRoad,
    alt: 'Silver Toyota Innova Crysta parked on wet tarmac under monsoon clouds',
  },
  {
    id: 'maruti-suzuki-swift',
    title: 'Maruti Suzuki Swift Hatchback Rental',
    category: 'Cars',
    location: 'City & Coastal Drives',
    src: marutiSuzukiSwift,
    alt: 'Metallic blue Maruti Suzuki Swift front three-quarter view',
  },
  {
    id: 'mahindra-thar-roxx-bridal',
    title: 'Mahindra Thar Roxx — Bridal & Event Edition',
    category: 'Bridal Cars',
    location: 'Wedding & Reception Arrivals',
    src: mahindraTharRoxx,
    alt: 'Pearl white 5-door Mahindra Thar Roxx SUV',
  },
  {
    id: 'bridal-floral-styling',
    title: 'Bespoke Fresh Floral Wedding Styling',
    category: 'Bridal Cars',
    location: 'Central Kerala Heritage Venue',
    src: vehicleBridal,
    alt: 'Fresh white orchids and red roses bridal hood decoration at a traditional Kerala courtyard',
  },
  {
    id: 'munnar-dawn-drive',
    title: 'Golden Dawn in Munnar Tea Estates',
    category: 'Travel Moments',
    location: 'Munnar, Kerala',
    src: heroKeralaSuv,
    alt: 'SUV navigating misty tea plantation curves in Munnar at sunrise',
  },
  {
    id: 'wayanad-misty-curve',
    title: 'Monsoon Mist Through Wayanad Forests',
    category: 'Travel Moments',
    location: 'Wayanad Ghat Road',
    src: keralaHighlandsSuv,
    alt: 'White SUV cruising smoothly along a rain-kissed forest road surrounded by tropical foliage',
  },
  {
    id: 'backwaters-sunrise-drive',
    title: 'Alleppey Backwaters Morning Journey',
    category: 'Travel Moments',
    location: 'Alleppey Backwaters, Kerala',
    src: keralaBackwatersSedan,
    alt: 'Scenic morning road beside palm-fringed Kerala backwaters and traditional houseboats',
  },
  {
    id: 'coastal-palm-highway',
    title: 'Arabian Sea Coastal Palm Drive',
    category: 'Travel Moments',
    location: 'Varkala – Alleppey Coastal Road',
    src: keralaCoastSedan,
    alt: 'Car cruising along an oceanfront road lined with coconut palms at sunset',
  },
  {
    id: 'hill-valley-viewpoint',
    title: 'Western Ghats Scenic Stopover',
    category: 'Travel Moments',
    location: 'Kerala Hill Corridor',
    src: aboutKeralaJourney,
    alt: 'MUV stopped beside a stone parapet overlooking sunlit hills and coconut groves',
  },
];
