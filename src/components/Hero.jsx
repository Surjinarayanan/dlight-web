import { useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion, useScroll, useTransform } from 'framer-motion';
import {
  ArrowRight,
  Calendar,
  Car,
  CheckCircle2,
  MapPin,
  Search,
  ShieldCheck,
  Users,
} from 'lucide-react';
import { toast } from 'sonner';
import heroDlightFleet from '../assets/images/hero-dlight-fleet.webp';
import { KERALA_POPULAR_LOCATIONS } from '../data/company';
import { LUXURY_EASE } from '../utils/motion';

const QUICK_VEHICLE_TYPES = [
  { label: 'Force Urbania', category: 'Force Urbania', vehicle: 'Force Urbania' },
  { label: 'Force Traveller 17-Seater', category: 'Tempo Traveller', vehicle: 'Force Traveller 17-Seater' },
  { label: 'Force Traveller 19-Seater', category: 'Tempo Traveller', vehicle: 'Force Traveller 19-Seater' },
  { label: 'Force Traveller 26-Seater', category: 'Tempo Traveller', vehicle: 'Force Traveller 26-Seater' },
  { label: 'Toyota Innova (Rental)', category: 'MUV', vehicle: 'Toyota Innova' },
  { label: 'Maruti Suzuki Swift (Rental)', category: 'Hatchback', vehicle: 'Maruti Suzuki Swift' },
  { label: 'Mahindra Thar Roxx (Bridal)', category: 'Bridal Cars', vehicle: 'Mahindra Thar Roxx' },
];

const HERO_HIGHLIGHTS = [
  'All-Kerala Pickups & Tours',
  'Experienced Local Chauffeurs',
  'Direct WhatsApp Coordination',
];

function getTodayIso() {
  const now = new Date();
  const offsetMs = now.getTimezoneOffset() * 60 * 1000;
  return new Date(now.getTime() - offsetMs).toISOString().split('T')[0];
}

