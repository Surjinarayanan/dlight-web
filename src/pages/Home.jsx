import { useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Armchair,
  ArrowRight,
  ArrowUpRight,
  BadgeIndianRupee,
  Briefcase,
  CheckCircle2,
  Clock,
  Headphones,
  Phone,
  ShieldCheck,
  Snowflake,
  UserCheck,
  Users,
} from 'lucide-react';
import SEO from '../components/SEO';
import Hero from '../components/Hero';
import SectionTitle from '../components/SectionTitle';
import Tilt3DCard from '../components/Tilt3DCard';
import ScrollDottedRoute from '../components/ScrollDottedRoute';
import VehicleCard from '../components/VehicleCard';
import GalleryGrid from '../components/GalleryGrid';
import LocationMapSection from '../components/LocationMapSection';
import CallToAction from '../components/CallToAction';
import {
  EditorialReveal,
  ParallaxColumn,
  ParallaxImage,
  ParallaxLayer,
} from '../components/MotionPrimitives';
import { LUXURY_EASE } from '../utils/motion';
import { resolveMediaPath } from '../utils/media';
import siteSettings from '../content/site-settings.json';
import {
  COMPANY_INFO,
  WHY_CHOOSE_ITEMS,
} from '../data/company';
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
  { id: 'cars', label: 'Toyota Innova' },
  { id: 'bridal', label: 'Bridal Thar Roxx' },
];

