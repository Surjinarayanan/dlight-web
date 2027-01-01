import { motion } from 'framer-motion';
import {
  Armchair,
  BadgeIndianRupee,
  Clock,
  Compass,
  Eye,
  HeartHandshake,
  Headphones,
  ShieldCheck,
  Target,
  UserCheck,
} from 'lucide-react';
import SEO from '../components/SEO';
import SectionTitle from '../components/SectionTitle';
import Tilt3DCard from '../components/Tilt3DCard';
import CallToAction from '../components/CallToAction';
import {
  EditorialReveal,
  ParallaxColumn,
  ParallaxImage,
  ParallaxLayer,
} from '../components/MotionPrimitives';
import { resolveMediaPath } from '../utils/media';
import siteSettings from '../content/site-settings.json';
import { COMPANY_INFO, WHY_CHOOSE_ITEMS } from '../data/company';

const VALUES = [
  {
    title: 'Safety First',
    description:
      'Regularly inspected vehicles and measured, attentive driving across busy city corridors and winding mountain passes.',
    icon: ShieldCheck,
  },
  {
    title: 'Hospitality & Respect',
    description:
      'Warm Kerala hospitality from the first WhatsApp enquiry until your final drop-off.',
    icon: HeartHandshake,
  },
  {
    title: 'Clear Communication',
    description:
      'Straightforward trip quotes, punctual arrival updates, and zero last-minute surprises.',
    icon: Compass,
  },
];

const WHY_ICONS = {
  Armchair,
  UserCheck,
  ShieldCheck,
  BadgeIndianRupee,
  Clock,
  Headphones,
};

