import { usePageMeta } from '../hooks/usePageMeta';

/**
 * Reusable SEO component that keeps page titles and meta descriptions in sync per route.
 */
export default function SEO({ title, description }) {
  usePageMeta(title, description);
  return null;
}
