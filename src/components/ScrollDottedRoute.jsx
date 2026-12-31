import { lazy, Suspense, useCallback, useEffect, useRef, useState } from 'react';
import { useReducedMotion } from 'framer-motion';
import WebGLErrorBoundary from './three/WebGLGuard';
import { useSupportsWebGL } from '../hooks/useSupportsWebGL';

const TravellerCoachSprite = lazy(() => import('./three/TravellerCoachSprite'));

/**
 * Selective route segments separated by intentional visual breaks so the page
 * breathes naturally without continuous line/car clutter across every section.
 */
const ROUTE_SEGMENTS = [
  {
    id: 'enquiry-to-about',
    fromKey: 'enquiry',
    fromSide: 'left',
    fromYRatio: 0.72,
    toKey: 'about-left',
    toSide: 'left',
    toYRatio: 0.56,
  },
  // Clean break across About & Vehicles header
  {
    id: 'vehicles-to-bridal',
    fromKey: 'vehicles',
    fromSide: 'right',
    fromYRatio: 0.22,
    toKey: 'bridal',
    toFallbackKey: 'vehicles',
    toSide: 'right',
    toYRatio: 0.52,
    toFallbackYRatio: 0.85,
  },
  // Clean break across Why Choose Dlight
  {
    id: 'gallery-to-map',
    fromKey: 'gallery',
    fromSide: 'left',
    fromYRatio: 0.52,
    toKey: 'map',
    toSide: 'left',
    toYRatio: 0.36,
  },
  // Clean break before bottom CallToAction
];

const MAX_COACH_OPACITY = 0.96;

function getAnchorPoint(box, side, yRatio) {
  return {
    x: side === 'left' ? box.left - 1 : box.right + 1,
    y: box.top + box.height * yRatio,
  };
}

function buildMarginArc(ptA, ptB, side, containerWidth, id) {
  if (ptB.y <= ptA.y + 40) return null;

  const dir = side === 'left' ? -1 : 1;
  const avail = side === 'left' ? ptA.x - 16 : containerWidth - 16 - ptA.x;
  const bow = Math.min(68, Math.max(20, avail * 0.55));
  const ctrlX = Math.max(
    16,
    Math.min(containerWidth - 16, (ptA.x + ptB.x) * 0.5 + dir * bow)
  );
  const midY = (ptA.y + ptB.y) * 0.5;

  const d = [
    `M ${ptA.x.toFixed(1)} ${ptA.y.toFixed(1)}`,
    `C ${ctrlX.toFixed(1)} ${(ptA.y + (midY - ptA.y) * 0.45).toFixed(1)}, ${ctrlX.toFixed(1)} ${(midY + (ptB.y - midY) * 0.55).toFixed(1)}, ${ptB.x.toFixed(1)} ${ptB.y.toFixed(1)}`,
  ].join(' ');

  return {
    id,
    x0: ptA.x,
    y0: ptA.y,
    x1: ptB.x,
    y1: ptB.y,
    d,
  };
}

function smoothstep(edge0, edge1, x) {
  const t = Math.max(0, Math.min(1, (x - edge0) / Math.max(0.0001, edge1 - edge0)));
  return t * t * (3 - 2 * t);
}

