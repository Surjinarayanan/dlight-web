import { lazy, Suspense, useCallback, useEffect, useRef, useState } from 'react';
import { useReducedMotion } from 'framer-motion';
import WebGLErrorBoundary from './three/WebGLGuard';
import { useSupportsWebGL } from '../hooks/useSupportsWebGL';

const TravellerCoachSprite = lazy(() => import('./three/TravellerCoachSprite'));

const ROUTE_LINKS = [
  { id: 'enquiry-to-about', from: 'enquiry', fromY: 0.74, to: 'about-left', toY: 0.46, side: 'left' },
  { id: 'about-to-vehicles', from: 'about-right', fromY: 0.65, to: 'vehicles', toY: 0.16, side: 'right' },
  { id: 'vehicles-to-bridal', from: 'vehicles', fromY: 0.82, to: 'bridal', toY: 0.48, side: 'left' },
  { id: 'bridal-to-why', from: 'bridal', fromY: 0.52, to: 'why', toY: 0.22, side: 'right' },
  { id: 'why-to-gallery', from: 'why', fromY: 0.78, to: 'gallery', toY: 0.26, side: 'left' },
  { id: 'gallery-to-map', from: 'gallery', fromY: 0.76, to: 'map', toY: 0.36, side: 'right' },
  { id: 'map-to-cta', from: 'map', fromY: 0.78, to: 'cta', toY: 0.48, side: 'left' },
];

function buildExteriorArc(boxA, boxB, containerWidth, spec) {
  const y0 = boxA.top + boxA.height * spec.fromY;
  const y1 = boxB.top + boxB.height * spec.toY;
  if (y1 <= y0 + 24) return null;

  const isLeft = spec.side === 'left';
  const x0 = isLeft ? boxA.left - 1 : boxA.right + 1;
  const x1 = isLeft ? boxB.left - 1 : boxB.right + 1;

  // Keep control points strictly outside BOTH card boxes and sweep cleanly into side margins
  const xEdge = isLeft ? Math.min(x0, x1) : Math.max(x0, x1);
  const availSpace = isLeft ? Math.max(18, xEdge - 12) : Math.max(18, containerWidth - 12 - xEdge);
  const bow = Math.min(210, Math.max(24, availSpace * 0.95));
  const ctrlX = isLeft ? Math.max(10, xEdge - bow) : Math.min(containerWidth - 10, xEdge + bow);

  const dy = y1 - y0;
  const c1y = y0 + dy * 0.04;
  const c2y = y1 - dy * 0.04;

  return {
    id: spec.id,
    side: spec.side,
    x0,
    y0,
    x1,
    y1,
    d: `M ${x0.toFixed(1)} ${y0.toFixed(1)} C ${ctrlX.toFixed(1)} ${c1y.toFixed(1)}, ${ctrlX.toFixed(1)} ${c2y.toFixed(1)}, ${x1.toFixed(1)} ${y1.toFixed(1)}`,
  };
}

