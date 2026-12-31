/**
 * Lenis-inspired smooth momentum scroll controller for desktop fine pointers.
 * Syncs smoothly with window.scrollY so Framer Motion useScroll/useTransform
 * and ScrollDottedRoute work seamlessly while respecting prefers-reduced-motion,
 * touch devices, and scrollable modals.
 */

let targetY = 0;
let virtualY = 0;
let rafId = null;
let running = false;

export function smoothScrollToTop() {
  if (typeof window === 'undefined') return;
  targetY = 0;
  virtualY = 0;
  if (rafId) {
    window.cancelAnimationFrame(rafId);
    rafId = null;
  }
  running = false;
  window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
}

function stepMomentum() {
  const diff = targetY - virtualY;
  if (Math.abs(diff) < 0.45) {
    window.scrollTo({ top: targetY, left: 0, behavior: 'instant' });
    running = false;
    rafId = null;
    return;
  }

  virtualY += diff * 0.115;
  window.scrollTo({ top: virtualY, left: 0, behavior: 'instant' });
  rafId = window.requestAnimationFrame(stepMomentum);
}

export function initSmoothMomentumScroll() {
  if (typeof window === 'undefined') return () => {};

  const prefersReduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
  const isCoarsePointer = window.matchMedia?.('(pointer: coarse)').matches;
  if (prefersReduced || isCoarsePointer) {
    return () => {};
  }

  virtualY = window.scrollY;
  targetY = window.scrollY;

  const onWheel = (e) => {
    if (e.ctrlKey || e.metaKey) return;
    if (e.target?.closest?.('[role="dialog"], [data-scroll-native]')) return;

    e.preventDefault();

    if (!running) {
      virtualY = window.scrollY;
      targetY = window.scrollY;
    }

    const maxScroll = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
    let delta = e.deltaY;
    if (e.deltaMode === 1) delta *= 32;
    if (e.deltaMode === 2) delta *= window.innerHeight;

    targetY = Math.max(0, Math.min(maxScroll, targetY + delta * 0.92));
    if (!running) {
      running = true;
      rafId = window.requestAnimationFrame(stepMomentum);
    }
  };

  const onNativeScroll = () => {
    if (!running) {
      virtualY = window.scrollY;
      targetY = window.scrollY;
    }
  };

  const onKeyDown = (e) => {
    if (['ArrowDown', 'ArrowUp', 'PageDown', 'PageUp', 'Home', 'End', ' '].includes(e.key)) {
      if (rafId) {
        window.cancelAnimationFrame(rafId);
        rafId = null;
      }
      running = false;
      virtualY = window.scrollY;
      targetY = window.scrollY;
    }
  };

  window.addEventListener('wheel', onWheel, { passive: false });
  window.addEventListener('scroll', onNativeScroll, { passive: true });
  window.addEventListener('keydown', onKeyDown, { passive: true });

  return () => {
    if (rafId) window.cancelAnimationFrame(rafId);
    window.removeEventListener('wheel', onWheel);
    window.removeEventListener('scroll', onNativeScroll);
    window.removeEventListener('keydown', onKeyDown);
  };
}
