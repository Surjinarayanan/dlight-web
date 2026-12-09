import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowLeft,
  Briefcase,
  CheckCircle2,
  Expand,
  Fuel,
  Info,
  MessageCircle,
  Settings2,
  ShieldCheck,
  Snowflake,
  Users,
  X,
} from 'lucide-react';
import SEO from '../components/SEO';
import VehicleCard from '../components/VehicleCard';
import { LUXURY_EASE } from '../utils/motion';
import { getVehicleBySlug, VEHICLES } from '../data/vehicles';
import {
  buildWhatsAppUrl,
  formatVehicleWhatsAppMessage,
} from '../utils/whatsapp';

export default function VehicleDetails() {
  const { slug } = useParams();
  const vehicle = getVehicleBySlug(slug);

  const [photoSelection, setPhotoSelection] = useState({ slug, index: 0 });
  const [zoomOpen, setZoomOpen] = useState(false);

  const activePhotoIndex = photoSelection.slug === slug ? photoSelection.index : 0;

  if (!vehicle) {
    return (
      <section className="mx-auto max-w-3xl px-4 py-24 text-center sm:px-6">
        <SEO title="Vehicle Not Found" />
        <div className="glass-card-strong rounded-3xl p-8 sm:p-12">
          <h1 className="font-display text-3xl font-bold text-white">
            Vehicle Not Found
          </h1>
          <p className="mt-3 text-charcoal-300">
            The requested vehicle could not be found in our catalog.
          </p>
          <Link
            to="/vehicles"
            className="mt-6 inline-flex items-center gap-2 rounded-xl bg-brand-red px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-red-950/40"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Back to Our Vehicles</span>
          </Link>
        </div>
      </section>
    );
  }

  const photos =
    vehicle.gallery && vehicle.gallery.length > 0
      ? vehicle.gallery
      : [{ src: vehicle.image, caption: vehicle.name }];
  const activePhoto = photos[activePhotoIndex] || photos[0];

  const relatedVehicles = VEHICLES.filter((v) => v.id !== vehicle.id).slice(0, 3);
  const whatsappHref = buildWhatsAppUrl(formatVehicleWhatsAppMessage(vehicle));

  const specs = [
    { label: 'Vehicle Category', value: vehicle.category, icon: ShieldCheck },
    { label: 'Passenger Capacity', value: vehicle.seats, icon: Users },
    { label: 'Luggage Capacity', value: vehicle.luggage, icon: Briefcase },
    { label: 'Transmission', value: vehicle.transmission, icon: Settings2 },
    { label: 'Climate Control', value: vehicle.ac, icon: Snowflake },
    { label: 'Fuel Class', value: vehicle.fuelType, icon: Fuel },
  ];

  return (
    <>
      <SEO
        title={vehicle.name}
        description={`${vehicle.name} (${vehicle.category}) — ${vehicle.seats}, ${vehicle.luggage}, ${vehicle.ac}. Enquire with Dlight Travel Mates in Kerala.`}
      />

      <div className="py-10 sm:py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Breadcrumb */}
          <div className="mb-6 flex items-center gap-2 text-sm text-charcoal-400">
            <Link
              to="/vehicles"
              className="inline-flex items-center gap-1.5 font-medium text-charcoal-300 hover:text-red-400"
            >
              <ArrowLeft className="h-4 w-4" />
              <span>All Vehicles</span>
            </Link>
            <span>/</span>
            <span className="font-semibold text-white">{vehicle.name}</span>
          </div>

          {/* Main Grid */}
          <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12">
            {/* Gallery Column */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: LUXURY_EASE }}
              className="lg:col-span-7"
            >
              <div className="glass-card overflow-hidden rounded-3xl">
                <div className="group relative aspect-[16/10] bg-charcoal-900/60">
                  <AnimatePresence mode="wait">
                    <motion.img
                      key={activePhoto.src}
                      src={activePhoto.src}
                      alt={activePhoto.caption || vehicle.name}
                      initial={{ opacity: 0, scale: 1.02 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.3, ease: LUXURY_EASE }}
                      className="h-full w-full object-cover"
                    />
                  </AnimatePresence>

                  <span className="absolute left-4 top-4 rounded-full border border-white/15 bg-charcoal-950/80 px-3.5 py-1 text-xs font-semibold text-white backdrop-blur-md">
                    {vehicle.category}
                  </span>

                  <button
                    type="button"
                    onClick={() => setZoomOpen(true)}
                    aria-label="Expand vehicle photograph"
                    className="absolute bottom-4 right-4 inline-flex items-center gap-1.5 rounded-xl border border-white/20 bg-charcoal-950/75 px-3 py-2 text-xs font-semibold text-white backdrop-blur-md transition hover:border-brand-red hover:bg-brand-red"
                  >
                    <Expand className="h-3.5 w-3.5" />
                    <span>Expand View</span>
                  </button>
                </div>

                {activePhoto.caption && (
                  <div className="border-t border-white/10 bg-white/[0.03] px-5 py-3 text-xs font-medium text-charcoal-300">
                    {activePhoto.caption}
                  </div>
                )}
              </div>

              {photos.length > 1 && (
                <div className="mt-4 grid grid-cols-3 gap-3 sm:grid-cols-4">
                  {photos.map((photo, idx) => (
                    <button
                      key={photo.caption + idx}
                      type="button"
                      onClick={() => setPhotoSelection({ slug, index: idx })}
                      className={`overflow-hidden rounded-xl border-2 transition-all duration-200 ${
                        idx === activePhotoIndex
                          ? 'scale-[1.02] border-brand-red shadow-lg shadow-red-950/40'
                          : 'border-white/10 opacity-70 hover:border-white/30 hover:opacity-100'
                      }`}
                    >
                      <img
                        src={photo.src}
                        alt={photo.caption}
                        className="aspect-[16/10] w-full object-cover"
                      />
                    </button>
                  ))}
                </div>
              )}
            </motion.div>

            {/* Sticky Details Column */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.08, ease: LUXURY_EASE }}
              className="lg:sticky lg:top-24 lg:col-span-5"
            >
              <div className="glass-card-strong rounded-3xl p-6 sm:p-8">
                <span className="inline-block rounded-md border border-red-400/25 bg-brand-red/15 px-2.5 py-1 text-xs font-bold uppercase tracking-wider text-red-400">
                  Vehicle Specifications
                </span>
                <h1 className="mt-3 font-display text-2xl font-extrabold text-white sm:text-3xl">
                  {vehicle.name}
                </h1>
                <p className="mt-1 text-sm font-medium text-charcoal-300">
                  {vehicle.sampleModelHint}
                </p>

                <p className="mt-5 text-sm leading-relaxed text-charcoal-200 sm:text-base">
                  {vehicle.fullDescription}
                </p>

                {/* Specs Grid */}
                <dl className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {specs.map((spec) => {
                    const Icon = spec.icon;
                    return (
                      <div
                        key={spec.label}
                        className="rounded-xl border border-white/10 bg-white/[0.05] p-3.5 backdrop-blur-md"
                      >
                        <dt className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-charcoal-400">
                          <Icon className="h-3.5 w-3.5 text-red-400" />
                          <span>{spec.label}</span>
                        </dt>
                        <dd className="mt-1 text-sm font-bold text-white">
                          {spec.value}
                        </dd>
                      </div>
                    );
                  })}
                </dl>

                {/* Passenger Information */}
                <div className="mt-6 rounded-2xl border border-white/10 bg-white/[0.04] p-4 backdrop-blur-md">
                  <h2 className="font-display text-sm font-bold text-white">
                    Passenger &amp; Comfort Guidance
                  </h2>
                  <p className="mt-1.5 text-xs leading-relaxed text-charcoal-300 sm:text-sm">
                    {vehicle.passengerNotes}
                  </p>

                  {vehicle.idealFor && (
                    <div className="mt-3 flex flex-wrap gap-2">
                      {vehicle.idealFor.map((tag) => (
                        <span
                          key={tag}
                          className="inline-flex items-center gap-1 rounded-lg border border-white/10 bg-white/[0.06] px-2.5 py-1 text-xs font-medium text-charcoal-200"
                        >
                          <CheckCircle2 className="h-3 w-3 text-red-400" />
                          <span>{tag}</span>
                        </span>
                      ))}
                    </div>
                  )}
                </div>

                {/* Availability Disclaimer */}
                <div className="mt-5 flex items-start gap-2.5 rounded-xl border border-amber-400/25 bg-amber-500/10 p-3.5 text-xs text-amber-200">
                  <Info className="mt-0.5 h-4 w-4 shrink-0 text-amber-400" />
                  <p>
                    Representative fleet guide only. Please submit an enquiry to confirm specific
                    model availability for your Kerala travel dates.
                  </p>
                </div>

                {/* CTAs */}
                <div className="mt-6 flex flex-col gap-3">
                  <Link
                    to="/booking"
                    state={{
                      prefill: {
                        vehicleCategory: vehicle.filterCategory,
                        preferredVehicle: vehicle.name,
                      },
                    }}
                    className="inline-flex w-full items-center justify-center rounded-xl bg-brand-red px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-red-950/40 transition hover:-translate-y-0.5 hover:bg-brand-red-dark"
                  >
                    Enquire to Book This Vehicle
                  </Link>
                  <a
                    href={whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-emerald-400/30 bg-emerald-600/90 px-6 py-3.5 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:bg-emerald-600"
                  >
                    <MessageCircle className="h-4 w-4" />
                    <span>Quick Enquiry via WhatsApp</span>
                  </a>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Related Vehicles */}
          <div className="mt-16 border-t border-white/10 pt-14">
            <div className="mb-8 flex items-center justify-between">
              <h2 className="font-display text-2xl font-bold text-white">
                Explore Other Fleet Options
              </h2>
              <Link
                to="/vehicles"
                className="text-sm font-semibold text-red-400 hover:underline"
              >
                View All &rarr;
              </Link>
            </div>
            <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
              {relatedVehicles.map((rel, idx) => (
                <VehicleCard key={rel.id} vehicle={rel} index={idx} />
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Expand Photo Modal */}
      <AnimatePresence>
        {zoomOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setZoomOpen(false)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-charcoal-950/92 p-4 backdrop-blur-lg"
            role="dialog"
            aria-modal="true"
            aria-label={activePhoto.caption || vehicle.name}
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="glass-card-strong relative w-full max-w-5xl overflow-hidden rounded-2xl"
            >
              <button
                type="button"
                onClick={() => setZoomOpen(false)}
                aria-label="Close expanded photo"
                className="absolute right-3 top-3 z-10 inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/15 bg-charcoal-950/75 text-white backdrop-blur-md hover:bg-brand-red"
              >
                <X className="h-5 w-5" />
              </button>
              <img
                src={activePhoto.src}
                alt={activePhoto.caption || vehicle.name}
                className="max-h-[82vh] w-full bg-black object-contain"
              />
              {activePhoto.caption && (
                <p className="border-t border-white/10 bg-white/[0.04] px-5 py-3 text-sm text-charcoal-200">
                  {activePhoto.caption}
                </p>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
