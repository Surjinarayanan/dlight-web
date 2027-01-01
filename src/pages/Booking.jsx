import { useLocation, useSearchParams } from 'react-router-dom';
import {
  CheckCircle2,
  Clock,
  Info,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  ShieldCheck,
} from 'lucide-react';
import SEO from '../components/SEO';
import BookingForm from '../components/BookingForm';
import { ParallaxLayer } from '../components/MotionPrimitives';
import { COMPANY_INFO } from '../data/company';
import { buildWhatsAppUrl, formatGeneralWhatsAppMessage } from '../utils/whatsapp';

export default function Booking() {
  const location = useLocation();
  const [searchParams] = useSearchParams();

  const prefill = location.state?.prefill || {
    vehicleCategory: searchParams.get('category') || undefined,
    preferredVehicle: searchParams.get('vehicle') || undefined,
  };

  const whatsappUrl = buildWhatsAppUrl(
    formatGeneralWhatsAppMessage(
      'Hello Dlight Travel Mates, I would like to request availability and a travel quotation.'
    )
  );

  return (
    <>
      <SEO
        title="Booking Enquiry"
        description="Submit a vehicle rental booking enquiry to Dlight Travel Mates for Kerala road trips, Tempo Travellers, SUVs, sedans, luxury cars, and bridal vehicles."
      />

      {/* Page Header */}
      <section className="surface-band-sky border-b border-white/10 py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <ParallaxLayer range={-12}>
            <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-brand-red">
              <span className="h-0.5 w-6 bg-brand-red" />
              Trip Enquiry
            </span>
            <h1 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-charcoal-950 sm:text-5xl">
              Request Your Vehicle Enquiry
            </h1>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-charcoal-600 sm:text-base">
              Share your itinerary, travel dates, and preferred vehicle category. Our coordinator will
              verify availability and get back to you promptly.
            </p>
          </ParallaxLayer>
        </div>
      </section>

      <section className="py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            {/* Main Form */}
            <div className="lg:col-span-8">
              <BookingForm prefill={prefill} />
            </div>

            {/* Sidebar Guidance */}
            <aside className="lg:col-span-4">
              <ParallaxLayer range={16} desktopOnly>
                <div className="space-y-6">
              {/* Process Steps */}
              <div className="glass-card rounded-2xl p-6">
                <h2 className="font-display text-lg font-bold text-charcoal-900">
                  How Booking Enquiries Work
                </h2>
                <ol className="mt-5 space-y-4 text-sm">
                  <li className="flex items-start gap-3">
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-brand-red text-xs font-bold text-white">
                      1
                    </span>
                    <div>
                      <p className="font-semibold text-charcoal-900">Submit Your Itinerary</p>
                      <p className="mt-0.5 text-xs text-charcoal-600">
                        Enter pickup, destination, travel dates, passenger count, and vehicle choice.
                      </p>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-white/15 bg-white/10 text-xs font-bold text-white">
                      2
                    </span>
                    <div>
                      <p className="font-semibold text-charcoal-900">
                        Availability &amp; Tariff Check
                      </p>
                      <p className="mt-0.5 text-xs text-charcoal-600">
                        Our team checks actual vehicle availability for your dates and shares a
                        clear quotation.
                      </p>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-white/15 bg-white/10 text-xs font-bold text-white">
                      3
                    </span>
                    <div>
                      <p className="font-semibold text-charcoal-900">Confirm &amp; Travel</p>
                      <p className="mt-0.5 text-xs text-charcoal-600">
                        Once you approve the quote directly with our desk, your driver and vehicle
                        are assigned.
                      </p>
                    </div>
                  </li>
                </ol>
              </div>

              {/* Direct WhatsApp Card */}
              <div className="glass-card-strong rounded-2xl border-emerald-200/70 p-6">
                <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-emerald-700">
                  <MessageCircle className="h-4 w-4" />
                  Fastest Response
                </span>
                <h3 className="mt-2 font-display text-xl font-bold text-charcoal-900">
                  Prefer WhatsApp Enquiry?
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-charcoal-600 sm:text-sm">
                  Message our coordination desk directly on WhatsApp (
                  <span className="font-semibold tabular-nums text-charcoal-800">
                    {COMPANY_INFO.whatsappDisplay}
                  </span>
                  ) for quick quotations or urgent pickup questions.
                </p>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-600 px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-emerald-700"
                >
                  <MessageCircle className="h-4 w-4" />
                  <span>Chat on WhatsApp</span>
                </a>
              </div>

              {/* Contact Info & Disclaimer */}
              <div className="glass-card rounded-2xl p-6">
                <h3 className="font-display text-base font-bold text-charcoal-900">
                  Booking Desk Contact
                </h3>
                <div className="mt-4 space-y-3 text-sm text-charcoal-700">
                  <div className="flex items-start gap-2.5">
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
                  </div>
                  <div className="flex items-start gap-2.5">
                    <Mail className="mt-0.5 h-4 w-4 shrink-0 text-brand-red" />
                    <a
                      href={`mailto:${COMPANY_INFO.email}`}
                      className="break-all text-xs font-semibold text-charcoal-900 hover:text-brand-red hover:underline"
                    >
                      {COMPANY_INFO.email}
                    </a>
                  </div>
                  <div className="flex items-start gap-2.5">
                    <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-brand-red" />
                    <a
                      href={COMPANY_INFO.mapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs leading-relaxed text-charcoal-600 hover:text-brand-red hover:underline"
                    >
                      {COMPANY_INFO.address}
                    </a>
                  </div>
                  <div className="flex items-start gap-2.5">
                    <Clock className="mt-0.5 h-4 w-4 shrink-0 text-brand-red" />
                    <p className="text-xs leading-relaxed text-charcoal-600">
                      {COMPANY_INFO.businessHours}
                    </p>
                  </div>
                </div>

                <div className="mt-5 flex items-start gap-2.5 rounded-xl border border-white/10 bg-white/[0.04] p-3.5 text-xs text-slate-300">
                  <Info className="mt-0.5 h-4 w-4 shrink-0 text-charcoal-500" />
                  <p>
                    No online payment is collected on this form. Enquiries are reviewed manually to
                    confirm accurate availability.
                  </p>
                </div>

                <div className="mt-3 flex items-center gap-2 text-xs font-medium text-charcoal-600">
                  <ShieldCheck className="h-4 w-4 text-emerald-600" />
                  <span>Clean vehicles &middot; Experienced Kerala drivers</span>
                </div>
                <div className="mt-1.5 flex items-center gap-2 text-xs font-medium text-charcoal-600">
                  <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                  <span>All-Kerala pickup &amp; drop coverage</span>
                </div>
              </div>
                </div>
              </ParallaxLayer>
            </aside>
          </div>
        </div>
      </section>
    </>
  );
}

