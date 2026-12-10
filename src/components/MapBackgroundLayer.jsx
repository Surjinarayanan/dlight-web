import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from 'framer-motion';

const BAND_HEIGHT = 840;
const STREET_TILE = 420;
const REPEAT_BANDS = [0, 1, 2, 3];

/**
 * Low-opacity light-theme teardrop map pin styled after 📍.
 */
function MapPinIcon({ className = 'h-9 w-9' }) {
  return (
    <svg viewBox="0 0 40 40" className={className} fill="none" aria-hidden="true">
      <circle
        cx="20"
        cy="20"
        r="18"
        fill="rgba(255,255,255,0.75)"
        stroke="rgba(220,38,38,0.16)"
        strokeWidth="1.1"
      />
      <ellipse cx="20" cy="31.5" rx="6.5" ry="2.2" fill="rgba(15,23,42,0.10)" />
      <path
        d="M20 7C14.7 7 10.5 11.1 10.5 16.3C10.5 23.1 20 30.8 20 30.8C20 30.8 29.5 23.1 29.5 16.3C29.5 11.1 25.3 7 20 7Z"
        fill="#f87171"
        stroke="#dc2626"
        strokeWidth="1"
        strokeLinejoin="round"
      />
      <circle cx="20" cy="16.2" r="3.6" fill="#ffffff" />
    </svg>
  );
}

/**
 * Low-opacity light-theme pushpin styled after 📌.
 */
function MapPushpinIcon({ className = 'h-9 w-9' }) {
  return (
    <svg viewBox="0 0 40 40" className={className} fill="none" aria-hidden="true">
      <circle
        cx="20"
        cy="20"
        r="18"
        fill="rgba(255,255,255,0.75)"
        stroke="rgba(225,29,72,0.14)"
        strokeWidth="1.1"
      />
      <g transform="rotate(28 20 20)">
        <rect x="14" y="8" width="12" height="4.2" rx="2" fill="#fb7185" />
        <path d="M16 12.2H24L22.6 19.8H17.4L16 12.2Z" fill="#f43f5e" />
        <rect x="12.5" y="19.8" width="15" height="3.6" rx="1.8" fill="#e11d48" />
        <path d="M19 23.4H21L20 32.5L19 23.4Z" fill="#94a3b8" />
      </g>
    </svg>
  );
}

/**
 * Low-opacity light-theme folded map styled after 🗺️.
 */
function FoldedMapIcon({ className = 'h-10 w-10' }) {
  return (
    <svg viewBox="0 0 44 44" className={className} fill="none" aria-hidden="true">
      <circle
        cx="22"
        cy="22"
        r="20"
        fill="rgba(255,255,255,0.75)"
        stroke="rgba(148,163,184,0.22)"
        strokeWidth="1.1"
      />
      <path
        d="M9 14.5L17.5 11.5L26.5 15L35 12V30L26.5 33L17.5 29.5L9 32.5V14.5Z"
        fill="#e0ecfe"
        stroke="#94a3b8"
        strokeWidth="1.2"
        strokeLinejoin="round"
      />
      <path d="M17.5 11.5V29.5L26.5 33V15L17.5 11.5Z" fill="#dcfce7" />
      <path d="M26.5 15V33L35 30V12L26.5 15Z" fill="#fef9c3" />
      <path
        d="M12.5 25C15.5 22 18.5 25.5 22 22C25.5 18.5 28 22 31.5 18"
        stroke="#f87171"
        strokeWidth="1.4"
        strokeDasharray="2.5 2.5"
        strokeLinecap="round"
      />
      <circle cx="12.5" cy="25" r="1.8" fill="#ef4444" />
      <circle cx="31.5" cy="18" r="1.8" fill="#60a5fa" />
    </svg>
  );
}

/**
 * Low-opacity light-theme dial compass styled after 🧭.
 */
function MapCompassIcon({ className = 'h-10 w-10', needleRotate }) {
  return (
    <svg viewBox="0 0 44 44" className={className} fill="none" aria-hidden="true">
      <circle
        cx="22"
        cy="22"
        r="20"
        fill="rgba(255,255,255,0.75)"
        stroke="rgba(148,163,184,0.22)"
        strokeWidth="1.1"
      />
      <circle cx="22" cy="22" r="13.5" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1.3" />
      <path
        d="M22 10.5V12.5M22 31.5V33.5M10.5 22H12.5M31.5 22H33.5"
        stroke="#cbd5e1"
        strokeWidth="1.2"
        strokeLinecap="round"
      />
      <motion.g style={{ rotate: needleRotate, originX: '22px', originY: '22px' }}>
        <polygon points="22,12 25.2,22 22,20 18.8,22" fill="#f87171" />
        <polygon points="22,32 25.2,22 22,24 18.8,22" fill="#94a3b8" />
        <circle cx="22" cy="22" r="2.1" fill="#ffffff" stroke="#94a3b8" strokeWidth="1.1" />
      </motion.g>
    </svg>
  );
}