export default function Home() {
  const [fleetTab, setFleetTab] = useState('all');
  const homeContainerRef = useRef(null);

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
      return VEHICLES.filter((v) => v.filterCategory === 'MUV');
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
        description="Dlight Travel Mates — Reliable chauffeur-driven car rentals, Innova, Force Urbania, 17/19/26-seater Force Travellers, and Mahindra Thar Roxx bridal rentals in Kerala."
      />

      <div ref={homeContainerRef} className="relative overflow-x-clip">
        <ScrollDottedRoute containerRef={homeContainerRef} watchKey={fleetTab} />

        {/* A. Hero + Quick Booking Panel */}
        <Hero />

      {/* B. About Introduction */}
      <section className="surface-band-warm border-t border-white/10 py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div
            data-route-heading="about"
            data-route-clear="about"
            className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12"
          >
            <EditorialReveal className="lg:col-span-6">
              <ParallaxLayer range={16} desktopOnly>
                <Tilt3DCard maxTilt={4} glareOpacity={0.2} className="rounded-3xl">
                  <div
                    data-route-stop="about-left"
                    className="glass-card-strong overflow-hidden rounded-3xl p-4 sm:p-5"
                  >
                    <div className="relative overflow-hidden rounded-2xl">
                      <ParallaxImage
                        src={resolveMediaPath(siteSettings.homeAboutImage)}
                        alt={siteSettings.homeAboutAlt}
                        className="aspect-[16/10] w-full"
                        range={28}
                      />
                      <div className="absolute bottom-3 left-3 rounded-xl border border-white/15 bg-[#07090F]/82 px-3.5 py-2 text-xs font-semibold text-white shadow-lg backdrop-blur-md">
                        Serving routes across Kerala &middot; Highways, Hills &amp; Backwaters
                      </div>
                    </div>

                    {/* Compact Readiness Strip inside Photo Card */}
                    <div className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-3">
                      <div className="flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.04] px-3 py-2.5 text-xs">
                        <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-400" />
                        <span className="font-semibold text-slate-200">All-Kerala Permits</span>
                      </div>
                      <div className="flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.04] px-3 py-2.5 text-xs">
                        <ShieldCheck className="h-4 w-4 shrink-0 text-[#E5A93C]" />
                        <span className="font-semibold text-slate-200">Sanitised AC Cabins</span>
                      </div>
                      <a
                        href={COMPANY_INFO.phoneHref}
                        className="group flex items-center gap-2 rounded-xl border border-rose-500/30 bg-rose-500/12 px-3 py-2.5 text-xs transition hover:bg-rose-600 hover:text-white"
                      >
                        <Phone className="h-3.5 w-3.5 shrink-0 text-rose-400 group-hover:text-white" />
                        <span className="font-bold text-white tabular-nums">
                          {COMPANY_INFO.phoneDisplay}
                        </span>
                      </a>
                    </div>
                  </div>
                </Tilt3DCard>
              </ParallaxLayer>
            </EditorialReveal>

            <EditorialReveal delay={0.08} className="lg:col-span-6">
              <ParallaxLayer range={-14} desktopOnly>
              <SectionTitle
                align="left"
                eyebrow="About Dlight Travel Mates"
                title="Travel Beyond Expectations"
                description="Dlight Travel Mates is a dedicated traveller and vehicle rental service stationed in Kaduthuruthy, Kerala—built for families, NRI visits, corporate groups, wedding parties, and highland explorers."
              />

              <p className="mt-4 text-sm leading-relaxed text-charcoal-600 sm:text-base">
                Whether you need a Toyota Innova for Munnar and Wayanad ghats, a Force Urbania or
                17/19/26-seater Force Traveller for group tours, or a Mahindra Thar Roxx for a grand
                bridal entrance, every ride is paired with seasoned local coordination.
              </p>

              {/* Dispatch Hub, Fleet & Coverage Highlights */}
              <div
                data-route-stop="about-right"
                className="mt-7 grid grid-cols-1 gap-3.5 sm:grid-cols-2"
              >
                {COMPANY_INFO.metrics.map((metric) => (
                  <div
                    key={metric.id}
                    className="glass-card rounded-2xl p-4 sm:p-5"
                  >
                    <p className="font-display text-xl font-extrabold text-charcoal-900 sm:text-2xl">
                      {metric.value}
                    </p>
                    <p className="mt-1 text-xs font-bold text-charcoal-800 sm:text-sm">
                      {metric.label}
                    </p>
                    <p className="mt-0.5 text-[11px] font-medium text-charcoal-500">
                      {metric.note}
                    </p>
                  </div>
                ))}

                <div className="glass-card rounded-2xl p-4 sm:p-5">
                  <p className="font-display text-xl font-extrabold text-charcoal-900 sm:text-2xl">
                    24/7 Airport
                  </p>
                  <p className="mt-1 text-xs font-bold text-charcoal-800 sm:text-sm">
                    COK, Kottayam &amp; Ernakulam Pickups
                  </p>
                  <p className="mt-0.5 text-[11px] font-medium text-charcoal-500">
                    Punctual flight &amp; train meetups
                  </p>
                </div>

                <div className="glass-card rounded-2xl p-4 sm:p-5">
                  <p className="font-display text-xl font-extrabold text-charcoal-900 sm:text-2xl">
                    Clear Quotes
                  </p>
                  <p className="mt-1 text-xs font-bold text-charcoal-800 sm:text-sm">
                    Email &amp; WhatsApp Coordination
                  </p>
                  <p className="mt-0.5 text-[11px] font-medium text-charcoal-500">
                    Zero advance payment on enquiry
                  </p>
                </div>
              </div>

              <div className="mt-7 flex flex-wrap items-center gap-3">
                <Link
                  to="/about"
                  className="cta-sheen inline-flex items-center gap-2 rounded-xl bg-brand-red px-6 py-3.5 text-sm font-semibold text-white shadow-sm shadow-red-600/20 hover:bg-brand-red-dark"
                >
                  <span>Know More About Us</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  to="/vehicles"
                  className="glass-btn-secondary inline-flex items-center gap-2 rounded-xl px-5 py-3.5 text-sm font-semibold"
                >
                  <span>Browse Full Fleet</span>
                </Link>
              </div>
              </ParallaxLayer>
            </EditorialReveal>
          </div>
        </div>
      </section>

      {/* C. Featured Vehicles Interactive Showroom */}
      <section className="border-t border-white/10 py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div
            data-route-heading="vehicles"
            className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end"
          >
            <ParallaxLayer range={10}>
              <SectionTitle
                align="left"
                eyebrow="Our Fleet Lineup"
                title="Featured Vehicles for Every Route"
                description="Choose from Force Urbania, 17, 19 & 26-seater Force Travellers, Toyota Innova, and our Bridal Mahindra Thar Roxx. Availability is confirmed upon enquiry."
              />
            </ParallaxLayer>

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
                    active ? 'text-white' : 'text-slate-300 hover:bg-white/[0.06] hover:text-white'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="home-fleet-pill"
                      className="absolute inset-0 rounded-xl bg-brand-red shadow-sm shadow-red-600/20"
                      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                    />
                  )}
                  <span className="relative z-10">{tab.label}</span>
                </button>
              );
            })}
          </div>

          <div
            data-route-stop="vehicles"
            className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3"
          >
            {filteredHomeVehicles.map((vehicle, index) => (
              <ParallaxColumn key={vehicle.id} index={index} speed={14}>
                <VehicleCard vehicle={vehicle} index={index} />
              </ParallaxColumn>
            ))}
          </div>

          {/* Light Glass Spotlight for Bridal Thar Roxx when showing All */}
          {fleetTab === 'all' && featuredBridalVehicle && (
            <Tilt3DCard maxTilt={3.5} glareOpacity={0.18} className="mt-10 rounded-3xl">
              <motion.article
                data-route-stop="bridal"
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 'some' }}
                transition={{ duration: 0.55, ease: LUXURY_EASE }}
                className="glass-card-strong relative grid grid-cols-1 overflow-hidden rounded-3xl lg:grid-cols-12"
              >
                <Link
                  to={`/vehicles/${featuredBridalVehicle.slug}`}
                  className="group relative block aspect-[16/10] overflow-hidden bg-[#07090F] lg:col-span-6 lg:aspect-auto lg:min-h-[360px]"
                >
                  <ParallaxImage
                    src={featuredBridalVehicle.image}
                    alt={`${featuredBridalVehicle.name} — ${featuredBridalVehicle.category}`}
                    className="h-full w-full"
                    imgClassName="transition-transform duration-700 ease-out group-hover:scale-105"
                    range={18}
                  />
                  <div
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#07090F]/80 via-transparent to-transparent"
                    aria-hidden="true"
                  />
                  <span
                    style={{ transform: 'translateZ(28px)' }}
                    className="absolute left-4 top-4 rounded-full border border-white/15 bg-[#07090F]/80 px-3.5 py-1 text-xs font-semibold text-[#E5A93C] shadow backdrop-blur-md"
                  >
                    {featuredBridalVehicle.category}
                  </span>
                </Link>

                <div className="relative flex flex-col justify-center p-6 sm:p-8 lg:col-span-6 lg:p-11">
                  <ParallaxLayer range={-10} desktopOnly>
                  <span className="inline-flex w-fit items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-[#E5A93C]">
                    <span className="h-0.5 w-5 bg-[#E5A93C]" />
                    Signature Bridal Edition
                  </span>
                  <h3
                    style={{ transform: 'translateZ(20px)' }}
                    className="mt-3 font-display text-2xl font-extrabold text-white sm:text-3xl"
                  >
                    {featuredBridalVehicle.name}
                  </h3>
                  <p className="mt-1 text-xs font-medium text-slate-400">
                    {featuredBridalVehicle.sampleModelHint}
                  </p>
                  <p className="mt-4 text-sm leading-relaxed text-slate-300 sm:text-base">
                    {featuredBridalVehicle.fullDescription}
                  </p>

                  <dl
                    style={{ transform: 'translateZ(14px)' }}
                    className="mt-6 grid grid-cols-1 gap-3 rounded-2xl border border-white/10 bg-white/[0.04] p-4 text-xs text-slate-300 sm:grid-cols-3"
                  >
                    <div className="flex items-center gap-2">
                      <Users className="h-4 w-4 shrink-0 text-[#E5A93C]" />
                      <dd className="font-semibold text-white">{featuredBridalVehicle.seats}</dd>
                    </div>
                    <div className="flex items-center gap-2">
                      <Briefcase className="h-4 w-4 shrink-0 text-[#E5A93C]" />
                      <dd className="font-semibold text-white">{featuredBridalVehicle.luggage}</dd>
                    </div>
                    <div className="flex items-center gap-2">
                      <Snowflake className="h-4 w-4 shrink-0 text-[#E5A93C]" />
                      <dd className="font-semibold text-white">{featuredBridalVehicle.ac}</dd>
                    </div>
                  </dl>

                  <div
                    style={{ transform: 'translateZ(26px)' }}
                    className="mt-7 flex flex-col gap-3 sm:flex-row"
                  >
                    <Link
                      to="/booking"
                      state={{
                        prefill: {
                          vehicleCategory: featuredBridalVehicle.filterCategory,
                          preferredVehicle: featuredBridalVehicle.name,
                        },
                      }}
                      className="cta-sheen inline-flex items-center justify-center rounded-xl bg-brand-red px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-red-600/20 hover:bg-brand-red-dark"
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
                  </ParallaxLayer>
                </div>
              </motion.article>
            </Tilt3DCard>
          )}
        </div>
      </section>

      {/* D. Why Choose Dlight? */}
      <section className="surface-band-sky border-t border-white/10 py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div data-route-heading="why">
            <ParallaxLayer range={12}>
              <SectionTitle
                eyebrow="Why Choose Dlight"
                title="Built Around Comfort, Punctuality & Trust"
                description="Every detail of our service is designed to make road travel across Kerala relaxed and predictable."
              />
            </ParallaxLayer>
          </div>

          <div
            data-route-stop="why"
            className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3"
          >
            {WHY_CHOOSE_ITEMS.map((item, index) => {
              const Icon = WHY_ICONS[item.iconName] || ShieldCheck;
              return (
                <ParallaxColumn key={item.id} index={index} speed={14}>
                  <Tilt3DCard maxTilt={5} glareOpacity={0.22} className="h-full rounded-2xl">
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, amount: 'some' }}
                      transition={{ duration: 0.45, delay: index * 0.05, ease: LUXURY_EASE }}
                      className="glass-card group h-full rounded-2xl p-6"
                    >
                      <div
                        style={{ transform: 'translateZ(22px)' }}
                        className="flex h-12 w-12 items-center justify-center rounded-xl border border-amber-400/25 bg-amber-400/10 text-[#E5A93C] transition-colors group-hover:bg-brand-red group-hover:border-brand-red group-hover:text-white"
                      >
                        <Icon className="h-6 w-6" />
                      </div>
                      <h3
                        style={{ transform: 'translateZ(18px)' }}
                        className="mt-5 font-display text-lg font-bold text-charcoal-900"
                      >
                        {item.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-charcoal-600">
                        {item.description}
                      </p>
                    </motion.div>
                  </Tilt3DCard>
                </ParallaxColumn>
              );
            })}
          </div>
        </div>
      </section>

      {/* E. Travel Gallery Preview */}
      <section className="border-t border-white/10 py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div
            data-route-heading="gallery"
            className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end"
          >
            <ParallaxLayer range={12}>
              <SectionTitle
                align="left"
                eyebrow="On the Road"
                title="Travel Gallery Preview"
                description="Glimpses of our fleet across misty Kerala tea estates, coastal drives, and wedding arrivals."
              />
            </ParallaxLayer>
            <Link
              to="/gallery"
              className="glass-btn-secondary group inline-flex w-fit shrink-0 items-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold hover:border-brand-red hover:bg-brand-red hover:text-white"
            >
              <span>View All Gallery</span>
              <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
            </Link>
          </div>

          <div data-route-stop="gallery" className="mt-10">
            <GalleryGrid items={previewGallery} />
          </div>
        </div>
      </section>

      {/* Map Location View */}
      <LocationMapSection />

        {/* Call to Action */}
        <CallToAction />
      </div>
    </>
  );
}
