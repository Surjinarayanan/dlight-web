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
 * Crisp teardrop map pin styled after 📍 in light cartographic crimson-red.
 */
function MapPinIcon({ className = 'h-9 w-9' }) {
  return (
    <svg viewBox="0 0 40 40" className={className} fill="none" aria-hidden="true">
      <circle
        cx="20"
        cy="20"
        r="18"
        fill="rgba(255,255,255,0.88)"
        stroke="rgba(220,38,38,0.22)"
        strokeWidth="1.2"
      />
      <ellipse cx="20" cy="31.5" rx="6.5" ry="2.2" fill="rgba(15,23,42,0.14)" />
      <path
        d="M20 7C14.7 7 10.5 11.1 10.5 16.3C10.5 23.1 20 30.8 20 30.8C20 30.8 29.5 23.1 29.5 16.3C29.5 11.1 25.3 7 20 7Z"
        fill="#ef4444"
        stroke="#b91c1c"
        strokeWidth="1.1"
        strokeLinejoin="round"
      />
      <circle cx="20" cy="16.2" r="3.6" fill="#ffffff" />
    </svg>
  );
}

/**
 * Crisp pushpin styled after 📌 with coral-red cap and metallic pin tip.
 */
function MapPushpinIcon({ className = 'h-9 w-9' }) {
  return (
    <svg viewBox="0 0 40 40" className={className} fill="none" aria-hidden="true">
      <circle
        cx="20"
        cy="20"
        r="18"
        fill="rgba(255,255,255,0.88)"
        stroke="rgba(225,29,72,0.20)"
        strokeWidth="1.2"
      />
      <g transform="rotate(28 20 20)">
        <rect x="14" y="8" width="12" height="4.2" rx="2" fill="#e11d48" />
        <path d="M16 12.2H24L22.6 19.8H17.4L16 12.2Z" fill="#f43f5e" />
        <rect x="12.5" y="19.8" width="15" height="3.6" rx="1.8" fill="#be123c" />
        <path d="M19 23.4H21L20 32.5L19 23.4Z" fill="#64748b" />
      </g>
    </svg>
  );
}

/**
 * Folded world/route map styled after 🗺️ in pastel sky-blue, mint-green & red trail.
 */
function FoldedMapIcon({ className = 'h-10 w-10' }) {
  return (
    <svg viewBox="0 0 44 44" className={className} fill="none" aria-hidden="true">
      <circle
        cx="22"
        cy="22"
        r="20"
        fill="rgba(255,255,255,0.88)"
        stroke="rgba(59,130,246,0.22)"
        strokeWidth="1.2"
      />
      <path
        d="M9 14.5L17.5 11.5L26.5 15L35 12V30L26.5 33L17.5 29.5L9 32.5V14.5Z"
        fill="#dbeafe"
        stroke="#64748b"
        strokeWidth="1.3"
        strokeLinejoin="round"
      />
      <path d="M17.5 11.5V29.5L26.5 33V15L17.5 11.5Z" fill="#bbf7d0" />
      <path d="M26.5 15V33L35 30V12L26.5 15Z" fill="#fef3c7" opacity="0.85" />
      <path
        d="M12.5 25C15.5 22 18.5 25.5 22 22C25.5 18.5 28 22 31.5 18"
        stroke="#ef4444"
        strokeWidth="1.6"
        strokeDasharray="2.5 2.5"
        strokeLinecap="round"
      />
      <circle cx="12.5" cy="25" r="1.9" fill="#dc2626" />
      <circle cx="31.5" cy="18" r="1.9" fill="#0ea5e9" />
    </svg>
  );
}

/**
 * Classic cartographic compass styled after 🧭 with red North pointer and slate South pointer.
 */