export default function About() {
  return (
    <>
      <SEO
        title="About Us"
        description="Learn about Dlight Travel Mates — our story, mission, vision, values, and dedication to reliable vehicle rentals across Kerala."
      />

      {/* Hero Banner */}
      <section className="relative overflow-hidden py-20 sm:py-28">
        <ParallaxImage
          src={resolveMediaPath(siteSettings.aboutBannerImage)}
          alt={siteSettings.aboutBannerAlt}
          loading="eager"
          className="pointer-events-none absolute inset-0 h-full w-full opacity-25"
          range={26}
        />
        <div
          className="absolute inset-0 bg-gradient-to-t from-[#07090F] via-[#07090F]/80 to-[#07090F]/50"
          aria-hidden="true"
        />

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <ParallaxLayer range={-14}>
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
              className="glass-card-strong max-w-3xl rounded-3xl p-7 sm:p-10"
            >
            <span className="inline-flex items-center gap-2 rounded-full border border-amber-400/30 bg-amber-400/10 px-3.5 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-[#E5A93C]">
              About Dlight Travel Mates
            </span>
            <h1 className="mt-4 font-display text-4xl font-extrabold tracking-tight text-charcoal-950 sm:text-5xl">
              Dependable Journeys Across Kerala.
            </h1>
            <p className="mt-4 text-base leading-relaxed text-charcoal-600 sm:text-lg">
              Thoughtfully maintained vehicles, knowledgeable local drivers, and personal trip
              support for families, tourists, corporates, and celebrations.
            </p>
            </motion.div>
          </ParallaxLayer>
        </div>
      </section>

      {/* Company Introduction & Our Story */}
      <section className="py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <ParallaxLayer range={-12} desktopOnly>
              <SectionTitle
                align="left"
                eyebrow="Company Introduction"
                title="Built for Seamless Kerala Road Travel"
              />
              <div className="mt-5 space-y-4 text-sm leading-relaxed text-charcoal-600 sm:text-base">
                <p>
                  <strong className="text-charcoal-900">Dlight Travel Mates</strong> provides passenger vehicles and traveller
                  rentals throughout Kerala, India. From peaceful backwater towns and coastal drives
                  to steep Western Ghats hill stations, we match each trip with a clean, comfortable
                  vehicle and a calm, route-savvy driver.
                </p>
                <p>
                  <strong className="text-charcoal-900">Our Story:</strong> Travelling with family or
                  coordinating group transport should feel exciting rather than stressful. Dlight
                  Travel Mates was envisioned around a straightforward idea: give travellers
                  dependable vehicle options—ranging from Toyota Innova rentals to Force Urbania,
                  17/19/26-seater Force Travellers, and bridal Thar Roxx entries—backed by responsive
                  human communication.
                </p>
              </div>

              <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
                {COMPANY_INFO.metrics.map((m) => (
                  <div
                    key={m.id}
                    className="glass-card rounded-2xl p-5"
                  >
                    <p className="font-display text-2xl font-extrabold text-charcoal-900">
                      {m.value}
                    </p>
                    <p className="mt-1 text-sm font-semibold text-charcoal-800">{m.label}</p>
                    <p className="mt-0.5 text-[11px] text-charcoal-500">{m.note}</p>
                  </div>
                ))}
              </div>
              </ParallaxLayer>
            </div>

            <EditorialReveal className="lg:col-span-6">
              <ParallaxLayer range={18} desktopOnly>
                <Tilt3DCard maxTilt={4} glareOpacity={0.2} className="rounded-3xl">
                  <div className="glass-card overflow-hidden rounded-3xl">
                    <ParallaxImage
                      src={resolveMediaPath(siteSettings.aboutStoryImage)}
                      alt={siteSettings.aboutStoryAlt}
                      className="aspect-[16/10] w-full"
                      range={28}
                    />
                  </div>
                </Tilt3DCard>
              </ParallaxLayer>
            </EditorialReveal>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="border-t border-white/10 bg-[#0B101D]/55 py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            <Tilt3DCard maxTilt={4} glareOpacity={0.2} className="h-full rounded-2xl">
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 'some' }}
                className="glass-card h-full rounded-2xl p-8"
              >
                <div style={{ transform: 'translateZ(20px)' }} className="flex h-12 w-12 items-center justify-center rounded-xl border border-amber-400/25 bg-amber-400/10 text-[#E5A93C]">
                  <Target className="h-6 w-6" />
                </div>
                <h2 style={{ transform: 'translateZ(16px)' }} className="mt-5 font-display text-2xl font-bold text-charcoal-900">
                  Our Mission
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-charcoal-600 sm:text-base">
                  To deliver clean, comfortable, and punctual vehicle rental experiences across Kerala
                  through transparent booking enquiries, attentive drivers, and reliable customer care
                  for every kilometre travelled.
                </p>
              </motion.div>
            </Tilt3DCard>

            <Tilt3DCard maxTilt={4} glareOpacity={0.2} className="h-full rounded-2xl">
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 'some' }}
                transition={{ delay: 0.08 }}
                className="glass-card h-full rounded-2xl p-8"
              >
                <div style={{ transform: 'translateZ(20px)' }} className="flex h-12 w-12 items-center justify-center rounded-xl border border-white/15 bg-white/10 text-white">
                  <Eye className="h-6 w-6" />
                </div>
                <h2 style={{ transform: 'translateZ(16px)' }} className="mt-5 font-display text-2xl font-bold text-charcoal-900">
                  Our Vision
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-charcoal-600 sm:text-base">
                  To become a household name in Kerala road travel—recognized by families, visitors,
                  corporate teams, and wedding planners alike as a travel mate they can trust without
                  hesitation.
                </p>
              </motion.div>
            </Tilt3DCard>
          </div>
        </div>
      </section>

      {/* Our Values */}
      <section className="border-t border-charcoal-200/50 py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionTitle
            eyebrow="Our Principles"
            title="Values That Guide Every Mile"
            description="Every journey relies on preparation, courtesy, and accountability."
          />

          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
            {VALUES.map((val, idx) => {
              const Icon = val.icon;
              return (
                <ParallaxColumn key={val.title} index={idx} speed={14}>
                  <Tilt3DCard maxTilt={5} glareOpacity={0.22} className="h-full rounded-2xl">
                    <div className="glass-card h-full rounded-2xl p-7">
                      <div style={{ transform: 'translateZ(20px)' }} className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand-red text-white shadow-sm">
                        <Icon className="h-6 w-6" />
                      </div>
                      <h3 style={{ transform: 'translateZ(16px)' }} className="mt-5 font-display text-xl font-bold text-charcoal-900">
                        {val.title}
                      </h3>
                      <p className="mt-2.5 text-sm leading-relaxed text-charcoal-600">
                        {val.description}
                      </p>
                    </div>
                  </Tilt3DCard>
                </ParallaxColumn>
              );
            })}
          </div>
        </div>
      </section>

      {/* Why Choose Dlight & Commitment */}
      <section className="border-t border-white/10 bg-[#0B101D]/55 py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionTitle
            eyebrow="Why Choose Dlight"
            title="Our Commitment to Every Customer"
            description="We treat your travel itinerary with care—ensuring clean vehicles, timely arrival, and continuous WhatsApp & phone accessibility."
          />

          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {WHY_CHOOSE_ITEMS.map((item, idx) => {
              const Icon = WHY_ICONS[item.iconName] || ShieldCheck;
              return (
                <ParallaxColumn key={item.id} index={idx} speed={14}>
                  <Tilt3DCard maxTilt={5} glareOpacity={0.22} className="h-full rounded-2xl">
                    <div className="glass-card h-full rounded-2xl p-6">
                      <Icon className="h-6 w-6 text-brand-red" />
                      <h3 style={{ transform: 'translateZ(16px)' }} className="mt-4 font-display text-lg font-bold text-charcoal-900">
                        {item.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-charcoal-600">
                        {item.description}
                      </p>
                    </div>
                  </Tilt3DCard>
                </ParallaxColumn>
              );
            })}
          </div>
        </div>
      </section>

      <CallToAction />
    </>
  );
}

