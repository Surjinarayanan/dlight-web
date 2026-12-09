import { useMemo } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Info, MessageCircle } from 'lucide-react';
import SEO from '../components/SEO';
import VehicleCard from '../components/VehicleCard';
import { LUXURY_EASE } from '../utils/motion';
import { VEHICLE_FILTER_TABS, VEHICLES } from '../data/vehicles';
import { buildWhatsAppUrl, formatGeneralWhatsAppMessage } from '../utils/whatsapp';

export default function Vehicles() {
  const [searchParams, setSearchParams] = useSearchParams();
  const activeCategory = searchParams.get('category') || 'All Vehicles';

  const filteredVehicles = useMemo(() => {
    if (activeCategory === 'All Vehicles') return VEHICLES;
    const normalized = activeCategory.toLowerCase();
    return VEHICLES.filter(
      (vehicle) =>
        vehicle.filterCategory.toLowerCase() === normalized ||
        vehicle.category.toLowerCase() === normalized ||
        (vehicle.matchCategories &&
          vehicle.matchCategories.some((cat) => cat.toLowerCase() === normalized))
    );
  }, [activeCategory]);

  const handleSelectCategory = (category) => {
    if (category === 'All Vehicles') {
      setSearchParams({});
    } else {
      setSearchParams({ category });
    }
  };

  const whatsappHref = buildWhatsAppUrl(
    formatGeneralWhatsAppMessage(
      'Hello Dlight Travel Mates, I would like to enquire about vehicle availability from your fleet.'
    )
  );

  return (
    <>
      <SEO
        title="Our Vehicles"
        description="Explore Dlight Travel Mates fleet — Force Traveller 17, 19, and 26-seaters, Force Urbania, Toyota Innova, Maruti Suzuki Swift, and Mahindra Thar Roxx bridal rentals in Kerala."
      />

      {/* Page Header */}
      <section className="border-b border-white/10 bg-white/[0.02] py-14 text-white backdrop-blur-md sm:py-18">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: LUXURY_EASE }}
          >
            <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-red-400">
              <span className="h-0.5 w-6 bg-brand-red" />
              Fleet Showcase
            </span>
            <h1 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-white sm:text-5xl">
              Our Vehicles
            </h1>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-charcoal-300 sm:text-base">
              From agile Swift &amp; Innova rentals to Force Urbania, 17/19/26-seater Force
              Travellers, and our signature Mahindra Thar Roxx bridal edition.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Disclaimer Banner */}
          <div className="glass-panel mb-8 flex items-start gap-3 rounded-2xl p-4 text-xs text-charcoal-200 sm:items-center sm:text-sm">
            <Info className="mt-0.5 h-5 w-5 shrink-0 text-red-400 sm:mt-0" />
            <p>
              <strong className="text-white">Enquiry-Based Fleet Guide:</strong> Photos shown are representative views.
              Exact vehicle availability for your requested Kerala travel dates is confirmed upon
              enquiry.
            </p>
          </div>

          {/* Animated Category Filter Bar */}
          <div
            className="glass-panel mb-10 inline-flex flex-wrap items-center gap-1.5 rounded-2xl p-1.5"
            role="tablist"
            aria-label="Filter vehicles by category"
          >
            {VEHICLE_FILTER_TABS.map((tab) => {
              const isSelected = activeCategory.toLowerCase() === tab.key.toLowerCase();
              return (
                <button
                  key={tab.key}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => handleSelectCategory(tab.key)}
                  className={`relative rounded-xl px-4 py-2 text-sm font-semibold transition-colors ${
                    isSelected
                      ? 'text-white'
                      : 'text-charcoal-300 hover:bg-white/[0.06] hover:text-white'
                  }`}
                >
                  {isSelected && (
                    <motion.span
                      layoutId="vehicles-filter-pill"
                      className="absolute inset-0 rounded-xl bg-brand-red shadow-lg shadow-red-950/35"
                      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                    />
                  )}
                  <span className="relative z-10">{tab.label}</span>
                </button>
              );
            })}
          </div>

          {/* Vehicle Grid */}
          {filteredVehicles.length > 0 ? (
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
              {filteredVehicles.map((vehicle, index) => (
                <VehicleCard
                  key={vehicle.id}
                  vehicle={vehicle}
                  index={index}
                  showTransmission
                />
              ))}
            </div>
          ) : (
            <div className="glass-card rounded-2xl p-12 text-center">
              <p className="font-display text-lg font-bold text-white">
                No vehicles match this filter right now.
              </p>
              <button
                type="button"
                onClick={() => handleSelectCategory('All Vehicles')}
                className="mt-4 rounded-xl bg-brand-red px-5 py-2.5 text-sm font-semibold text-white"
              >
                Show All Vehicles
              </button>
            </div>
          )}

          {/* Custom Requirement Strip */}
          <div className="glass-card-strong mt-14 flex flex-col items-start justify-between gap-6 rounded-2xl p-6 sm:flex-row sm:items-center sm:p-8">
            <div>
              <h2 className="font-display text-xl font-bold text-white sm:text-2xl">
                Need Multiple Vehicles or a Specific Model?
              </h2>
              <p className="mt-1.5 text-sm text-charcoal-300">
                Planning a wedding convoy, corporate delegation, or larger group trip? Send us your
                custom itinerary for tailored fleet options.
              </p>
            </div>
            <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
              <Link
                to="/booking"
                className="inline-flex items-center justify-center rounded-xl bg-brand-red px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-red-950/35 transition hover:bg-brand-red-dark"
              >
                Booking Enquiry
              </Link>
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-emerald-400/30 bg-emerald-600/90 px-5 py-3 text-sm font-semibold text-white backdrop-blur-md transition hover:bg-emerald-600"
              >
                <MessageCircle className="h-4 w-4" />
                <span>Ask on WhatsApp</span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
