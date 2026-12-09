import { resolveMediaPath, slugifyText } from '../utils/media';

/**
 * Centralized Dlight Travel Mates Fleet Catalog
 * Loaded from editable JSON entries in src/content/vehicles/*.json (managed via Pages CMS).
 */

export const VEHICLE_FILTER_TABS = [
  { key: 'All Vehicles', label: 'All Vehicles' },
  { key: 'Tempo Traveller', label: 'Force Traveller (17/19/26)' },
  { key: 'Force Urbania', label: 'Force Urbania' },
  { key: 'MUV', label: 'Innova Rental' },
  { key: 'Hatchback', label: 'Swift Rental' },
  { key: 'Bridal Cars', label: 'Bridal (Thar Roxx)' },
];

const CATEGORY_TO_FILTER = {
  'Force Urbania': 'Force Urbania',
  'Tempo Traveller': 'Tempo Traveller',
  'MUV Rental': 'MUV',
  'Hatchback Rental': 'Hatchback',
  'Bridal Cars': 'Bridal Cars',
};

const vehicleModules = import.meta.glob('../content/vehicles/*.json', { eager: true });

export const VEHICLES = Object.entries(vehicleModules)
  .map(([filePath, mod]) => {
    const raw = mod.default ?? mod;
    const baseName = filePath.split('/').pop().replace(/\.json$/i, '');
    const name = raw.name || baseName;
    const slug = raw.slug || slugifyText(name) || baseName;
    const id = raw.id || slug;
    const category = raw.category || 'Tempo Traveller';
    const filterCategory = raw.filterCategory || CATEGORY_TO_FILTER[category] || category;
    const image = resolveMediaPath(raw.image);

    const gallery = Array.isArray(raw.gallery) && raw.gallery.length > 0
      ? raw.gallery
          .filter((item) => item && item.src)
          .map((item) => ({
            src: resolveMediaPath(item.src),
            caption: item.caption || name,
          }))
      : image
        ? [{ src: image, caption: name }]
        : [];

    const matchCategories = Array.isArray(raw.matchCategories) && raw.matchCategories.length > 0
      ? raw.matchCategories
      : Array.from(new Set([filterCategory, category].filter(Boolean)));

    return {
      order: typeof raw.order === 'number' ? raw.order : 999,
      id,
      slug,
      name,
      sampleModelHint: raw.sampleModelHint || `${category} · AC`,
      category,
      filterCategory,
      matchCategories,
      seats: raw.seats || 'On Enquiry',
      passengerMax: raw.passengerMax ?? 17,
      luggage: raw.luggage || 'Standard Group Luggage',
      transmission: raw.transmission || 'Manual',
      ac: raw.ac || 'AC Equipped',
      fuelType: raw.fuelType || 'Diesel',
      featured: raw.featured ?? true,
      shortDescription: raw.shortDescription || '',
      fullDescription: raw.fullDescription || raw.shortDescription || '',
      idealFor: Array.isArray(raw.idealFor) ? raw.idealFor : [],
      passengerNotes: raw.passengerNotes || '',
      image,
      gallery,
    };
  })
  .sort((a, b) => a.order - b.order || a.name.localeCompare(b.name));

export const getVehicleBySlug = (slug) => VEHICLES.find((v) => v.slug === slug);
