/**
 * Normalizes public media paths stored by Pages CMS (e.g. "/images/photo.webp")
 * and supports external HTTPS URLs or Vite base URLs cleanly.
 */
export function resolveMediaPath(path) {
  if (!path || typeof path !== 'string') return '';
  const trimmed = path.trim();
  if (!trimmed) return '';
  if (/^(https?:)?\/\//i.test(trimmed) || trimmed.startsWith('data:')) {
    return trimmed;
  }
  const base = (import.meta.env.BASE_URL || '/').replace(/\/$/, '');
  const normalized = trimmed.startsWith('/') ? trimmed : `/${trimmed}`;
  return `${base}${normalized}`;
}

export function slugifyText(value) {
  return String(value || '')
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

