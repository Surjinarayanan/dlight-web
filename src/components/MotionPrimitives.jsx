import { useEffect, useRef, useState } from 'react';
import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion';
import { LUXURY_EASE } from '../utils/motion';

const PARALLAX_SPRING = {
  stiffness: 130,
  damping: 26,
  mass: 0.45,
};

function useIsDesktopViewport() {
  const [isDesktop, setIsDesktop] = useState(() =>
    typeof window !== 'undefined' ? window.innerWidth >= 768 : false
  );

  useEffect(() => {
    const mq = window.matchMedia?.('(min-width: 768px)');
    if (!mq) return undefined;
    const update = () => setIsDesktop(mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);

  return isDesktop;
}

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
 * Smooth spring-damped scroll-linked parallax wrapper for section headers,
 * cards, and decorative ambient layers.
 */
export function ParallaxLayer({
  children,
  range = 24,
  xRange = 0,
  scaleFrom = 1,
  scaleTo = 1,
  desktopOnly = false,
  className = '',
}) {
  const ref = useRef(null);
  const prefersReduced = useReducedMotion();
  const isDesktop = useIsDesktopViewport();
  const active = !prefersReduced && (!desktopOnly || isDesktop);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });
  const smoothProgress = useSpring(scrollYProgress, PARALLAX_SPRING);
  const y = useTransform(smoothProgress, [0, 1], [range, -range]);
  const x = useTransform(smoothProgress, [0, 1], [-xRange, xRange]);
  const scale = useTransform(smoothProgress, [0, 0.5, 1], [scaleFrom, 1, scaleTo]);

  return (
    <div ref={ref} className={className}>
      <motion.div
        style={active ? { y, x, scale } : undefined}
        className="h-full will-change-transform"
      >
        {children}
      </motion.div>
    </div>
  );
}

/**
 * Desktop multi-speed staggered grid column parallax wrapper:
 * offsets columns subtly at opposing speeds on scroll while keeping mobile single-column flat.
 */
export function ParallaxColumn({
  children,
  index = 0,
  speed = 16,
  className = '',
}) {
  const offset = index % 3 === 1 ? -speed : speed;
  return (
    <ParallaxLayer range={offset} desktopOnly className={className}>
      {children}
    </ParallaxLayer>
  );
}

/**
 * Scroll-linked spring parallax wrapper for editorial photographs & banners:
 * smoothly pans vertically AND scales (1.12 -> 1.0) as the user scrolls past.
 */
export function ParallaxImage({
  src,
  alt,
  className = '',
  imgClassName = '',
  loading = 'lazy',
  range = 32,
}) {
  const containerRef = useRef(null);
  const prefersReduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  });
  const smoothProgress = useSpring(scrollYProgress, PARALLAX_SPRING);
  const y = useTransform(smoothProgress, [0, 1], [-range, range]);
  const scale = useTransform(smoothProgress, [0, 0.5, 1], [1.14, 1.06, 1.0]);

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