const BAND_ICONS = [
  { id: 'pin-tl', type: 'pin', top: 68, style: { left: '2%' }, size: 'h-9 w-9', opacity: 'opacity-[0.52]' },
  { id: 'compass-tr', type: 'compass', top: 124, style: { right: '2.2%' }, size: 'h-10 w-10', opacity: 'opacity-[0.52]' },
  { id: 'pushpin-midl', type: 'pushpin', top: 215, style: { left: '24%' }, size: 'h-8 w-8', opacity: 'opacity-[0.38]' },
  { id: 'map-ml', type: 'map', top: 295, style: { left: '5%' }, size: 'h-10 w-10', opacity: 'opacity-[0.50]' },
  { id: 'pushpin-mr', type: 'pushpin', top: 360, style: { right: '4.5%' }, size: 'h-9 w-9', opacity: 'opacity-[0.52]' },
  { id: 'compass-bl', type: 'compass', top: 495, style: { left: '2.6%' }, size: 'h-9 w-9', opacity: 'opacity-[0.48]' },
  { id: 'pin-br', type: 'pin', top: 565, style: { right: '2%' }, size: 'h-9 w-9', opacity: 'opacity-[0.54]' },
  { id: 'pin-inner', type: 'pin', top: 635, style: { left: '74%' }, size: 'h-8 w-8', opacity: 'opacity-[0.36]' },
  { id: 'pushpin-ll', type: 'pushpin', top: 705, style: { left: '5.5%' }, size: 'h-9 w-9', opacity: 'opacity-[0.50]' },
  { id: 'map-lr', type: 'map', top: 755, style: { right: '5.5%' }, size: 'h-10 w-10', opacity: 'opacity-[0.50]' },
];

/**
 * Light, soft low-opacity scrolling cartographic map background.
 * Keeps street grids, water channels, green parks, highways, and map icons gentle
 * and subdued so foreground headings and cards stay clear and legible.
 */
