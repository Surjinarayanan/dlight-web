import { useRef } from 'react';
import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion';
import { LUXURY_EASE } from '../utils/motion';

/**
 * Sleek gradient scroll progress bar pinned to the very top edge of the viewport.
 */
export function ScrollProgressBar() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 240,
    damping: 32,
    restDelta: 0.001,
  });

  return (
    <motion.div
      style={{ scaleX }}
      className="pointer-events-none fixed inset-x-0 top-0 z-50 h-[3px] origin-left bg-gradient-to-r from-[#E5A93C] via-brand-red to-[#E5A93C] shadow-[0_0_12px_rgba(229,169,60,0.5)]"
      aria-hidden="true"
    />
  );
}

/**
 * Masked 3D perspective editorial reveal container for smooth entrance on scroll.
 * Settles subtle rotateX depth without ever leaving content permanently hidden.
 */
export function EditorialReveal({
  children,
  delay = 0,
  y = 24,
  rotateX = 6,
  className = '',
}) {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <div style={{ perspective: '1100px' }} className={className}>
      <motion.div
        initial={{ opacity: 0, y, rotateX }}
        whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
        viewport={{ once: true, amount: 'some' }}
        transition={{ duration: 0.62, delay, ease: LUXURY_EASE }}
        className="will-change-transform"
      >
        {children}
      </motion.div>
    </div>
  );
}

/**
 * Subtle scroll-linked parallax wrapper for section headers or decorative elements.
 */
export function ParallaxLayer({
  children,
  range = 20,
  className = '',
}) {
  const ref = useRef(null);
  const prefersReduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });
  const y = useTransform(scrollYProgress, [0, 1], [range, -range]);

  return (
    <div ref={ref} className={className}>
      <motion.div
        style={prefersReduced ? undefined : { y }}
        className="will-change-transform"
      >
        {children}
      </motion.div>
    </div>
  );
}

/**
 * Scroll-linked parallax wrapper for editorial photographs & banners:
 * smoothly pans vertically AND scales (1.09 -> 1.0) as the user scrolls past.
 */
export function ParallaxImage({
  src,
  alt,
  className = '',
  imgClassName = '',
  loading = 'lazy',
  range = 28,
}) {
  const containerRef = useRef(null);
  const prefersReduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  });
  const y = useTransform(scrollYProgress, [0, 1], [-range, range]);
  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [1.1, 1.04, 1.0]);

  return (
    <div ref={containerRef} className={`overflow-hidden ${className}`}>
      <motion.img
        src={src}
        alt={alt}
        loading={loading}
        style={prefersReduced ? undefined : { y, scale }}
        className={`h-full w-full object-cover will-change-transform ${imgClassName}`}
      />
    </div>
  );
}

/**
 * Animated route wrapper for smooth cross-fade page transitions.
 */
export function PageTransition({ children }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -6 }}
      transition={{ duration: 0.28, ease: LUXURY_EASE }}
    >
      {children}
    </motion.div>
  );
}
