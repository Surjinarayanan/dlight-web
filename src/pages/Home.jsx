import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Armchair,
  ArrowRight,
  ArrowUpRight,
  BadgeIndianRupee,
  Briefcase,
  Clock,
  Headphones,
  MapPin,
  Quote,
  ShieldCheck,
  Snowflake,
  Star,
  UserCheck,
  Users,
} from 'lucide-react';
import SEO from '../components/SEO';
import Hero from '../components/Hero';
import SectionTitle from '../components/SectionTitle';
import ServiceCard from '../components/ServiceCard';
import VehicleCard from '../components/VehicleCard';
import GalleryGrid from '../components/GalleryGrid';
import CallToAction from '../components/CallToAction';
import {
  EditorialReveal,
  ParallaxImage,
} from '../components/MotionPrimitives';
import { LUXURY_EASE } from '../utils/motion';
import { resolveMediaPath } from '../utils/media';
import siteSettings from '../content/site-settings.json';
import {
  COMPANY_INFO,
  SAMPLE_TESTIMONIALS,
  WHY_CHOOSE_ITEMS,
} from '../data/company';
import { SERVICES } from '../data/services';
import { VEHICLES } from '../data/vehicles';
import { GALLERY_ITEMS } from '../data/gallery';

const WHY_ICONS = {
  Armchair,
  UserCheck,
  ShieldCheck,
  BadgeIndianRupee,
  Clock,
  Headphones,
};

const HOME_FLEET_TABS = [
  { id: 'all', label: 'All Vehicles' },
  { id: 'group', label: 'Traveller & Urbania' },
  { id: 'cars', label: 'Innova & Swift' },
  { id: 'bridal', label: 'Bridal Thar Roxx' },
];

const POPULAR_ROUTES = [
  { pickup: 'Kochi (Ernakulam)', destination: 'Munnar', label: 'Kochi ↔ Munnar' },
  { pickup: 'Kochi (Ernakulam)', destination: 'Alleppey (Alappuzha)', label: 'Kochi ↔ Alleppey' },
  { pickup: 'Kozhikode', destination: 'Wayanad', label: 'Kozhikode ↔ Wayanad' },
  { pickup: 'Kochi (Ernakulam)', destination: 'Thekkady', label: 'Kochi ↔ Thekkady' },
  { pickup: 'Thrissur', destination: 'Thrissur Wedding Venue', label: 'Thrissur Bridal Arrivals' },
  { pickup: 'Thiruvananthapuram', destination: 'Kovalam', label: 'Trivandrum ↔ Kovalam' },
  { pickup: 'Kochi (Ernakulam)', destination: 'Kumarakom', label: 'Kochi ↔ Kumarakom' },
];