function MapCompassIcon({ className = 'h-10 w-10', needleRotate }) {
  return (
    <svg viewBox="0 0 44 44" className={className} fill="none" aria-hidden="true">
      <circle
        cx="22"
        cy="22"
        r="20"
        fill="rgba(255,255,255,0.88)"
        stroke="rgba(100,116,139,0.24)"
        strokeWidth="1.2"
      />
      <circle cx="22" cy="22" r="13.5" fill="#f8fafc" stroke="#94a3b8" strokeWidth="1.5" />
      <path
        d="M22 10.5V12.5M22 31.5V33.5M10.5 22H12.5M31.5 22H33.5"
        stroke="#cbd5e1"
        strokeWidth="1.3"
        strokeLinecap="round"
      />
      <motion.g style={{ rotate: needleRotate, originX: '22px', originY: '22px' }}>
        <polygon points="22,12 25.2,22 22,20 18.8,22" fill="#ef4444" />
        <polygon points="22,32 25.2,22 22,24 18.8,22" fill="#64748b" />
        <circle cx="22" cy="22" r="2.2" fill="#ffffff" stroke="#475569" strokeWidth="1.1" />
      </motion.g>
    </svg>
  );
}

const BAND_ICONS = [
  { id: 'pin-tl', type: 'pin', top: 68, style: { left: '2%' }, size: 'h-10 w-10', opacity: 'opacity-[0.72]' },
  { id: 'compass-tr', type: 'compass', top: 124, style: { right: '2.2%' }, size: 'h-11 w-11', opacity: 'opacity-[0.72]' },
  { id: 'pushpin-midl', type: 'pushpin', top: 215, style: { left: '24%' }, size: 'h-8 w-8', opacity: 'opacity-[0.55]' },
  { id: 'map-ml', type: 'map', top: 295, style: { left: '5%' }, size: 'h-11 w-11', opacity: 'opacity-[0.72]' },
  { id: 'pushpin-mr', type: 'pushpin', top: 360, style: { right: '4.5%' }, size: 'h-10 w-10', opacity: 'opacity-[0.72]' },
  { id: 'compass-bl', type: 'compass', top: 495, style: { left: '2.6%' }, size: 'h-9 w-9', opacity: 'opacity-[0.68]' },
  { id: 'pin-br', type: 'pin', top: 565, style: { right: '2%' }, size: 'h-10 w-10', opacity: 'opacity-[0.74]' },
  { id: 'pin-inner', type: 'pin', top: 635, style: { left: '74%' }, size: 'h-8 w-8', opacity: 'opacity-[0.52]' },
  { id: 'pushpin-ll', type: 'pushpin', top: 705, style: { left: '5.5%' }, size: 'h-9 w-9', opacity: 'opacity-[0.70]' },
  { id: 'map-lr', type: 'map', top: 755, style: { right: '5.5%' }, size: 'h-11 w-11', opacity: 'opacity-[0.72]' },
];

