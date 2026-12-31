import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { smoothScrollToTop } from '../utils/smoothScroll';

export default function ScrollToTop() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const target = document.querySelector(hash);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
        return;
      }
    }
    smoothScrollToTop();
  }, [pathname, hash]);

  return null;
}
