import { motion } from 'framer-motion';
import {
  Clock,
  ExternalLink,
  Mail,
  MapPin,
  MessageCircle,
  Navigation,
  Phone,
} from 'lucide-react';
import SectionTitle from './SectionTitle';
import { COMPANY_INFO } from '../data/company';
import { LUXURY_EASE } from '../utils/motion';
import { buildWhatsAppUrl, formatGeneralWhatsAppMessage } from '../utils/whatsapp';

/**
 * Reusable interactive Google Maps card anchored to Dlight Travel Mates'
 * Mangattunirapu, Kaduthuruthy coordinates.
 */
export function GoogleMapCard({ heightClass = 'h-[340px] sm:h-[400px]' }) {
  return (
    <div className="glass-card-strong flex h-full flex-col overflow-hidden rounded-3xl">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-charcoal-200/70 bg-white/75 px-4 py-3 text-xs backdrop-blur-md">
        <div className="flex items-center gap-2 font-semibold text-charcoal-900">
          <span className="inline-flex h-2.5 w-2.5 rounded-full bg-brand-red" aria-hidden="true" />
          <span>{COMPANY_INFO.address}</span>
        </div>
        <a
          href={COMPANY_INFO.mapsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 font-semibold text-brand-red transition hover:underline"
        >
          <span>Open in Maps</span>
          <ExternalLink className="h-3.5 w-3.5" />
        </a>
      </div>

      <div className={`relative w-full flex-1 bg-charcoal-100 ${heightClass}`}>
        <iframe
          src={COMPANY_INFO.mapsEmbedUrl}
          title={`${COMPANY_INFO.name} — ${COMPANY_INFO.address}`}
          className="h-full w-full border-0"
          loading="lazy"
          allowFullScreen
          referrerPolicy="no-referrer-when-downgrade"
        />
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-charcoal-200/70 bg-white/75 px-4 py-3 text-xs backdrop-blur-md">
        <span className="font-medium text-charcoal-600 tabular-nums">
          GPS: {COMPANY_INFO.mapsCoords.label}
        </span>
        <div className="flex items-center gap-2">
          <a
            href={COMPANY_INFO.mapsDirectionsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="glass-btn-secondary inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 font-semibold"
          >
            <Navigation className="h-3.5 w-3.5 text-brand-red" />
            <span>Directions</span>
          </a>
          <a
            href={COMPANY_INFO.mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-lg bg-brand-red px-3 py-1.5 font-semibold text-white transition hover:bg-brand-red-dark"
          >
            <MapPin className="h-3.5 w-3.5" />
            <span>Google Maps Pin</span>
          </a>
        </div>
      </div>
    </div>
  );
}

/**
 * Full Homepage Map Location View section showing office address, phone lines,
 * email, Google Maps embed, and quick direction/WhatsApp actions.
 */
export default function LocationMapSection() {
  const whatsappUrl = buildWhatsAppUrl(
    formatGeneralWhatsAppMessage('Hello Dlight Travel Mates, I would like to connect regarding a trip enquiry.')
  );

  return (
    <section
      id="location-map"
      className="surface-band-mint border-t border-slate-200/80 py-14 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div data-route-heading="map">
          <SectionTitle
            align="left"
            eyebrow="Location & Dispatch Hub"
            title="Visit or Reach Our Kaduthuruthy Office"
            description="Stationed at Mangattunirapu, Kaduthuruthy (PIN 686604) in Kottayam district for prompt pickups across central Kerala, Kochi Airport, Munnar, Alleppey, and statewide routes."
          />
        </div>

        <div data-route-stop="map" className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Contact & Hub Card */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.45, ease: LUXURY_EASE }}
            className="glass-card-strong flex flex-col justify-between rounded-3xl p-6 sm:p-8 lg:col-span-5"
          >
            <div>
              <div className="inline-flex items-center gap-2 rounded-full border border-red-200 bg-brand-red-light px-3 py-1 text-xs font-bold uppercase tracking-wider text-brand-red">
                <MapPin className="h-3.5 w-3.5" />
                <span>Kaduthuruthy Base · 686604</span>
              </div>

              <h3 className="mt-4 font-display text-2xl font-extrabold text-charcoal-900">
                {COMPANY_INFO.name}
              </h3>

              <dl className="mt-6 space-y-5 text-sm">
                <div className="flex items-start gap-3.5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-red-light text-brand-red">
                    <MapPin className="h-5 w-5" />
                  </div>
                  <div>
                    <dt className="text-xs font-bold uppercase tracking-wider text-charcoal-500">
                      Address
                    </dt>
                    <dd className="mt-0.5 font-medium leading-relaxed text-charcoal-800">
                      {COMPANY_INFO.address}
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-red-light text-brand-red">
                    <Phone className="h-5 w-5" />
                  </div>
                  <div>
                    <dt className="text-xs font-bold uppercase tracking-wider text-charcoal-500">
                      Contact Numbers
                    </dt>
                    <dd className="mt-1 space-y-1">
                      {COMPANY_INFO.phones.map((phone) => (
                        <div key={phone.href} className="flex flex-wrap items-center gap-2">
                          <a
                            href={phone.href}
                            className="font-semibold text-charcoal-900 tabular-nums hover:text-brand-red hover:underline"
                          >
                            {phone.display}
                          </a>
                          <span className="text-xs text-charcoal-500">&middot; {phone.label}</span>
                        </div>
                      ))}
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-red-light text-brand-red">
                    <Mail className="h-5 w-5" />
                  </div>
                  <div>
                    <dt className="text-xs font-bold uppercase tracking-wider text-charcoal-500">
                      Email
                    </dt>
                    <dd className="mt-0.5 break-all font-semibold text-charcoal-900">
                      <a
                        href={`mailto:${COMPANY_INFO.email}`}
                        className="hover:text-brand-red hover:underline"
                      >
                        {COMPANY_INFO.email}
                      </a>
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-red-light text-brand-red">
                    <Clock className="h-5 w-5" />
                  </div>
                  <div>
                    <dt className="text-xs font-bold uppercase tracking-wider text-charcoal-500">
                      Hours
                    </dt>
                    <dd className="mt-0.5 text-charcoal-700">{COMPANY_INFO.businessHours}</dd>
                  </div>
                </div>
              </dl>
            </div>

            <div className="mt-7 grid grid-cols-1 gap-2.5 border-t border-charcoal-200/70 pt-6 sm:grid-cols-2">
              <a
                href={COMPANY_INFO.mapsDirectionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-brand-red px-4 py-3 text-xs font-semibold text-white shadow-sm shadow-red-600/20 transition hover:bg-brand-red-dark"
              >
                <Navigation className="h-4 w-4" />
                <span>Get Directions</span>
              </a>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-600 px-4 py-3 text-xs font-semibold text-white shadow-sm transition hover:bg-emerald-700"
              >
                <MessageCircle className="h-4 w-4" />
                <span>WhatsApp Desk</span>
              </a>
            </div>
          </motion.div>

          {/* Interactive Google Maps Embed */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.45, delay: 0.08, ease: LUXURY_EASE }}
            className="lg:col-span-7"
          >
            <GoogleMapCard heightClass="h-[340px] sm:h-[420px] lg:h-[440px]" />
          </motion.div>
        </div>
      </div>
    </section>
  );
}

