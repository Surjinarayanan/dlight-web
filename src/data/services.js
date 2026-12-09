import { resolveMediaPath, slugifyText } from '../utils/media';

const serviceModules = import.meta.glob('../content/services/*.json', { eager: true });

export const SERVICES = Object.entries(serviceModules)
  .map(([filePath, mod]) => {
    const raw = mod.default ?? mod;
    const baseName = filePath.split('/').pop().replace(/\.json$/i, '');
    const title = raw.title || baseName;

    return {
      order: typeof raw.order === 'number' ? raw.order : 999,
      id: raw.id || slugifyText(title) || baseName,
      title,
      categoryFilter: raw.categoryFilter || 'Tempo Traveller',
      shortDescription: raw.shortDescription || '',
      image: resolveMediaPath(raw.image),
      alt: raw.alt || title,
    };
  })
  .sort((a, b) => a.order - b.order || a.title.localeCompare(b.title));
