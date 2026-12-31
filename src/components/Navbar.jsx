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
        scrolled ? 'px-2 pt-2.5 sm:px-5 sm:pt-3' : ''
      }`}
    >
      <div
        className={`mx-auto transition-all duration-300 ${
          scrolled
            ? 'max-w-7xl rounded-2xl border border-white/14 bg-[#0B101D]/82 shadow-[0_20px_50px_-14px_rgba(0,0,0,0.85),0_0_24px_-12px_rgba(229,169,60,0.18)] backdrop-blur-2xl backdrop-saturate-150'
            : 'w-full border-b border-white/10 bg-[#07090F]/72 backdrop-blur-xl backdrop-saturate-150'
        }`}
      >
        <div className="mx-auto flex h-18 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <BrandLogo variant="dark" />

          {/* Desktop Navigation */}
          <nav className="hidden items-center gap-1 lg:flex" aria-label="Main navigation">
            {NAV_LINKS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) =>
                  `group relative rounded-xl px-3.5 py-2 text-sm font-medium transition-all duration-200 ${
                    isActive
                      ? 'font-semibold text-white'
                      : 'text-slate-300 hover:bg-white/[0.06] hover:text-white'
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    <span className="relative z-10">{item.label}</span>
                    {isActive && (
                      <motion.span
                        layoutId="nav-active-pill"
                        className="absolute inset-0 rounded-xl border border-white/15 bg-white/[0.09] shadow-[inset_0_1px_0_rgba(255,255,255,0.12)]"
                        transition={{ type: 'spring', stiffness: 450, damping: 34 }}
                      />
                    )}
                    {isActive && (
                      <motion.span
                        layoutId="nav-active-underline"
                        className="absolute inset-x-4 bottom-0.5 h-[2px] rounded-full bg-gradient-to-r from-[#E5A93C] to-brand-red"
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
              className="glass-btn-secondary inline-flex items-center gap-2 rounded-xl px-3.5 py-2 text-xs font-semibold"
              title="Call Dlight Travel Mates"
            >
              <Phone className="h-3.5 w-3.5 text-[#E5A93C]" />
              <span className="tabular-nums">{COMPANY_INFO.phoneDisplay}</span>
            </a>

            <Link
              to="/booking"
              className="cta-sheen group inline-flex items-center justify-center gap-1.5 rounded-xl bg-gradient-to-r from-rose-600 to-rose-500 px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-rose-950/40"
            >
              <span>Book Now</span>
              <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          </div>

          {/* Mobile Controls */}
          <div className="flex items-center gap-2 lg:hidden">
            <Link
              to="/booking"
              className="cta-sheen inline-flex items-center justify-center rounded-lg bg-gradient-to-r from-rose-600 to-rose-500 px-3.5 py-2 text-xs font-semibold text-white shadow-sm"
            >
              Book Now
            </Link>
            <button
              type="button"
              onClick={toggleMobileMenu}
              className="glass-btn-secondary inline-flex h-10 w-10 items-center justify-center rounded-xl"
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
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
            className={`overflow-hidden border-t border-white/10 bg-[#0B101D]/95 backdrop-blur-2xl lg:hidden ${
              scrolled ? 'mx-auto mt-1.5 max-w-7xl rounded-2xl border shadow-2xl' : ''
            }`}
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
                          ? 'border border-amber-400/25 bg-amber-400/10 font-semibold text-amber-300'
                          : 'text-slate-200 hover:bg-white/[0.06]'
                      }`
                    }
                  >
                    <span>{item.label}</span>
                    <ArrowUpRight className="h-4 w-4 text-slate-400" />
                  </NavLink>
                </motion.div>
              ))}

              <div className="mt-3 grid grid-cols-2 gap-2.5 border-t border-white/10 pt-4">
                <a
                  href={COMPANY_INFO.phoneHref}
                  className="glass-btn-secondary inline-flex items-center justify-center gap-2 rounded-xl px-3 py-3 text-sm font-semibold"
                >
                  <Phone className="h-4 w-4 text-[#E5A93C]" />
                  <span>Call Us</span>
                </a>
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-600 px-3 py-3 text-sm font-semibold text-white shadow-sm"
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