export default function MapBackgroundLayer() {
  const prefersReducedMotion = useReducedMotion();
  const { scrollY } = useScroll();

  const streetY = useTransform(scrollY, (value) =>
    prefersReducedMotion ? 0 : -((value * 0.35) % STREET_TILE)
  );
  const featureY = useTransform(scrollY, (value) =>
    prefersReducedMotion ? 0 : -((value * 0.58) % BAND_HEIGHT)
  );
  const compassRotate = useTransform(scrollY, (value) =>
    prefersReducedMotion ? 0 : (value * 0.08) % 360
  );

  return (
    <div
      className="pointer-events-none absolute inset-0 overflow-hidden bg-[#f4f5f7] opacity-[0.44]"
      aria-hidden="true"
    >
      {/* Layer 1: Light low-opacity city blocks & subtle local streets */}
      <motion.div
        style={{ y: streetY }}
        className="absolute inset-x-0 top-0 h-[calc(100%+420px)] will-change-transform"
      >
        <svg className="h-full w-full" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern
              id="dlight-street-tile"
              width="420"
              height="420"
              patternUnits="userSpaceOnUse"
            >
              {/* Soft whisper-light city parcels & muted sage park areas */}
              <rect x="18" y="18" width="96" height="68" rx="7" fill="#ffffff" opacity="0.58" />
              <rect x="134" y="22" width="124" height="64" rx="8" fill="#e1f3e7" opacity="0.52" />
              <rect x="278" y="16" width="118" height="82" rx="8" fill="#ffffff" opacity="0.54" />
              <rect x="20" y="110" width="84" height="106" rx="7" fill="#e4effd" opacity="0.48" />
              <rect x="128" y="112" width="132" height="92" rx="7" fill="#ffffff" opacity="0.58" />
              <rect x="284" y="124" width="110" height="88" rx="8" fill="#e4f5ea" opacity="0.46" />
              <rect x="24" y="242" width="118" height="82" rx="7" fill="#ffffff" opacity="0.54" />
              <rect x="168" y="236" width="102" height="94" rx="7" fill="#edf1f6" opacity="0.65" />
              <rect x="292" y="234" width="106" height="98" rx="8" fill="#ffffff" opacity="0.56" />
              <rect x="34" y="346" width="150" height="54" rx="7" fill="#e4f5ea" opacity="0.44" />
              <rect x="210" y="348" width="176" height="52" rx="7" fill="#ffffff" opacity="0.56" />

              <path
                d="M 210 0 V 420 M 0 210 H 420"
                stroke="rgba(148,163,184,0.10)"
                strokeWidth="1"
                strokeDasharray="4 6"
                fill="none"
              />

              {/* Secondary local streets — light hairline borders */}
              <g
                fill="none"
                stroke="rgba(148,163,184,0.22)"
                strokeWidth="6.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M 0 98 L 420 104" />
                <path d="M 0 222 L 152 222 Q 210 222 256 218 L 420 218" />
                <path d="M 0 338 L 420 334" />
                <path d="M 118 0 L 122 222 L 154 336 L 154 420" />
                <path d="M 272 0 L 268 186 Q 268 220 282 246 L 284 420" />
                <path d="M 120 100 L 270 218" />
              </g>

              {/* Secondary local streets — crisp soft white fill */}
              <g
                fill="none"
                stroke="#ffffff"
                strokeWidth="4.6"
                strokeLinecap="round"
                strokeLinejoin="round"
                opacity="0.88"
              >
                <path d="M 0 98 L 420 104" />
                <path d="M 0 222 L 152 222 Q 210 222 256 218 L 420 218" />
                <path d="M 0 338 L 420 334" />
                <path d="M 118 0 L 122 222 L 154 336 L 154 420" />
                <path d="M 272 0 L 268 186 Q 268 220 282 246 L 284 420" />
                <path d="M 120 100 L 270 218" />
              </g>

              <circle
                cx="270"
                cy="219"
                r="7"
                fill="#e1f3e7"
                stroke="rgba(148,163,184,0.28)"
                strokeWidth="1.2"
              />
              <circle
                cx="120"
                cy="99"
                r="4.5"
                fill="#ffffff"
                stroke="rgba(148,163,184,0.24)"
                strokeWidth="1.1"
              />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#dlight-street-tile)" />
        </svg>
      </motion.div>

      {/* Layer 2: Soft low-opacity waterways, contours, pale highways & muted map icons */}
      <motion.div
        style={{ y: featureY }}
        className="absolute inset-x-0 top-0 will-change-transform"
      >
        {REPEAT_BANDS.map((bandIndex) => (
          <div key={bandIndex} className="relative h-[840px] w-full overflow-hidden">
            <svg
              viewBox="0 0 1600 840"
              preserveAspectRatio="none"
              className="absolute inset-0 h-full w-full"
              xmlns="http://www.w3.org/2000/svg"
            >
              {/* Soft pale-blue river curve */}
              <path
                d="M 420 0 C 310 180, 140 280, 190 440 C 245 610, 520 680, 420 840"
                fill="none"
                stroke="#d6e7fd"
                strokeWidth="28"
                opacity="0.65"
              />
              <path
                d="M 420 0 C 310 180, 140 280, 190 440 C 245 610, 520 680, 420 840"
                fill="none"
                stroke="#bfdbfe"
                strokeWidth="1.2"
                opacity="0.55"
              />

              {/* Subtle muted green contours */}
              <g fill="none" stroke="#bbf7d0" strokeWidth="1.3" opacity="0.55">
                <path d="M 1180 0 C 1220 140, 1420 210, 1490 360 C 1555 500, 1280 650, 1180 840" />
                <path d="M 1270 0 C 1300 120, 1475 180, 1535 320 C 1595 460, 1365 620, 1270 840" />
              </g>

              {/* Arterial highway corridors — white shoulder */}
              <g
                fill="none"
                stroke="#ffffff"
                strokeWidth="9.5"
                strokeLinecap="round"
                opacity="0.82"
              >
                <path d="M 1050 0 C 1020 190, 1340 290, 1320 470 C 1300 635, 1080 695, 1050 840" />
                <path d="M 65 0 C 125 180, 55 360, 115 540 C 165 690, 25 760, 65 840" />
                <path d="M 0 260 C 360 220, 620 420, 960 350 C 1240 290, 1420 420, 1600 260" />
              </g>

              {/* Soft muted amber border */}
              <g
                fill="none"
                stroke="#eab308"
                strokeWidth="5.4"
                strokeLinecap="round"
                opacity="0.22"
              >
                <path d="M 1050 0 C 1020 190, 1340 290, 1320 470 C 1300 635, 1080 695, 1050 840" />
                <path d="M 65 0 C 125 180, 55 360, 115 540 C 165 690, 25 760, 65 840" />
                <path d="M 0 260 C 360 220, 620 420, 960 350 C 1240 290, 1420 420, 1600 260" />
              </g>

              {/* Pale cream-gold road center */}
              <g
                fill="none"
                stroke="#fef3c7"
                strokeWidth="3.8"
                strokeLinecap="round"
                opacity="0.80"
              >
                <path d="M 1050 0 C 1020 190, 1340 290, 1320 470 C 1300 635, 1080 695, 1050 840" />
                <path d="M 65 0 C 125 180, 55 360, 115 540 C 165 690, 25 760, 65 840" />
                <path d="M 0 260 C 360 220, 620 420, 960 350 C 1240 290, 1420 420, 1600 260" />
              </g>
            </svg>

            {/* Light muted map icons */}
            {BAND_ICONS.map((icon) => (
              <div
                key={`${bandIndex}-${icon.id}`}
                style={{ top: `${icon.top}px`, ...icon.style }}
                className={`absolute ${icon.opacity}`}
              >
                {icon.type === 'pin' && <MapPinIcon className={icon.size} />}
                {icon.type === 'pushpin' && <MapPushpinIcon className={icon.size} />}
                {icon.type === 'map' && <FoldedMapIcon className={icon.size} />}
                {icon.type === 'compass' && (
                  <MapCompassIcon className={icon.size} needleRotate={compassRotate} />
                )}
              </div>
            ))}
          </div>
        ))}
      </motion.div>
    </div>
  );
}
