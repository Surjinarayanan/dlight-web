import { Link } from 'react-router-dom';
import { Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import BrandLogo from './BrandLogo';
import { SocialIcon } from './SocialIcons';
import { COMPANY_INFO } from '../data/company';
import { SERVICES } from '../data/services';
import { buildWhatsAppUrl, formatGeneralWhatsAppMessage } from '../utils/whatsapp';

const CURRENT_YEAR = new Date().getFullYear();

const QUICK_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'About Us', to: '/about' },
  { label: 'Our Vehicles', to: '/vehicles' },
  { label: 'Gallery', to: '/gallery' },
  { label: 'Booking Enquiry', to: '/booking' },
  { label: 'Contact Us', to: '/contact' },
];

export default function Footer() {
  const whatsappUrl = buildWhatsAppUrl(formatGeneralWhatsAppMessage());

  return (
    <footer className="relative z-10 border-t border-slate-200/90 bg-white/90 text-charcoal-700 backdrop-blur-2xl">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-4">
            <BrandLogo variant="light" />
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-charcoal-600">
              Dlight Travel Mates is a Kerala-based traveller and vehicle rental company committed to
              comfortable road journeys, punctual pickups, and dependable chauffeur-driven rides across
              God&apos;s Own Country.
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              {COMPANY_INFO.socialLinks.map((social) => (
                <a
                  key={social.name}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  title={social.label}
                  className="glass-btn-secondary inline-flex h-10 items-center gap-2 rounded-xl px-3.5 text-xs font-semibold text-charcoal-700 hover:border-brand-red hover:bg-brand-red hover:text-white"
                >
                  <SocialIcon name={social.name} className="h-4 w-4" />
                  <span>{social.name}</span>
                </a>
              ))}
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Message Dlight Travel Mates on WhatsApp"
                className="inline-flex h-10 items-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50/90 px-3.5 text-xs font-semibold text-emerald-700 transition hover:bg-emerald-600 hover:text-white"
              >
                <MessageCircle className="h-4 w-4" />
                <span>WhatsApp</span>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2">
            <h3 className="font-display text-sm font-bold uppercase tracking-wider text-charcoal-900">
              Quick Links
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {QUICK_LINKS.map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="text-charcoal-600 transition hover:text-brand-red"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div className="lg:col-span-3">
            <h3 className="font-display text-sm font-bold uppercase tracking-wider text-charcoal-900">
              Our Services
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {SERVICES.map((service) => (
                <li key={service.id}>
                  <Link
                    to={`/vehicles?category=${encodeURIComponent(service.categoryFilter)}`}
                    className="text-charcoal-600 transition hover:text-brand-red"
                  >
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Information */}
          <div className="lg:col-span-3">
            <h3 className="font-display text-sm font-bold uppercase tracking-wider text-charcoal-900">
              Contact Info
            </h3>
            <ul className="mt-4 space-y-3.5 text-sm text-charcoal-600">
              <li className="flex items-start gap-3">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-brand-red" />
                <div className="space-y-1">
                  {COMPANY_INFO.phones.map((phone) => (
                    <div key={phone.href}>
                      <a
                        href={phone.href}
                        className="font-semibold text-charcoal-900 tabular-nums hover:text-brand-red hover:underline"
                      >
                        {phone.display}
                      </a>
                    </div>
                  ))}
                </div>
              </li>
              <li className="flex items-start gap-3">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-brand-red" />
                <div>
                  <a
                    href={`mailto:${COMPANY_INFO.email}`}
                    className="break-all font-semibold text-charcoal-900 hover:text-brand-red hover:underline"
                  >
                    {COMPANY_INFO.email}
                  </a>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-brand-red" />
                <div>
                  <a
                    href={COMPANY_INFO.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="transition hover:text-brand-red hover:underline"
                  >
                    {COMPANY_INFO.address}
                  </a>
                </div>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-charcoal-200/70 pt-8 text-xs text-charcoal-500 sm:flex-row sm:items-center">
          <p>
            &copy; {CURRENT_YEAR} {COMPANY_INFO.name}. All rights reserved.
          </p>
          <p>Serving Kaduthuruthy, Kottayam, Kochi, Munnar, Wayanad, Alleppey &amp; all of Kerala, India.</p>
        </div>
      </div>
    </footer>
  );
}
