import { resolveMediaPath, slugifyText } from '../utils/media';

export const GALLERY_CATEGORIES = [
  'All',
  'Cars',
  'SUVs',
  'Traveller',
  'Bridal Cars',
  'Travel Moments',
];

const galleryModules = import.meta.glob('../content/gallery/*.json', { eager: true });

export const GALLERY_ITEMS = Object.entries(galleryModules)
  .map(([filePath, mod]) => {
    const raw = mod.default ?? mod;
    const baseName = filePath.split('/').pop().replace(/\.json$/i, '');
    const title = raw.title || baseName;

    return {
      order: typeof raw.order === 'number' ? raw.order : 999,
      id: raw.id || slugifyText(title) || baseName,
      title,
      category: raw.category || 'Traveller',
      location: raw.location || '',
      src: resolveMediaPath(raw.src),
      alt: raw.alt || title,
    };
  })
  .filter((item) => Boolean(item.src))
  .sort((a, b) => a.order - b.order || a.title.localeCompare(b.title));