export default function ScrollDottedRoute({ containerRef, watchKey }) {
  const supportsWebGL = useSupportsWebGL();
  const prefersReducedMotion = useReducedMotion();

  const [layout, setLayout] = useState({ width: 0, height: 0, segments: [] });

  const pathRefs = useRef([]);
  const maskPathRefs = useRef([]);
  const startDotRefs = useRef([]);
  const endDotRefs = useRef([]);
  const coachWrapRef = useRef(null);
  const coachSvgFallbackRef = useRef(null);

  const smoothFocusYRef = useRef(null);
  const segProgressRef = useRef([]);
  const activeSegIdxRef = useRef(0);
  const currentOpacityRef = useRef(0);
  const angleRef = useRef(-Math.PI / 2);
  const prevAngleRef = useRef(-Math.PI / 2);
  const speedRef = useRef(0);
  const bankRef = useRef(0);

  const measureRoute = useCallback(() => {
    const container = containerRef.current;
    if (!container) return;

    const cRect = container.getBoundingClientRect();
    if (cRect.width < 768) {
      setLayout({ width: cRect.width, height: cRect.height, segments: [] });
      return;
    }

    const boxes = new Map();
    const readBox = (el) => {
      const r = el.getBoundingClientRect();
      if (r.width <= 0 || r.height <= 0) return null;
      return {
        left: r.left - cRect.left,
        right: r.right - cRect.left,
        top: r.top - cRect.top,
        bottom: r.bottom - cRect.top,
        width: r.width,
        height: r.height,
      };
    };

    container.querySelectorAll('[data-route-stop]').forEach((el) => {
      const b = readBox(el);
      if (b) boxes.set(el.getAttribute('data-route-stop'), b);
    });

    const computed = [];
    for (const spec of ROUTE_SEGMENTS) {
      const boxA = boxes.get(spec.fromKey);
      let boxB = boxes.get(spec.toKey);
      let toRatio = spec.toYRatio;

      if (!boxB && spec.toFallbackKey) {
        boxB = boxes.get(spec.toFallbackKey);
        toRatio = spec.toFallbackYRatio ?? spec.toYRatio;
      }

      if (boxA && boxB) {
        const ptA = getAnchorPoint(boxA, spec.fromSide, spec.fromYRatio);
        const ptB = getAnchorPoint(boxB, spec.toSide, toRatio);
        const seg = buildMarginArc(ptA, ptB, spec.fromSide, cRect.width, spec.id);
        if (seg) computed.push(seg);
      }
    }

    setLayout({
      width: cRect.width,
      height: cRect.height,
      segments: computed,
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
    const segments = layout.segments;
    const container = containerRef.current;
    if (!segments.length || !container || prefersReducedMotion) return undefined;

    let frameId = 0;
    segProgressRef.current = segments.map(() => 0);
    let initialized = false;

    const tick = () => {
      const cRect = container.getBoundingClientRect();
      const targetFocusY = window.innerHeight * 0.52 - cRect.top;

      if (smoothFocusYRef.current === null) {
        smoothFocusYRef.current = targetFocusY;
      } else {
        smoothFocusYRef.current += (targetFocusY - smoothFocusYRef.current) * 0.16;
      }
      const focusY = smoothFocusYRef.current;

      // Determine active segment (if inside a break zone, fade coach out cleanly)
      let inSegmentIdx = -1;
      let nearestDist = Infinity;
      let nearestIdx = 0;

      for (let i = 0; i < segments.length; i += 1) {
        const seg = segments[i];
        let rawT = 0;
        if (focusY >= seg.y1) rawT = 1;
        else if (focusY > seg.y0) rawT = (focusY - seg.y0) / Math.max(1, seg.y1 - seg.y0);

        if (!initialized) {
          segProgressRef.current[i] = rawT;
        } else {
          const prevT = segProgressRef.current[i] ?? rawT;
          segProgressRef.current[i] = prevT + (rawT - prevT) * 0.14;
        }

        const p = segProgressRef.current[i];

        const maskPath = maskPathRefs.current[i];
        if (maskPath) {
          maskPath.style.strokeDashoffset = String(Math.max(0, 1 - p));
        }

        const endDot = endDotRefs.current[i];
        if (endDot) {
          endDot.setAttribute(
            'fill',
            p >= 0.96 ? 'rgba(220, 38, 38, 0.45)' : 'rgba(255, 255, 255, 0.7)'
          );
        }

        const startDot = startDotRefs.current[i];
        if (startDot) {
          startDot.setAttribute(
            'fill',
            p > 0.03 ? 'rgba(220, 38, 38, 0.45)' : 'rgba(255, 255, 255, 0.7)'
          );
        }

        if (focusY >= seg.y0 - 35 && focusY <= seg.y1 + 35) {
          inSegmentIdx = i;
        }

        const midY = (seg.y0 + seg.y1) * 0.5;
        const dMid = Math.abs(focusY - midY);
        if (dMid < nearestDist) {
          nearestDist = dMid;
          nearestIdx = i;
        }
      }
      initialized = true;

      if (inSegmentIdx !== -1) {
        activeSegIdxRef.current = inSegmentIdx;
      } else {
        activeSegIdxRef.current = nearestIdx;
      }

      const activeIdx = activeSegIdxRef.current;
      const activePath = pathRefs.current[activeIdx];
      const activeSeg = segments[activeIdx];
      const activeP = segProgressRef.current[activeIdx] ?? 0;

      // Fade coach smoothly out during breaks and at segment endpoints
      let targetOpacity = 0;
      if (inSegmentIdx !== -1 && activeSeg) {
        const edgeFade = smoothstep(0, 0.08, activeP) * smoothstep(1, 0.92, activeP);
        targetOpacity = MAX_COACH_OPACITY * Math.max(0.45, edgeFade);
      }
      currentOpacityRef.current += (targetOpacity - currentOpacityRef.current) * 0.12;

      if (activePath && coachWrapRef.current) {
        const totalLen = activePath.getTotalLength();
        if (totalLen > 0) {
          const dist = activeP * totalLen;
          const pt = activePath.getPointAtLength(dist);
          const ptBack = activePath.getPointAtLength(Math.max(0, dist - 6));
          const ptAhead = activePath.getPointAtLength(Math.min(totalLen, dist + 6));

          const tx = ptAhead.x - ptBack.x;
          const ty = ptAhead.y - ptBack.y;
          const nextAngle = Math.atan2(-ty, tx);

          const angDiff = Math.atan2(
            Math.sin(nextAngle - prevAngleRef.current),
            Math.cos(nextAngle - prevAngleRef.current)
          );
          bankRef.current = angDiff * 3.2;
          prevAngleRef.current = nextAngle;
          angleRef.current = nextAngle;

          // Approximate velocity for wheel spin
          const rawDiff = activeSeg
            ? Math.abs(
                (focusY >= activeSeg.y1
                  ? 1
                  : focusY <= activeSeg.y0
                    ? 0
                    : (focusY - activeSeg.y0) / Math.max(1, activeSeg.y1 - activeSeg.y0)) -
                  activeP
              )
            : 0;
          speedRef.current = Math.min(28, rawDiff * 160);

          coachWrapRef.current.style.transform = `translate3d(${(pt.x - 46).toFixed(1)}px, ${(pt.y - 46).toFixed(1)}px, 0)`;
          coachWrapRef.current.style.opacity = currentOpacityRef.current.toFixed(3);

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
  }, [layout.segments, containerRef, prefersReducedMotion]);

  if (!layout.segments.length || layout.height <= 0) {
    return null;
  }

  const fallbackCoach = (
    <div
      ref={coachSvgFallbackRef}
      className="flex h-[92px] w-[92px] items-center justify-center drop-shadow-sm"
    >
      <svg viewBox="0 0 92 52" className="h-12 w-16">
        <polygon points="68,14 90,6 90,22" fill="rgba(253, 224, 71, 0.2)" />
        <polygon points="68,38 90,30 90,46" fill="rgba(253, 224, 71, 0.2)" />
        <rect x="10" y="10" width="56" height="32" rx="8" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1.6" />
        <rect x="52" y="13" width="16" height="26" rx="6" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1.4" />
        <rect x="16" y="14" width="34" height="24" rx="4" fill="#1e293b" />
        <rect x="24" y="17" width="18" height="18" rx="3" fill="#e2e8f0" />
        <rect x="18" y="24" width="38" height="4" rx="2" fill="#dc2626" />
        <circle cx="67" cy="17" r="2" fill="#fde047" />
        <circle cx="67" cy="35" r="2" fill="#fde047" />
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
          {layout.segments.map((seg, idx) => (
            <mask key={`mask-${seg.id}`} id={`route-dot-mask-${seg.id}`}>
              <path
                ref={(el) => {
                  maskPathRefs.current[idx] = el;
                }}
                d={seg.d}
                fill="none"
                stroke="#ffffff"
                strokeWidth="18"
                strokeLinecap="round"
                pathLength="1"
                strokeDasharray="1 1"
                strokeDashoffset="1"
              />
            </mask>
          ))}
        </defs>

        {layout.segments.map((seg, idx) => (
          <g key={seg.id}>
            {/* Subtle dark-slate roadway ribbon */}
            <path
              d={seg.d}
              fill="none"
              stroke="rgba(255, 255, 255, 0.04)"
              strokeWidth="12"
              strokeLinecap="round"
            />
            <path
              d={seg.d}
              fill="none"
              stroke="rgba(148, 163, 184, 0.06)"
              strokeWidth="8"
              strokeLinecap="round"
            />

            {/* Ahead low-opacity slate dashes */}
            <path
              ref={(el) => {
                pathRefs.current[idx] = el;
              }}
              d={seg.d}
              fill="none"
              stroke="rgba(148, 163, 184, 0.24)"
              strokeWidth="1.7"
              strokeLinecap="round"
              strokeDasharray="7 7"
            />

            {/* Soft amber-crimson highlight trail behind the coach */}
            <path
              d={seg.d}
              fill="none"
              stroke="rgba(229, 169, 60, 0.10)"
              strokeWidth="8"
              strokeLinecap="round"
              mask={`url(#route-dot-mask-${seg.id})`}
            />

            {/* Subdued glowing crimson route dashes revealed behind the coach */}
            <path
              d={seg.d}
              fill="none"
              stroke="rgba(244, 63, 94, 0.55)"
              strokeWidth="2.1"
              strokeLinecap="round"
              strokeDasharray="7 6"
              mask={`url(#route-dot-mask-${seg.id})`}
            />

            {/* Subtle start & end anchor markers */}
            <circle
              ref={(el) => {
                startDotRefs.current[idx] = el;
              }}
              cx={seg.x0}
              cy={seg.y0}
              r="3.4"
              fill="rgba(15, 23, 42, 0.85)"
              stroke="rgba(229, 169, 60, 0.48)"
              strokeWidth="1.5"
            />
            <circle
              ref={(el) => {
                endDotRefs.current[idx] = el;
              }}
              cx={seg.x1}
              cy={seg.y1}
              r="3.4"
              fill="rgba(15, 23, 42, 0.85)"
              stroke="rgba(148, 163, 184, 0.42)"
              strokeWidth="1.5"
            />
          </g>
        ))}
      </svg>

      {/* Crisp 3D D-LIGHT Coach appearing along active route segments */}
      {!prefersReducedMotion && (
        <div
          ref={coachWrapRef}
          style={{
            transform: `translate3d(${(layout.segments[0].x0 - 46).toFixed(1)}px, ${(layout.segments[0].y0 - 46).toFixed(1)}px, 0)`,
            opacity: 0,
          }}
          className="absolute left-0 top-0 h-[92px] w-[92px] drop-shadow-[0_8px_16px_rgba(15,23,42,0.18)] will-change-[transform,opacity]"
        >
          {supportsWebGL ? (
            <WebGLErrorBoundary fallback={fallbackCoach}>
              <Suspense fallback={fallbackCoach}>
                <TravellerCoachSprite
                  angleRef={angleRef}
                  speedRef={speedRef}
                  bankRef={bankRef}
                />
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