/**
 * Light-tinted, low-opacity scrolling cartographic map background.
 * Uses soft map colors (warm alabaster land, sky-blue waterways, sage parks,
 * soft amber arterial highways, crisp white streets, and subtle color map icons).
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
      className="pointer-events-none absolute inset-0 overflow-hidden bg-[#f4f5f7] opacity-[0.76]"
      aria-hidden="true"
    >
      {/* Layer 1: Seamless scrolling urban blocks, green parks & crisp white local streets */}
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
              {/* Soft warm cream city parcels + pastel sage-mint park blocks */}
              <rect x="18" y="18" width="96" height="68" rx="7" fill="#ffffff" opacity="0.72" />
              <rect x="134" y="22" width="124" height="64" rx="8" fill="#d9f2e1" opacity="0.58" />
              <rect x="278" y="16" width="118" height="82" rx="8" fill="#ffffff" opacity="0.68" />
              <rect x="20" y="110" width="84" height="106" rx="7" fill="#e6effc" opacity="0.52" />
              <rect x="128" y="112" width="132" height="92" rx="7" fill="#ffffff" opacity="0.74" />
              <rect x="284" y="124" width="110" height="88" rx="8" fill="#dcf4e4" opacity="0.54" />
              <rect x="24" y="242" width="118" height="82" rx="7" fill="#ffffff" opacity="0.72" />
              <rect x="168" y="236" width="102" height="94" rx="7" fill="#f3f5f8" opacity="0.78" />
              <rect x="292" y="234" width="106" height="98" rx="8" fill="#ffffff" opacity="0.70" />
              <rect x="34" y="346" width="150" height="54" rx="7" fill="#dcf4e4" opacity="0.50" />
              <rect x="210" y="348" width="176" height="52" rx="7" fill="#ffffff" opacity="0.72" />

              <path
                d="M 210 0 V 420 M 0 210 H 420"
                stroke="rgba(148,163,184,0.12)"
                strokeWidth="1"
                strokeDasharray="4 6"
                fill="none"
              />

              {/* Secondary local streets — soft slate border underneath */}
              <g
                fill="none"
                stroke="rgba(148,163,184,0.34)"
                strokeWidth="7"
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

              {/* Secondary local streets — clean white road fill */}
              <g
                fill="none"
                stroke="#ffffff"
                strokeWidth="5"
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

              <circle
                cx="270"
                cy="219"
                r="7.5"
                fill="#dcf4e4"
                stroke="rgba(148,163,184,0.42)"
                strokeWidth="1.4"
              />
              <circle
                cx="120"
                cy="99"
                r="5"
                fill="#ffffff"
                stroke="rgba(148,163,184,0.38)"
                strokeWidth="1.2"
              />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#dlight-street-tile)" />
        </svg>
      </motion.div>

      {/* Layer 2: Scrolling blue waterways, green contours, amber highways & colored map icons */}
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
              {/* Soft Kerala sky-blue river / backwater corridor */}
              <path
                d="M 420 0 C 310 180, 140 280, 190 440 C 245 610, 520 680, 420 840"
                fill="none"
                stroke="#bfdbfe"
                strokeWidth="30"
                opacity="0.72"
              />
              <path
                d="M 420 0 C 310 180, 140 280, 190 440 C 245 610, 520 680, 420 840"
                fill="none"
                stroke="#93c5fd"
                strokeWidth="1.4"
                opacity="0.55"
              />

              {/* Soft highland mint-green contour lines */}
              <g fill="none" stroke="#86efac" strokeWidth="1.5" opacity="0.55">
                <path d="M 1180 0 C 1220 140, 1420 210, 1490 360 C 1555 500, 1280 650, 1180 840" />
                <path d="M 1270 0 C 1300 120, 1475 180, 1535 320 C 1595 460, 1365 620, 1270 840" />
              </g>

              {/* Arterial highway corridors — white outer shoulder */}
              <g
                fill="none"
                stroke="#ffffff"
                strokeWidth="10.5"
                strokeLinecap="round"
                opacity="0.92"
              >
                <path d="M 1050 0 C 1020 190, 1340 290, 1320 470 C 1300 635, 1080 695, 1050 840" />
                <path d="M 65 0 C 125 180, 55 360, 115 540 C 165 690, 25 760, 65 840" />
                <path d="M 0 260 C 360 220, 620 420, 960 350 C 1240 290, 1420 420, 1600 260" />
              </g>

              {/* Arterial highway amber border */}
              <g
                fill="none"
                stroke="#f59e0b"
                strokeWidth="6.2"
                strokeLinecap="round"
                opacity="0.38"
              >
                <path d="M 1050 0 C 1020 190, 1340 290, 1320 470 C 1300 635, 1080 695, 1050 840" />
                <path d="M 65 0 C 125 180, 55 360, 115 540 C 165 690, 25 760, 65 840" />
                <path d="M 0 260 C 360 220, 620 420, 960 350 C 1240 290, 1420 420, 1600 260" />
              </g>

              {/* Arterial highway warm soft-gold core */}
              <g
                fill="none"
                stroke="#fef08a"
                strokeWidth="4.2"
                strokeLinecap="round"
                opacity="0.88"
              >
                <path d="M 1050 0 C 1020 190, 1340 290, 1320 470 C 1300 635, 1080 695, 1050 840" />
                <path d="M 65 0 C 125 180, 55 360, 115 540 C 165 690, 25 760, 65 840" />
                <path d="M 0 260 C 360 220, 620 420, 960 350 C 1240 290, 1420 420, 1600 260" />
              </g>
            </svg>

            {/* Colored light-opacity cartographic icons (📍, 📌, 🗺️, 🧭) */}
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
