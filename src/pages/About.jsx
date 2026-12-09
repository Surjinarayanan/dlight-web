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
import CallToAction from '../components/CallToAction';
import {
  EditorialReveal,
  ParallaxImage,
} from '../components/MotionPrimitives';
import keralaHighlandsSuv from '../assets/images/kerala-highlands-suv.webp';
import aboutKeralaJourney from '../assets/images/about-kerala-journey.webp';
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
      <section className="relative overflow-hidden bg-charcoal-950 py-20 sm:py-28">
        <img
          src={keralaHighlandsSuv}
          alt="White SUV cruising through lush misty forest highway in Wayanad, Kerala"
          className="absolute inset-0 h-full w-full object-cover opacity-55"
        />
        <div
          className="absolute inset-0 bg-gradient-to-t from-charcoal-950 via-charcoal-950/65 to-charcoal-950/50"
          aria-hidden="true"
        />

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="max-w-3xl"
          >
            <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3.5 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-red-400 backdrop-blur-sm">
              About Dlight Travel Mates
            </span>
            <h1 className="mt-4 font-display text-4xl font-extrabold tracking-tight text-white sm:text-5xl">
              Dependable Journeys Across Kerala.
            </h1>
            <p className="mt-4 text-base leading-relaxed text-charcoal-200 sm:text-lg">
              Thoughtfully maintained vehicles, knowledgeable local drivers, and personal trip
              support for families, tourists, corporates, and celebrations.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Company Introduction & Our Story */}
      <section className="bg-white py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <SectionTitle
                align="left"
                eyebrow="Company Introduction"
                title="Built for Seamless Kerala Road Travel"
              />
              <div className="mt-5 space-y-4 text-sm leading-relaxed text-charcoal-600 sm:text-base">
                <p>
                  <strong>Dlight Travel Mates</strong> provides passenger vehicles and traveller
                  rentals throughout Kerala, India. From peaceful backwater towns and coastal drives
                  to steep Western Ghats hill stations, we match each trip with a clean, comfortable
                  vehicle and a calm, route-savvy driver.
                </p>
                <p>
                  <strong className="text-charcoal-900">Our Story:</strong> Travelling with family or
                  coordinating group transport should feel exciting rather than stressful. Dlight
                  Travel Mates was envisioned around a straightforward idea: give travellers
                  dependable vehicle options—ranging from Swift and Innova rentals to Force Urbania,
                  17/19/26-seater Force Travellers, and bridal Thar Roxx entries—backed by responsive
                  human communication.
                </p>
              </div>

              <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
                {COMPANY_INFO.metrics.map((m) => (
                  <div
                    key={m.id}
                    className="rounded-2xl border border-charcoal-200 bg-charcoal-50 p-5"
                  >
                    <p className="font-display text-2xl font-extrabold text-charcoal-900">
                      {m.value}
                    </p>
                    <p className="mt-1 text-sm font-semibold text-charcoal-800">{m.label}</p>
                    <p className="mt-0.5 text-[11px] text-charcoal-500">{m.note}</p>
                  </div>
                ))}
              </div>
            </div>

            <EditorialReveal className="lg:col-span-6">
              <div className="overflow-hidden rounded-3xl bg-charcoal-100 shadow-xl ring-1 ring-charcoal-200/80">
                <ParallaxImage
                  src={aboutKeralaJourney}
                  alt="Executive MUV parked at a sunlit Kerala mountain overlook"
                  className="aspect-[16/10] w-full"
                  range={20}
                />
              </div>
            </EditorialReveal>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="bg-charcoal-50 py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="rounded-2xl border border-charcoal-200 bg-white p-8 shadow-sm"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand-red-light text-brand-red">
                <Target className="h-6 w-6" />
              </div>
              <h2 className="mt-5 font-display text-2xl font-bold text-charcoal-900">
                Our Mission
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-charcoal-600 sm:text-base">
                To deliver clean, comfortable, and punctual vehicle rental experiences across Kerala
                through transparent booking enquiries, attentive drivers, and reliable customer care
                for every kilometre travelled.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.08 }}
              className="rounded-2xl border border-charcoal-200 bg-white p-8 shadow-sm"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-charcoal-900 text-white">
                <Eye className="h-6 w-6" />
              </div>
              <h2 className="mt-5 font-display text-2xl font-bold text-charcoal-900">
                Our Vision
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-charcoal-600 sm:text-base">
                To become a household name in Kerala road travel—recognized by families, visitors,
                corporate teams, and wedding planners alike as a travel mate they can trust without
                hesitation.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Our Values */}
      <section className="bg-white py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionTitle
            eyebrow="Our Principles"
            title="Values That Guide Every Mile"
            description="Every journey relies on preparation, courtesy, and accountability."
          />

          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
            {VALUES.map((val) => {
              const Icon = val.icon;
              return (
                <div
                  key={val.title}
                  className="rounded-2xl border border-charcoal-200 bg-charcoal-50/60 p-7"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand-red text-white">
                    <Icon className="h-6 w-6" />
                  </div>
                  <h3 className="mt-5 font-display text-xl font-bold text-charcoal-900">
                    {val.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-charcoal-600">
                    {val.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Why Choose Dlight & Commitment */}
      <section className="bg-charcoal-900 py-16 text-white sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionTitle
            theme="dark"
            eyebrow="Why Choose Dlight"
            title="Our Commitment to Every Customer"
            description="We treat your travel itinerary with care—ensuring clean vehicles, timely arrival, and continuous WhatsApp & phone accessibility."
          />

          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {WHY_CHOOSE_ITEMS.map((item) => {
              const Icon = WHY_ICONS[item.iconName] || ShieldCheck;
              return (
                <div
                  key={item.id}
                  className="rounded-2xl border border-white/10 bg-white/5 p-6"
                >
                  <Icon className="h-6 w-6 text-red-400" />
                  <h3 className="mt-4 font-display text-lg font-bold text-white">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-charcoal-300">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <CallToAction />
    </>
  );
}

