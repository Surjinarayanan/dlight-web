import { useRef } from 'react';
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from 'framer-motion';

/**
 * Interactive 3D perspective tilt container with dynamic frosted specular glare
 * and preserve-3d depth support for layered inner titles, prices, and buttons.
 * Disables pointer tilt smoothly on touch devices and prefers-reduced-motion.
 */
export default function Tilt3DCard({
  children,
  className = '',
  maxTilt = 7,
  glareOpacity = 0.24,
  scaleOnHover = 1.015,
}) {
  const cardRef = useRef(null);
  const prefersReduced = useReducedMotion();

  const rawRotateX = useMotionValue(0);
  const rawRotateY = useMotionValue(0);
  const rawGlareX = useMotionValue(50);
  const rawGlareY = useMotionValue(50);
  const rawGlareOpacity = useMotionValue(0);

  const springConfig = { stiffness: 250, damping: 24, mass: 0.6 };
  const rotateX = useSpring(rawRotateX, springConfig);
  const rotateY = useSpring(rawRotateY, springConfig);
  const glareX = useSpring(rawGlareX, springConfig);
  const glareY = useSpring(rawGlareY, springConfig);
  const glareAlpha = useSpring(rawGlareOpacity, { stiffness: 220, damping: 26 });

  const glareBackground = useMotionTemplate`radial-gradient(460px circle at ${glareX}% ${glareY}%, rgba(255, 255, 255, ${glareAlpha}), rgba(220, 38, 38, calc(${glareAlpha} * 0.14)) 38%, transparent 66%)`;

  const handlePointerMove = (e) => {
    if (prefersReduced || e.pointerType === 'touch') return;
    if (typeof window !== 'undefined' && window.matchMedia?.('(pointer: coarse)').matches) return;

    const el = cardRef.current;
    if (!el) return;

    const rect = el.getBoundingClientRect();
    if (!rect.width || !rect.height) return;

    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;

    const tiltY = (px - 0.5) * (maxTilt * 2);
    const tiltX = (0.5 - py) * (maxTilt * 2);

    rawRotateX.set(tiltX);
    rawRotateY.set(tiltY);
    rawGlareX.set(px * 100);
    rawGlareY.set(py * 100);
    rawGlareOpacity.set(glareOpacity);
  };

  const handlePointerLeave = () => {
    rawRotateX.set(0);
    rawRotateY.set(0);
    rawGlareOpacity.set(0);
  };

  return (
    <div style={{ perspective: '1200px' }} className="h-full">
      <motion.div
        ref={cardRef}
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        whileHover={prefersReduced ? undefined : { scale: scaleOnHover }}
        style={
          prefersReduced
            ? undefined
            : {
                rotateX,
                rotateY,
                transformStyle: 'preserve-3d',
              }
        }
        className={`relative will-change-transform ${className}`}
      >
        {children}
        {!prefersReduced && (
          <motion.div
            aria-hidden="true"
            style={{ background: glareBackground }}
            className="pointer-events-none absolute inset-0 z-20 rounded-[inherit]"
          />
        )}
      </motion.div>
    </div>
  );
}
