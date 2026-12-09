import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Menu, MessageCircle, Phone, X } from 'lucide-react';
import BrandLogo from './BrandLogo';
import { LUXURY_EASE } from '../utils/motion';
import { COMPANY_INFO } from '../data/company';
import { buildWhatsAppUrl, formatGeneralWhatsAppMessage } from '../utils/whatsapp';

const NAV_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'About Us', to: '/about' },
  { label: 'Our Vehicles', to: '/vehicles' },
  { label: 'Gallery', to: '/gallery' },
  { label: 'Booking', to: '/booking' },
  { label: 'Contact', to: '/contact' },
];

export default function Navbar() {
  const [openForPath, setOpenForPath] = useState(null);
  const [scrolled, setScrolled] = useState(false);
  const { pathname } = useLocation();

  const mobileOpen = openForPath === pathname;
  const toggleMobileMenu = () => {
    setOpenForPath((prev) => (prev === pathname ? null : pathname));
  };

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 14);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const whatsappHref = buildWhatsAppUrl(formatGeneralWhatsAppMessage());

  return (
    <header
      className={`sticky top-0 z-40 w-full transition-all duration-300 ${
        scrolled
          ? 'border-b border-charcoal-200/80 bg-white/90 shadow-sm shadow-charcoal-950/5 backdrop-blur-xl'
          : 'border-b border-charcoal-100 bg-white/95 backdrop-blur-md'
      }`}
    >
      <div className="mx-auto flex h-18 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <BrandLogo variant="light" />

        {/* Desktop Navigation */}
        <nav className="hidden items-center gap-1 lg:flex" aria-label="Main navigation">
          {NAV_LINKS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              className={({ isActive }) =>
                `relative rounded-lg px-3.5 py-2 text-sm font-medium transition-colors duration-200 ${
                  isActive
                    ? 'text-charcoal-950 font-semibold'
                    : 'text-charcoal-600 hover:bg-charcoal-50 hover:text-charcoal-950'
                }`
              }
            >
              {({ isActive }) => (
                <>
                  <span className="relative z-10">{item.label}</span>
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-pill"
                      className="absolute inset-x-3 -bottom-0.5 h-[2.5px] rounded-full bg-brand-red"
                      transition={{ type: 'spring', stiffness: 450, damping: 34 }}
                    />
                  )}
                </>
              )}
            </NavLink>
          ))}
        </nav>

        {/* Desktop Actions */}
        <div className="hidden items-center gap-3 lg:flex">
          <a
            href={COMPANY_INFO.phoneHref}
            className="inline-flex items-center gap-2 rounded-xl border border-charcoal-200/80 bg-charcoal-50/70 px-3.5 py-2 text-xs font-semibold text-charcoal-800 transition hover:border-charcoal-300 hover:bg-charcoal-100"
            title="Call Dlight Travel Mates (Placeholder)"
          >
            <Phone className="h-3.5 w-3.5 text-brand-red" />
            <span className="tabular-nums">{COMPANY_INFO.phoneDisplay}</span>
          </a>

          <Link
            to="/booking"
            className="group inline-flex items-center justify-center gap-1.5 rounded-xl bg-brand-red px-5 py-2.5 text-sm font-semibold text-white shadow-sm shadow-red-900/15 transition-all duration-200 hover:-translate-y-0.5 hover:bg-brand-red-dark hover:shadow-md active:translate-y-0"
          >
            <span>Book Now</span>
            <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
        </div>

        {/* Mobile Controls */}
        <div className="flex items-center gap-2 lg:hidden">
          <Link
            to="/booking"
            className="inline-flex items-center justify-center rounded-lg bg-brand-red px-3.5 py-2 text-xs font-semibold text-white shadow-sm transition hover:bg-brand-red-dark"
          >
            Book Now
          </Link>
          <button
            type="button"
            onClick={toggleMobileMenu}
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-charcoal-200 bg-white text-charcoal-800 transition hover:bg-charcoal-50"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.28, ease: LUXURY_EASE }}
            className="overflow-hidden border-t border-charcoal-100 bg-white/98 backdrop-blur-xl lg:hidden"
          >
            <nav
              className="mx-auto flex max-w-7xl flex-col gap-1 px-4 py-4 sm:px-6"
              aria-label="Mobile navigation"
            >
              {NAV_LINKS.map((item, idx) => (
                <motion.div
                  key={item.to}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: idx * 0.035, duration: 0.25, ease: LUXURY_EASE }}
                >
                  <NavLink
                    to={item.to}
                    end={item.to === '/'}
                    className={({ isActive }) =>
                      `flex items-center justify-between rounded-xl px-4 py-3 text-base font-medium transition ${
                        isActive
                          ? 'bg-brand-red-light text-brand-red font-semibold'
                          : 'text-charcoal-800 hover:bg-charcoal-50'
                      }`
                    }
                  >
                    <span>{item.label}</span>
                    <ArrowUpRight className="h-4 w-4 text-charcoal-400" />
                  </NavLink>
                </motion.div>
              ))}

              <div className="mt-3 grid grid-cols-2 gap-2.5 border-t border-charcoal-100 pt-4">
                <a
                  href={COMPANY_INFO.phoneHref}
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-charcoal-200 bg-charcoal-50 px-3 py-3 text-sm font-semibold text-charcoal-900"
                >
                  <Phone className="h-4 w-4 text-brand-red" />
                  <span>Call Us</span>
                </a>
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-600 px-3 py-3 text-sm font-semibold text-white"
                >
                  <MessageCircle className="h-4 w-4" />
                  <span>WhatsApp</span>
                </a>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
