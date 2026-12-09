import { Link } from 'react-router-dom';

/**
 * Minimalist architectural Dlight Travel Mates brand mark and wordmark.
 * Supports light (dark text on white header) and dark (white text on dark footer) surfaces.
 */
export default function BrandLogo({ variant = 'light', className = '' }) {
  const isDarkSurface = variant === 'dark';

  return (
    <Link
      to="/"
      className={`inline-flex items-center gap-3 group focus:outline-none ${className}`}
      aria-label="Dlight Travel Mates Home"
    >
      <span
        className={`relative flex h-10 w-10 shrink-0 items-center justify-center rounded-xl transition-transform duration-300 group-hover:scale-105 ${isDarkSurface ? 'bg-white/10 ring-1 ring-white/15' : 'bg-charcoal-900 shadow-sm'
          }`}
      >
        <svg
          viewBox="0 0 40 40"
          fill="none"
          className="h-6 w-6"
          aria-hidden="true"
        >
          <path
            d="M9 8H20.5C27.4036 8 33 13.5964 33 20.5C33 27.4036 27.4036 33 20.5 33H9V8Z"
            stroke="#FFFFFF"
            strokeWidth="4.2"
            strokeLinejoin="round"
          />
          <path d="M9 17.5H23L18.5 23.5H9V17.5Z" fill="#DC2626" />
        </svg>
      </span>

      <span className="flex flex-col leading-none">
        <span
          className={`font-display text-lg font-extrabold tracking-tight sm:text-xl ${isDarkSurface ? 'text-white' : 'text-charcoal-900'
            }`}
        >
          D-LIGHT<span className="text-brand-red">.</span>
        </span>
        <span
          className={`mt-0.5 text-[10px] font-semibold uppercase tracking-[0.22em] ${isDarkSurface ? 'text-charcoal-300' : 'text-charcoal-500'
            }`}
        >
          TravelMates
        </span>
      </span>
    </Link>
  );
}