export default function ScrollDottedRoute({ containerRef, watchKey }) {
  const supportsWebGL = useSupportsWebGL();
  const prefersReducedMotion = useReducedMotion();

  const [layout, setLayout] = useState({ width: 0, height: 0, arcs: [] });

  const pathRefs = useRef([]);
  const maskPathRefs = useRef([]);
  const endDotRefs = useRef([]);
  const coachWrapRef = useRef(null);
  const coachSvgFallbackRef = useRef(null);

  const smoothFocusYRef = useRef(null);
  const angleRef = useRef(-Math.PI / 2);
  const speedRef = useRef(0);

  const measureRoute = useCallback(() => {
    const container = containerRef.current;
    if (!container) return;

    const cRect = container.getBoundingClientRect();
    if (cRect.width < 768) {
      setLayout({ width: cRect.width, height: cRect.height, arcs: [] });
      return;
    }

    const boxes = new Map();
    const stopEls = container.querySelectorAll('[data-route-stop]');
    stopEls.forEach((el) => {
      const key = el.getAttribute('data-route-stop');
      const r = el.getBoundingClientRect();
      if (r.width > 0 && r.height > 0) {
        boxes.set(key, {
          left: r.left - cRect.left,
          right: r.right - cRect.left,
          top: r.top - cRect.top,
          bottom: r.bottom - cRect.top,
          width: r.width,
          height: r.height,
        });
      }
    });

    const computedArcs = [];
    for (const spec of ROUTE_LINKS) {
      const boxA = boxes.get(spec.from);
      let boxB = boxes.get(spec.to);
      let effectiveSpec = spec;

      // Seamlessly bridge around Bridal Spotlight when a category filter hides it
      if (spec.to === 'bridal' && !boxB) {
        boxB = boxes.get('why');
        effectiveSpec = { ...spec, id: 'vehicles-to-why', to: 'why', toY: 0.24 };
      } else if (spec.from === 'bridal' && !boxes.get('bridal')) {
        continue;
      }

      if (boxA && boxB) {
        const arc = buildExteriorArc(boxA, boxB, cRect.width, effectiveSpec);
        if (arc) computedArcs.push(arc);
      }
    }

    setLayout({
      width: cRect.width,
      height: cRect.height,
      arcs: computedArcs,
    });
  }, [containerRef]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return undefined;

    const rafId = window.requestAnimationFrame(measureRoute);
    const resizeObs = new ResizeObserver(() => measureRoute());
    resizeObs.observe(container);
    window.addEventListener('resize', measureRoute, { passive: true });

    const settleTimer = window.setTimeout(measureRoute, 350);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.clearTimeout(settleTimer);
      resizeObs.disconnect();
      window.removeEventListener('resize', measureRoute);
    };
  }, [containerRef, measureRoute, watchKey]);

  useEffect(() => {
    const arcs = layout.arcs;
    const container = containerRef.current;
    if (!arcs.length || !container || prefersReducedMotion) return undefined;

    let frameId = 0;

    const tick = () => {
      const cRect = container.getBoundingClientRect();
      // Viewport center Y relative to container top
      const targetFocusY = window.innerHeight * 0.52 - cRect.top;

      if (smoothFocusYRef.current === null) {
        smoothFocusYRef.current = targetFocusY;
      } else {
        const delta = targetFocusY - smoothFocusYRef.current;
        speedRef.current = Math.min(40, Math.abs(delta));
        smoothFocusYRef.current += delta * 0.16;
      }

      const focusY = smoothFocusYRef.current;
      let chosenArcIdx = 0;
      let chosenT = 0;

      for (let i = 0; i < arcs.length; i += 1) {
        const arc = arcs[i];
        let p = 0;
        if (focusY >= arc.y1) {
          p = 1;
        } else if (focusY > arc.y0) {
          p = (focusY - arc.y0) / (arc.y1 - arc.y0);
        }

        const maskPath = maskPathRefs.current[i];
        if (maskPath) {
          maskPath.style.strokeDashoffset = String(1 - p);
        }

        const endDot = endDotRefs.current[i];
        if (endDot) {
          endDot.setAttribute(
            'fill',
            p >= 0.98 ? 'rgba(220, 38, 38, 0.45)' : 'rgba(148, 163, 184, 0.38)'
          );
        }

        if (focusY >= arc.y0 && focusY <= arc.y1) {
          chosenArcIdx = i;
          chosenT = p;
        } else if (focusY > arc.y1) {
          // Hold neatly at arc end until next arc starts
          const nextArc = arcs[i + 1];
          if (!nextArc) {
            chosenArcIdx = i;
            chosenT = 1;
          } else if (focusY < nextArc.y0) {
            const gapMid = (arc.y1 + nextArc.y0) / 2;
            if (focusY < gapMid) {
              chosenArcIdx = i;
              chosenT = 1;
            } else {
              chosenArcIdx = i + 1;
              chosenT = 0;
            }
          }
        }
      }

      const activePath = pathRefs.current[chosenArcIdx];
      if (activePath && coachWrapRef.current) {
        const totalLen = activePath.getTotalLength();
        if (totalLen > 0) {
          const dist = chosenT * totalLen;
          const pt = activePath.getPointAtLength(dist);
          const ptBack = activePath.getPointAtLength(Math.max(0, dist - 4));
          const ptAhead = activePath.getPointAtLength(Math.min(totalLen, dist + 4));

          const tx = ptAhead.x - ptBack.x;
          const ty = ptAhead.y - ptBack.y;
          // Screen +Y is downward while WebGL +Y is upward
          angleRef.current = Math.atan2(-ty, tx);

          coachWrapRef.current.style.transform = `translate3d(${(pt.x - 42).toFixed(1)}px, ${(pt.y - 42).toFixed(1)}px, 0)`;

          if (coachSvgFallbackRef.current) {
            const deg = (Math.atan2(ty, tx) * 180) / Math.PI;
            coachSvgFallbackRef.current.style.transform = `rotate(${deg.toFixed(1)}deg)`;
          }
        }
      }

      frameId = window.requestAnimationFrame(tick);
    };

    frameId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(frameId);
  }, [layout.arcs, containerRef, prefersReducedMotion]);

  if (!layout.arcs.length || layout.height <= 0) {
    return null;
  }

  const fallbackCoach = (
    <div
      ref={coachSvgFallbackRef}
      className="flex h-[84px] w-[84px] items-center justify-center"
    >
      <svg viewBox="0 0 64 40" className="h-11 w-14 drop-shadow-md">
        <rect x="6" y="8" width="44" height="24" rx="6" fill="#ffffff" stroke="#cbd5e1" strokeWidth="2" />
        <rect x="44" y="10" width="12" height="20" rx="5" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1.5" />
        <rect x="12" y="11" width="28" height="18" rx="3" fill="#e2e8f0" />
        <rect x="14" y="18" width="32" height="3" rx="1.5" fill="#dc2626" />
        <circle cx="55" cy="14" r="2" fill="#fde047" />
        <circle cx="55" cy="26" r="2" fill="#fde047" />
      </svg>
    </div>
  );

  return (
    <div
      className="pointer-events-none absolute inset-0 z-20 hidden md:block"
      aria-hidden="true"
    >
      <svg
        width={layout.width}
        height={layout.height}
        viewBox={`0 0 ${layout.width} ${layout.height}`}
        className="absolute inset-0 h-full w-full overflow-visible"
      >
        <defs>
          {layout.arcs.map((arc, idx) => (
            <mask key={`mask-${arc.id}`} id={`route-dot-mask-${arc.id}`}>
              <path
                ref={(el) => {
                  maskPathRefs.current[idx] = el;
                }}
                d={arc.d}
                fill="none"
                stroke="#ffffff"
                strokeWidth="16"
                strokeLinecap="round"
                pathLength="1"
                strokeDasharray="1 1"
                strokeDashoffset="1"
              />
            </mask>
          ))}
        </defs>

        {layout.arcs.map((arc, idx) => (
          <g key={arc.id}>
            {/* Subtle slate exterior hyphen dashes */}
            <path
              ref={(el) => {
                pathRefs.current[idx] = el;
              }}
              d={arc.d}
              fill="none"
              stroke="rgba(100, 116, 139, 0.22)"
              strokeWidth="1.8"
              strokeLinecap="butt"
              strokeDasharray="9 8"
            />

            {/* Soft crimson active hyphens progressively unveiled via mask on scroll */}
            <path
              d={arc.d}
              fill="none"
              stroke="rgba(220, 38, 38, 0.42)"
              strokeWidth="2.1"
              strokeLinecap="butt"
              strokeDasharray="9 8"
              mask={`url(#route-dot-mask-${arc.id})`}
            />

            {/* Subtle anchor markers sitting right on card edges */}
            <circle
              cx={arc.x0}
              cy={arc.y0}
              r="3"
              fill="rgba(220, 38, 38, 0.45)"
              stroke="rgba(255, 255, 255, 0.8)"
              strokeWidth="1.5"
            />
            <circle
              ref={(el) => {
                endDotRefs.current[idx] = el;
              }}
              cx={arc.x1}
              cy={arc.y1}
              r="3"
              fill="rgba(148, 163, 184, 0.38)"
              stroke="rgba(255, 255, 255, 0.8)"
              strokeWidth="1.5"
            />
          </g>
        ))}
      </svg>

      {/* Moving 3D D-LIGHT Traveller following scroll down the dotted arcs */}
      {!prefersReducedMotion && (
        <div
          ref={coachWrapRef}
          style={{
            transform: `translate3d(${(layout.arcs[0].x0 - 42).toFixed(1)}px, ${(layout.arcs[0].y0 - 42).toFixed(1)}px, 0)`,
          }}
          className="absolute left-0 top-0 h-[84px] w-[84px] opacity-45 will-change-transform"
        >
          {supportsWebGL ? (
            <WebGLErrorBoundary fallback={fallbackCoach}>
              <Suspense fallback={fallbackCoach}>
                <TravellerCoachSprite angleRef={angleRef} speedRef={speedRef} />
              </Suspense>
            </WebGLErrorBoundary>
          ) : (
            fallbackCoach
          )}
        </div>
      )}
    </div>
  );
}
