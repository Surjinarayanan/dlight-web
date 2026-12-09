import { useEffect } from 'react';

/**
 * Updates document title and meta description per route.
 */
export function usePageMeta(title, description) {
  useEffect(() => {
    const fullTitle = title
      ? `${title} | Dlight Travel Mates`
      : 'Dlight Travel Mates | Premium Vehicle Rental & Travel Services in Kerala';
    document.title = fullTitle;

    if (description) {
      let meta = document.querySelector('meta[name="description"]');
      if (!meta) {
        meta = document.createElement('meta');
        meta.setAttribute('name', 'description');
        document.head.appendChild(meta);
      }
      meta.setAttribute('content', description);
    }
  }, [title, description]);
}