export default function Hero() {
  const navigate = useNavigate();
  const today = getTodayIso();
  const heroVisualRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: heroVisualRef,
    offset: ['start start', 'end start'],
  });
  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '18%']);
  const bgScale = useTransform(scrollYProgress, [0, 1], [1.03, 1.12]);

  const [quickForm, setQuickForm] = useState({
    pickupLocation: '',
    destination: '',
    pickupDate: '',
    returnDate: '',
    selectedVehicle: 'Toyota Innova',
    passengers: '4',
  });

  const handleChange = (field, value) => {
    setQuickForm((prev) => ({ ...prev, [field]: value }));
  };

  const handleFindRide = (e) => {
    e.preventDefault();

    if (
      quickForm.pickupDate &&
      quickForm.returnDate &&
      quickForm.returnDate < quickForm.pickupDate
    ) {
      toast.error('Return date cannot be earlier than your travel date.');
      return;
    }

    const passengerCount = Number(quickForm.passengers);
    if (quickForm.passengers && (Number.isNaN(passengerCount) || passengerCount < 1)) {
      toast.error('Please enter at least 1 passenger.');
      return;
    }

    const chosenOption =
      QUICK_VEHICLE_TYPES.find((item) => item.vehicle === quickForm.selectedVehicle) ||
      QUICK_VEHICLE_TYPES[0];

    navigate('/booking', {
      state: {
        prefill: {
          pickupLocation: quickForm.pickupLocation.trim(),
          destination: quickForm.destination.trim(),
          pickupDate: quickForm.pickupDate,
          returnDate: quickForm.returnDate,
          vehicleCategory: chosenOption.category,
          preferredVehicle: chosenOption.vehicle,
          passengers: quickForm.passengers || '2',
          tripType: quickForm.returnDate ? 'Round Trip' : 'One Way',
        },
      },
    });
  };

  return (
    <section className="relative bg-charcoal-950 pb-14 lg:pb-24">
      {/* Full-width Cinematic Layered Hero */}
      <div
        ref={heroVisualRef}
        className="relative isolate overflow-hidden bg-charcoal-950"
      >
        {/* Layer 0: Full-bleed 4K background at clean low opacity */}
        <motion.img
          src={heroDlightFleet}
          alt=""
          aria-hidden="true"
          style={{ y: bgY, scale: bgScale }}
          className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center opacity-30 sm:opacity-40 will-change-transform"
        />

        {/* Layer 0b: Multi-tiered directional & radial dark luxury scrims */}
        <div
          className="absolute inset-0 bg-gradient-to-r from-charcoal-950/92 via-charcoal-950/58 to-charcoal-950/28"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_72%_44%,_rgba(220,38,38,0.16),_transparent_58%)]"
          aria-hidden="true"
        />
        <div
          className="absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-charcoal-950/75 to-transparent"
          aria-hidden="true"
        />
        <div
          className="absolute inset-x-0 bottom-0 h-44 bg-gradient-to-t from-charcoal-950 via-charcoal-950/75 to-transparent"
          aria-hidden="true"
        />

        <div className="relative mx-auto max-w-7xl px-4 pt-12 pb-22 sm:px-6 sm:pt-16 sm:pb-26 lg:px-8 lg:pt-20 lg:pb-34">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
            {/* Editorial Copy & CTAs */}
            <div className="lg:col-span-5">
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, ease: LUXURY_EASE }}
              >
                <span className="inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-charcoal-900/75 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-white backdrop-blur-md">
                  <span className="relative flex h-2 w-2" aria-hidden="true">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-brand-red opacity-75" />
                    <span className="relative inline-flex h-2 w-2 rounded-full bg-brand-red" />
                  </span>
                  Kerala Travel &amp; Vehicle Rentals
                </span>
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.1, ease: LUXURY_EASE }}
                className="mt-6 font-display text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-[3.35rem] lg:leading-[1.06]"
              >
                Your Journey,{' '}
                <span className="block bg-gradient-to-r from-red-400 via-brand-red to-red-500 bg-clip-text text-transparent">
                  Our Responsibility.
                </span>
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2, ease: LUXURY_EASE }}
                className="mt-5 max-w-lg text-base leading-relaxed text-charcoal-200 sm:text-lg"
              >
                Travel comfortably, explore freely and make every journey memorable with Dlight
                Travel Mates.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.28, ease: LUXURY_EASE }}
                className="mt-8 flex flex-col gap-3.5 sm:flex-row sm:items-center"
              >
                <Link
                  to="/vehicles"
                  className="group inline-flex items-center justify-center gap-2.5 rounded-xl bg-brand-red px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-red-950/40 transition-all duration-200 hover:-translate-y-0.5 hover:bg-brand-red-dark"
                >
                  <span>Explore Our Vehicles</span>
                  <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
                </Link>
                <Link
                  to="/booking"
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/25 bg-white/10 px-6 py-3.5 text-sm font-semibold text-white backdrop-blur-md transition-all duration-200 hover:-translate-y-0.5 hover:bg-white hover:text-charcoal-900"
                >
                  <span>Book Your Journey</span>
                </Link>
              </motion.div>

              {/* Clean factual trust indicators */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.6, delay: 0.38 }}
                className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-2.5 border-t border-white/10 pt-5 text-xs font-medium text-charcoal-200"
              >
                {HERO_HIGHLIGHTS.map((item) => (
                  <div key={item} className="flex items-center gap-1.5">
                    <CheckCircle2 className="h-3.5 w-3.5 text-red-400" />
                    <span>{item}</span>
                  </div>
                ))}
              </motion.div>
            </div>

            {/* Layer 1 & 2: Main 4K Fleet Image in Layered Editorial Overlay */}
            <motion.div
              initial={{ opacity: 0, y: 22, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.7, delay: 0.14, ease: LUXURY_EASE }}
              className="relative lg:col-span-7"
            >
              {/* Soft backlit glow */}
              <div
                className="pointer-events-none absolute -inset-3 rounded-[2rem] bg-gradient-to-tr from-brand-red/20 via-amber-500/10 to-white/10 opacity-75 blur-2xl"
                aria-hidden="true"
              />

              {/* Subtle offset frosted depth plate */}
              <div
                className="pointer-events-none absolute -right-2 -top-2 bottom-2 left-2 hidden rounded-3xl border border-white/10 bg-white/[0.04] backdrop-blur-sm sm:block"
                aria-hidden="true"
              />

              {/* Main unobstructed 4K fleet showcase frame */}
              <div className="group relative overflow-hidden rounded-3xl border border-white/20 bg-charcoal-950 shadow-[0_32px_90px_-15px_rgba(0,0,0,0.85)] ring-1 ring-white/15">
                <div className="aspect-[16/9] w-full overflow-hidden">
                  <img
                    src={heroDlightFleet}
                    alt="Dlight Travel Mates 5-vehicle flagship fleet lineup featuring Force Urbania and Force Travellers in Kerala"
                    className="h-full w-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.025]"
                  />
                </div>
              </div>

              {/* Floating top-right glass badge */}
              <div className="pointer-events-none absolute -top-3.5 right-5 hidden items-center gap-2 rounded-full border border-white/20 bg-charcoal-950/90 px-3.5 py-1.5 text-[11px] font-semibold text-white shadow-xl backdrop-blur-xl sm:inline-flex">
                <ShieldCheck className="h-3.5 w-3.5 text-red-400" />
                <span>Chauffeur-Driven AC Coaches &middot; Kerala</span>
              </div>

              {/* Floating bottom-left layered glass caption card */}
              <div className="relative z-10 mx-4 -mt-5 flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-white/15 bg-charcoal-950/90 px-4 py-2.5 shadow-2xl backdrop-blur-xl sm:mx-6">
                <div className="flex items-center gap-2.5">
                  <span className="h-2 w-2 rounded-full bg-brand-red" />
                  <span className="font-display text-xs font-bold tracking-wide text-white sm:text-sm">
                    Dlight Travel Mates Fleet
                  </span>
                </div>
                <span className="text-[11px] font-medium text-charcoal-200 sm:text-xs">
                  Force Urbania &bull; 17 / 19 / 26-Seater Travellers
                </span>
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Overlapping Glass-Framed Quick Booking Enquiry Panel */}
      <div className="relative z-10 mx-auto -mt-10 max-w-7xl px-4 sm:-mt-14 sm:px-6 lg:-mt-20 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.25, ease: LUXURY_EASE }}
          className="rounded-3xl border border-white/25 bg-white/[0.97] p-5 shadow-[0_28px_70px_-14px_rgba(0,0,0,0.65)] backdrop-blur-xl ring-1 ring-charcoal-200/80 sm:p-6 lg:p-8"
        >
          <div className="mb-5 flex flex-col justify-between gap-2 border-b border-charcoal-100 pb-4 sm:flex-row sm:items-center">
            <div>
              <h2 className="font-display text-lg font-bold text-charcoal-900 sm:text-xl">
                Quick Ride Enquiry
              </h2>
              <p className="text-xs text-charcoal-500 sm:text-sm">
                Select your route and preferred vehicle to pre-fill your booking request
              </p>
            </div>
            <span className="inline-flex w-fit items-center gap-1.5 rounded-full bg-charcoal-100 px-3.5 py-1 text-xs font-semibold text-charcoal-700">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-600" />
              Enquiry-based · Quick WhatsApp quote
            </span>
          </div>

          <form
            onSubmit={handleFindRide}
            className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-12"
          >
            {/* Pickup Location */}
            <div className="lg:col-span-2">
              <label
                htmlFor="hero-pickup"
                className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold text-charcoal-700"
              >
                <MapPin className="h-3.5 w-3.5 text-brand-red" />
                <span>Pickup Location</span>
              </label>
              <input
                id="hero-pickup"
                list="kerala-locations"
                type="text"
                placeholder="e.g. Kochi"
                value={quickForm.pickupLocation}
                onChange={(e) => handleChange('pickupLocation', e.target.value)}
                className="w-full rounded-xl border border-charcoal-200 bg-charcoal-50/70 px-3.5 py-2.5 text-sm text-charcoal-900 transition placeholder:text-charcoal-400 focus:border-brand-red focus:bg-white focus:ring-2 focus:ring-brand-red/15 focus:outline-none"
              />
            </div>

            {/* Destination */}
            <div className="lg:col-span-2">
              <label
                htmlFor="hero-destination"
                className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold text-charcoal-700"
              >
                <MapPin className="h-3.5 w-3.5 text-charcoal-500" />
                <span>Destination</span>
              </label>
              <input
                id="hero-destination"
                list="kerala-locations"
                type="text"
                placeholder="e.g. Munnar"
                value={quickForm.destination}
                onChange={(e) => handleChange('destination', e.target.value)}
                className="w-full rounded-xl border border-charcoal-200 bg-charcoal-50/70 px-3.5 py-2.5 text-sm text-charcoal-900 transition placeholder:text-charcoal-400 focus:border-brand-red focus:bg-white focus:ring-2 focus:ring-brand-red/15 focus:outline-none"
              />
            </div>

            {/* Travel Date */}
            <div className="lg:col-span-2">
              <label
                htmlFor="hero-travel-date"
                className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold text-charcoal-700"
              >
                <Calendar className="h-3.5 w-3.5 text-brand-red" />
                <span>Travel Date</span>
              </label>
              <input
                id="hero-travel-date"
                type="date"
                min={today}
                value={quickForm.pickupDate}
                onChange={(e) => handleChange('pickupDate', e.target.value)}
                className="w-full rounded-xl border border-charcoal-200 bg-charcoal-50/70 px-3 py-2.5 text-sm text-charcoal-900 transition focus:border-brand-red focus:bg-white focus:ring-2 focus:ring-brand-red/15 focus:outline-none"
              />
            </div>

            {/* Return Date */}
            <div className="lg:col-span-2">
              <label
                htmlFor="hero-return-date"
                className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold text-charcoal-700"
              >
                <Calendar className="h-3.5 w-3.5 text-charcoal-500" />
                <span>Return Date</span>
              </label>
              <input
                id="hero-return-date"
                type="date"
                min={quickForm.pickupDate || today}
                value={quickForm.returnDate}
                onChange={(e) => handleChange('returnDate', e.target.value)}
                className="w-full rounded-xl border border-charcoal-200 bg-charcoal-50/70 px-3 py-2.5 text-sm text-charcoal-900 transition focus:border-brand-red focus:bg-white focus:ring-2 focus:ring-brand-red/15 focus:outline-none"
              />
            </div>

            {/* Vehicle Type */}
            <div className="lg:col-span-3">
              <label
                htmlFor="hero-vehicle-type"
                className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold text-charcoal-700"
              >
                <Car className="h-3.5 w-3.5 text-brand-red" />
                <span>Vehicle Type</span>
              </label>
              <select
                id="hero-vehicle-type"
                value={quickForm.selectedVehicle}
                onChange={(e) => handleChange('selectedVehicle', e.target.value)}
                className="w-full rounded-xl border border-charcoal-200 bg-charcoal-50/70 px-3 py-2.5 text-sm text-charcoal-900 transition focus:border-brand-red focus:bg-white focus:ring-2 focus:ring-brand-red/15 focus:outline-none"
              >
                {QUICK_VEHICLE_TYPES.map((item) => (
                  <option key={item.vehicle} value={item.vehicle}>
                    {item.label}
                  </option>
                ))}
              </select>
            </div>

            {/* Passengers */}
            <div className="lg:col-span-1">
              <label
                htmlFor="hero-passengers"
                className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold text-charcoal-700"
              >
                <Users className="h-3.5 w-3.5 text-charcoal-500" />
                <span>Seats</span>
              </label>
              <input
                id="hero-passengers"
                type="number"
                min={1}
                max={26}
                placeholder="4"
                value={quickForm.passengers}
                onChange={(e) => handleChange('passengers', e.target.value)}
                className="w-full rounded-xl border border-charcoal-200 bg-charcoal-50/70 px-3 py-2.5 text-sm text-charcoal-900 transition focus:border-brand-red focus:bg-white focus:ring-2 focus:ring-brand-red/15 focus:outline-none"
              />
            </div>

            {/* Action Row */}
            <div className="sm:col-span-2 lg:col-span-12 flex flex-col items-center justify-between gap-3 pt-1 sm:flex-row">
              <p className="text-xs text-charcoal-500">
                Available across Kochi, Munnar, Alleppey, Wayanad, Thrissur &amp; Trivandrum
              </p>
              <button
                type="submit"
                className="group inline-flex w-full items-center justify-center gap-2 rounded-xl bg-charcoal-900 px-7 py-3 text-sm font-semibold text-white shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-brand-red hover:shadow-md active:translate-y-0 sm:w-auto"
              >
                <Search className="h-4 w-4" />
                <span>Find Your Ride</span>
                <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
              </button>
            </div>
          </form>

          <datalist id="kerala-locations">
            {KERALA_POPULAR_LOCATIONS.map((loc) => (
              <option key={loc} value={loc} />
            ))}
          </datalist>
        </motion.div>
      </div>
    </section>
  );
}