export default function Home() {
  const [fleetTab, setFleetTab] = useState('all');

  const previewGallery = GALLERY_ITEMS.slice(0, 6);
  const featuredGridVehicles = useMemo(
    () => VEHICLES.filter((v) => v.featured && v.category !== 'Bridal Cars'),
    []
  );
  const featuredBridalVehicle = useMemo(
    () => VEHICLES.find((v) => v.featured && v.category === 'Bridal Cars'),
    []
  );

  const filteredHomeVehicles = useMemo(() => {
    if (fleetTab === 'group') {
      return VEHICLES.filter(
        (v) => v.filterCategory === 'Tempo Traveller' || v.filterCategory === 'Force Urbania'
      );
    }
    if (fleetTab === 'cars') {
      return VEHICLES.filter(
        (v) => v.filterCategory === 'MUV' || v.filterCategory === 'Hatchback'
      );
    }
    if (fleetTab === 'bridal') {
      return VEHICLES.filter((v) => v.filterCategory === 'Bridal Cars');
    }
    return featuredGridVehicles;
  }, [fleetTab, featuredGridVehicles]);

  return (
    <>
      <SEO
        title="Home"
        description="Dlight Travel Mates — Reliable chauffeur-driven car rentals, Innova, Swift, Force Urbania, 17/19/26-seater Force Travellers, and Mahindra Thar Roxx bridal rentals in Kerala."
      />

      {/* A. Hero + Quick Booking Panel */}
      <Hero />

      {/* B. About Introduction */}
      <section className="py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            <EditorialReveal className="lg:col-span-6">
              <div className="glass-card relative overflow-hidden rounded-3xl">
                <ParallaxImage
                  src={resolveMediaPath(siteSettings.homeAboutImage)}
                  alt={siteSettings.homeAboutAlt}
                  className="aspect-[16/10] w-full"
                  range={22}
                />
                <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-charcoal-950/75 to-transparent" />
                <div className="absolute bottom-4 left-4 rounded-xl border border-white/20 bg-charcoal-950/75 px-4 py-2.5 text-xs font-medium text-white backdrop-blur-md">
                  Serving routes across Kerala &middot; Highways, Hills &amp; Backwaters
                </div>
              </div>
            </EditorialReveal>

            <EditorialReveal delay={0.08} className="lg:col-span-6">
              <SectionTitle
                align="left"
                eyebrow="About Dlight Travel Mates"
                title="Travel Beyond Expectations"
                description="Dlight Travel Mates is a dedicated traveller and vehicle rental service based in Kerala, designed for families, corporate visitors, wedding celebrations, and explorers who value comfort and reliability on the road."
              />

              <p className="mt-4 text-sm leading-relaxed text-charcoal-600 sm:text-base">
                Whether you need a nimble Swift for town travel, a comfortable Toyota Innova for
                Munnar and Wayanad ghats, a Force Urbania or 17/19/26-seater Force Traveller for
                group tours, or a Mahindra Thar Roxx for a grand bridal entrance, every ride is
                paired with dependable coordination.
              </p>

              {/* Editable Placeholders for Years of Experience & Customer Satisfaction */}
              <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
                {COMPANY_INFO.metrics.map((metric) => (
                  <div
                    key={metric.id}
                    className="glass-card rounded-2xl p-5"
                  >
                    <p className="font-display text-2xl font-extrabold text-charcoal-900 sm:text-3xl">
                      {metric.value}
                    </p>
                    <p className="mt-1 text-sm font-semibold text-charcoal-800">
                      {metric.label}
                    </p>
                    <p className="mt-0.5 text-[11px] font-medium text-charcoal-500">
                      {metric.note}
                    </p>
                  </div>
                ))}
              </div>

              <div className="mt-8">
                <Link
                  to="/about"
                  className="glass-btn-secondary group inline-flex items-center gap-2 rounded-xl px-6 py-3.5 text-sm font-semibold transition-all duration-200 hover:-translate-y-0.5 hover:border-brand-red hover:bg-brand-red hover:text-white"
                >
                  <span>Know More</span>
                  <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
                </Link>
              </div>
            </EditorialReveal>
          </div>
        </div>
      </section>

      {/* C. Our Services */}
      <section className="border-t border-charcoal-200/50 bg-white/25 py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionTitle
            eyebrow="What We Offer"
            title="Tailored Travel & Vehicle Services"
            description="From individual city pickups to multi-day group tours and signature bridal entrances across Kerala."
          />

          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {SERVICES.map((service, index) => (
              <ServiceCard key={service.id} service={service} index={index} />
            ))}
          </div>
        </div>
      </section>

      {/* D. Featured Vehicles Interactive Showroom */}
      <section className="border-t border-charcoal-200/50 py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <SectionTitle
              align="left"
              eyebrow="Our Fleet Lineup"
              title="Featured Vehicles for Every Route"
              description="Choose from Force Urbania, 17, 19 & 26-seater Force Travellers, Toyota Innova, Maruti Suzuki Swift, and our Bridal Mahindra Thar Roxx. Availability is confirmed upon enquiry."
            />

            <Link
              to="/vehicles"
              className="glass-btn-secondary group inline-flex w-fit shrink-0 items-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold hover:border-brand-red hover:text-brand-red"
            >
              <span>View All Vehicles</span>
              <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
            </Link>
          </div>

          {/* Interactive Showroom Category Pills */}
          <div
            className="glass-panel mt-8 inline-flex flex-wrap gap-1.5 rounded-2xl p-1.5"
            role="tablist"
            aria-label="Preview featured vehicles by type"
          >
            {HOME_FLEET_TABS.map((tab) => {
              const active = fleetTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setFleetTab(tab.id)}
                  className={`relative rounded-xl px-4 py-2 text-sm font-semibold transition-colors ${
                    active ? 'text-white' : 'text-charcoal-700 hover:bg-white/70 hover:text-charcoal-950'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="home-fleet-pill"
                      className="absolute inset-0 rounded-xl bg-charcoal-900 shadow-sm"
                      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                    />
                  )}
                  <span className="relative z-10">{tab.label}</span>
                </button>
              );
            })}
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filteredHomeVehicles.map((vehicle, index) => (
              <VehicleCard key={vehicle.id} vehicle={vehicle} index={index} />
            ))}
          </div>

          {/* Light Glass Spotlight for Bridal Thar Roxx when showing All */}
          {fleetTab === 'all' && featuredBridalVehicle && (
            <motion.article
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.55, ease: LUXURY_EASE }}
              className="glass-card-strong relative mt-10 grid grid-cols-1 overflow-hidden rounded-3xl lg:grid-cols-12"
            >
              <Link
                to={`/vehicles/${featuredBridalVehicle.slug}`}
                className="group relative block aspect-[16/10] overflow-hidden bg-charcoal-100 lg:col-span-6 lg:aspect-auto lg:min-h-[360px]"
              >
                <img
                  src={featuredBridalVehicle.image}
                  alt={`${featuredBridalVehicle.name} — ${featuredBridalVehicle.category}`}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
                <div
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-charcoal-950/35 via-transparent to-transparent"
                  aria-hidden="true"
                />
                <span className="absolute left-4 top-4 rounded-full bg-brand-red px-3.5 py-1 text-xs font-semibold text-white shadow">
                  {featuredBridalVehicle.category}
                </span>
              </Link>

              <div className="relative flex flex-col justify-center p-6 sm:p-8 lg:col-span-6 lg:p-11">
                <span className="inline-flex w-fit items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-brand-red">
                  <span className="h-0.5 w-5 bg-brand-red" />
                  Signature Bridal Edition
                </span>
                <h3 className="mt-3 font-display text-2xl font-extrabold text-charcoal-900 sm:text-3xl">
                  {featuredBridalVehicle.name}
                </h3>
                <p className="mt-1 text-xs font-medium text-charcoal-500">
                  {featuredBridalVehicle.sampleModelHint}
                </p>
                <p className="mt-4 text-sm leading-relaxed text-charcoal-600 sm:text-base">
                  {featuredBridalVehicle.fullDescription}
                </p>

                <dl className="mt-6 grid grid-cols-1 gap-3 rounded-2xl border border-charcoal-200/70 bg-white/60 p-4 text-xs text-charcoal-700 backdrop-blur-md sm:grid-cols-3">
                  <div className="flex items-center gap-2">
                    <Users className="h-4 w-4 shrink-0 text-brand-red" />
                    <dd className="font-semibold text-charcoal-900">{featuredBridalVehicle.seats}</dd>
                  </div>
                  <div className="flex items-center gap-2">
                    <Briefcase className="h-4 w-4 shrink-0 text-brand-red" />
                    <dd className="font-semibold text-charcoal-900">{featuredBridalVehicle.luggage}</dd>
                  </div>
                  <div className="flex items-center gap-2">
                    <Snowflake className="h-4 w-4 shrink-0 text-brand-red" />
                    <dd className="font-semibold text-charcoal-900">{featuredBridalVehicle.ac}</dd>
                  </div>
                </dl>

                <div className="mt-7 flex flex-col gap-3 sm:flex-row">
                  <Link
                    to="/booking"
                    state={{
                      prefill: {
                        vehicleCategory: featuredBridalVehicle.filterCategory,
                        preferredVehicle: featuredBridalVehicle.name,
                      },
                    }}
                    className="inline-flex items-center justify-center rounded-xl bg-brand-red px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-red-600/20 transition hover:bg-brand-red-dark"
                  >
                    Enquire Now
                  </Link>
                  <Link
                    to={`/vehicles/${featuredBridalVehicle.slug}`}
                    className="glass-btn-secondary inline-flex items-center justify-center gap-1.5 rounded-xl px-5 py-3.5 text-sm font-semibold"
                  >
                    <span>View Details</span>
                    <ArrowUpRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            </motion.article>
          )}
        </div>
      </section>

      {/* E. Why Choose Dlight? */}
      <section className="border-t border-charcoal-200/50 bg-white/25 py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionTitle
            eyebrow="Why Choose Dlight"
            title="Built Around Comfort, Punctuality & Trust"
            description="Every detail of our service is designed to make road travel across Kerala relaxed and predictable."
          />

          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {WHY_CHOOSE_ITEMS.map((item, index) => {
              const Icon = WHY_ICONS[item.iconName] || ShieldCheck;
              return (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-40px' }}
                  transition={{ duration: 0.45, delay: index * 0.05, ease: LUXURY_EASE }}
                  className="glass-card group rounded-2xl p-6 hover:-translate-y-1"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-red-200 bg-brand-red-light text-brand-red transition-colors group-hover:bg-brand-red group-hover:text-white">
                    <Icon className="h-6 w-6" />
                  </div>
                  <h3 className="mt-5 font-display text-lg font-bold text-charcoal-900">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-charcoal-600">
                    {item.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Clickable Kerala Popular Routes Marquee Strip */}
        <div className="mt-16 border-y border-charcoal-200/60 bg-white/50 py-5 backdrop-blur-md overflow-hidden">
          <div className="animate-marquee items-center gap-4">
            {[...POPULAR_ROUTES, ...POPULAR_ROUTES].map((route, idx) => (
              <Link
                key={`${route.label}-${idx}`}
                to="/booking"
                state={{
                  prefill: {
                    pickupLocation: route.pickup,
                    destination: route.destination,
                  },
                }}
                className="inline-flex shrink-0 items-center gap-2 rounded-full border border-charcoal-200/80 bg-white/80 px-4 py-2 text-xs font-semibold text-charcoal-800 shadow-sm backdrop-blur-md transition hover:border-brand-red hover:bg-brand-red hover:text-white"
              >
                <MapPin className="h-3.5 w-3.5 text-brand-red" />
                <span>{route.label}</span>
                <ArrowUpRight className="h-3 w-3 opacity-70" />
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* F. Travel Gallery Preview */}
      <section className="border-t border-charcoal-200/50 py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <SectionTitle
              align="left"
              eyebrow="On the Road"
              title="Travel Gallery Preview"
              description="Glimpses of our fleet across misty Kerala tea estates, coastal drives, and wedding arrivals."
            />
            <Link
              to="/gallery"
              className="glass-btn-secondary group inline-flex w-fit shrink-0 items-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold hover:border-brand-red hover:bg-brand-red hover:text-white"
            >
              <span>View All Gallery</span>
              <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
            </Link>
          </div>

          <div className="mt-10">
            <GalleryGrid items={previewGallery} />
          </div>
        </div>
      </section>

      {/* G. Customer Testimonials (Clearly Marked Sample Placeholders) */}
      <section className="border-t border-charcoal-200/50 bg-white/25 py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionTitle
            eyebrow="Sample Testimonials"
            title="Traveller Feedback Preview"
            description="Sample placeholder testimonials shown below until verified customer reviews from Dlight Travel Mates travellers are supplied."
          />

          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
            {SAMPLE_TESTIMONIALS.map((item, index) => (
              <motion.article
                key={item.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.48, delay: index * 0.06, ease: LUXURY_EASE }}
                className="glass-card flex flex-col justify-between rounded-2xl p-6 hover:-translate-y-1"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <div
                      className="flex items-center gap-1 text-amber-500"
                      aria-label={`${item.rating} out of 5 stars`}
                    >
                      {Array.from({ length: item.rating }).map((_, idx) => (
                        <Star key={idx} className="h-4 w-4 fill-current" />
                      ))}
                    </div>
                    <span className="rounded-md border border-charcoal-200/80 bg-white/75 px-2.5 py-0.5 text-[11px] font-semibold text-charcoal-600">
                      Sample Review
                    </span>
                  </div>

                  <Quote className="mt-4 h-6 w-6 text-charcoal-300" />
                  <p className="mt-2 text-sm leading-relaxed text-charcoal-700">
                    &ldquo;{item.review}&rdquo;
                  </p>
                </div>

                <div className="mt-6 border-t border-charcoal-200/60 pt-4">
                  <p className="font-display text-sm font-bold text-charcoal-900">
                    {item.name}
                  </p>
                  <p className="text-xs text-charcoal-500">{item.route}</p>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* H. Call to Action */}
      <CallToAction />
    </>
  );
}
