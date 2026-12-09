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
import aboutKeralaJourney from '../assets/images/about-kerala-journey.webp';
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
      <section className="bg-white py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            <EditorialReveal className="lg:col-span-6">
              <div className="relative overflow-hidden rounded-3xl bg-charcoal-100 shadow-xl ring-1 ring-charcoal-200/80">
                <ParallaxImage
                  src={aboutKeralaJourney}
                  alt="Executive MUV parked overlooking scenic Kerala mountain valleys and coconut palms"
                  className="aspect-[16/10] w-full"
                  range={22}
                />
                <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-charcoal-950/75 to-transparent" />
                <div className="absolute bottom-4 left-4 rounded-xl bg-charcoal-950/85 px-4 py-2.5 text-xs font-medium text-white backdrop-blur-md ring-1 ring-white/15">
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
                    className="group rounded-2xl border border-charcoal-200 bg-charcoal-50/70 p-5 transition-colors hover:border-charcoal-300 hover:bg-white hover:shadow-sm"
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
                  className="group inline-flex items-center gap-2 rounded-xl bg-charcoal-900 px-6 py-3.5 text-sm font-semibold text-white shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-brand-red"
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
      <section className="bg-charcoal-50 py-16 sm:py-24">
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
      <section className="bg-white py-16 sm:py-24">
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
              className="group inline-flex w-fit shrink-0 items-center gap-2 rounded-xl border border-charcoal-200 bg-white px-5 py-3 text-sm font-semibold text-charcoal-900 transition hover:border-brand-red hover:text-brand-red"
            >
              <span>View All Vehicles</span>
              <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
            </Link>
          </div>

          {/* Interactive Showroom Category Pills */}
          <div
            className="mt-8 flex flex-wrap gap-2"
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
                  className={`relative rounded-xl px-4 py-2.5 text-sm font-semibold transition-colors ${
                    active ? 'text-white' : 'bg-charcoal-50 text-charcoal-700 hover:bg-charcoal-100'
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

          {/* Dark Obsidian Editorial Spotlight for Bridal Thar Roxx when showing All */}
          {fleetTab === 'all' && featuredBridalVehicle && (
            <motion.article
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.55, ease: LUXURY_EASE }}
              className="mt-10 grid grid-cols-1 overflow-hidden rounded-3xl bg-charcoal-950 text-white shadow-2xl ring-1 ring-white/10 lg:grid-cols-12"
            >
              <Link
                to={`/vehicles/${featuredBridalVehicle.slug}`}
                className="group relative block aspect-[16/10] overflow-hidden bg-charcoal-900 lg:col-span-6 lg:aspect-auto lg:min-h-[360px]"
              >
                <img
                  src={featuredBridalVehicle.image}
                  alt={`${featuredBridalVehicle.name} — ${featuredBridalVehicle.category}`}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
                <div
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-charcoal-950/60 via-transparent to-transparent lg:bg-gradient-to-r lg:from-transparent lg:to-charcoal-950/35"
                  aria-hidden="true"
                />
                <span className="absolute left-4 top-4 rounded-full bg-brand-red px-3.5 py-1 text-xs font-semibold text-white shadow">
                  {featuredBridalVehicle.category}
                </span>
              </Link>

              <div className="relative flex flex-col justify-center p-6 sm:p-8 lg:col-span-6 lg:p-11">
                <span className="inline-flex w-fit items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-red-400">
                  <span className="h-0.5 w-5 bg-brand-red" />
                  Signature Bridal Edition
                </span>
                <h3 className="mt-3 font-display text-2xl font-extrabold text-white sm:text-3xl">
                  {featuredBridalVehicle.name}
                </h3>
                <p className="mt-1 text-xs font-medium text-charcoal-300">
                  {featuredBridalVehicle.sampleModelHint}
                </p>
                <p className="mt-4 text-sm leading-relaxed text-charcoal-300 sm:text-base">
                  {featuredBridalVehicle.fullDescription}
                </p>

                <dl className="mt-6 grid grid-cols-1 gap-3 rounded-2xl border border-white/10 bg-white/5 p-4 text-xs text-charcoal-200 sm:grid-cols-3">
                  <div className="flex items-center gap-2">
                    <Users className="h-4 w-4 shrink-0 text-red-400" />
                    <dd className="font-semibold text-white">{featuredBridalVehicle.seats}</dd>
                  </div>
                  <div className="flex items-center gap-2">
                    <Briefcase className="h-4 w-4 shrink-0 text-red-400" />
                    <dd className="font-semibold text-white">{featuredBridalVehicle.luggage}</dd>
                  </div>
                  <div className="flex items-center gap-2">
                    <Snowflake className="h-4 w-4 shrink-0 text-red-400" />
                    <dd className="font-semibold text-white">{featuredBridalVehicle.ac}</dd>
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
                    className="inline-flex items-center justify-center rounded-xl bg-brand-red px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-red-950/30 transition hover:bg-brand-red-dark"
                  >
                    Enquire Now
                  </Link>
                  <Link
                    to={`/vehicles/${featuredBridalVehicle.slug}`}
                    className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-white/20 bg-white/10 px-5 py-3.5 text-sm font-semibold text-white transition hover:bg-white hover:text-charcoal-900"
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
      <section className="bg-charcoal-950 py-16 text-white sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionTitle
            theme="dark"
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
                  className="group rounded-2xl border border-white/10 bg-white/[0.04] p-6 transition-all duration-300 hover:-translate-y-1 hover:border-brand-red/60 hover:bg-white/[0.08]"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand-red/15 text-red-400 transition-colors group-hover:bg-brand-red group-hover:text-white">
                    <Icon className="h-6 w-6" />
                  </div>
                  <h3 className="mt-5 font-display text-lg font-bold text-white">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-charcoal-300">
                    {item.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Clickable Kerala Popular Routes Marquee Strip */}
        <div className="mt-16 border-y border-white/10 bg-charcoal-900/60 py-5 overflow-hidden">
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
                className="inline-flex shrink-0 items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-xs font-semibold text-charcoal-100 transition hover:border-brand-red hover:bg-brand-red hover:text-white"
              >
                <MapPin className="h-3.5 w-3.5 text-red-400" />
                <span>{route.label}</span>
                <ArrowUpRight className="h-3 w-3 opacity-70" />
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* F. Travel Gallery Preview */}
      <section className="bg-white py-16 sm:py-24">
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
              className="group inline-flex w-fit shrink-0 items-center gap-2 rounded-xl bg-charcoal-900 px-5 py-3 text-sm font-semibold text-white transition hover:bg-brand-red"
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
      <section className="bg-charcoal-50 py-16 sm:py-24">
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
                className="flex flex-col justify-between rounded-2xl border border-charcoal-200/80 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-md"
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
                    <span className="rounded-md bg-charcoal-100 px-2.5 py-0.5 text-[11px] font-semibold text-charcoal-600">
                      Sample Review
                    </span>
                  </div>

                  <Quote className="mt-4 h-6 w-6 text-charcoal-200" />
                  <p className="mt-2 text-sm leading-relaxed text-charcoal-700">
                    &ldquo;{item.review}&rdquo;
                  </p>
                </div>

                <div className="mt-6 border-t border-charcoal-100 pt-4">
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
