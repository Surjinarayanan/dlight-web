import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowUpRight,
  Briefcase,
  Settings2,
  Snowflake,
  Users,
} from 'lucide-react';
import Tilt3DCard from './Tilt3DCard';
import { LUXURY_EASE } from '../utils/motion';

export default function VehicleCard({ vehicle, index = 0, showTransmission = false }) {
  return (
    <Tilt3DCard maxTilt={6} glareOpacity={0.24} className="h-full rounded-2xl">
      <motion.article
        layout
        initial={{ opacity: 0, y: 22 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-40px' }}
        transition={{ duration: 0.48, delay: Math.min(index * 0.05, 0.25), ease: LUXURY_EASE }}
        className="glass-card group relative flex h-full flex-col overflow-hidden rounded-2xl"
      >
      {/* Vehicle Photograph */}
      <Link
        to={`/vehicles/${vehicle.slug}`}
        className="relative block aspect-[16/10] overflow-hidden bg-charcoal-100"
        aria-label={`View specifications for ${vehicle.name}`}
      >
        <img
          src={vehicle.image}
          alt={`${vehicle.name} — ${vehicle.category} rental vehicle`}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
        />
        <div
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-charcoal-950/35 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
          aria-hidden="true"
        />
        <div className="absolute left-3.5 top-3.5 flex flex-wrap gap-2">
          <span className="rounded-full border border-white/80 bg-white/92 px-3 py-1 text-xs font-bold text-charcoal-900 shadow-sm backdrop-blur-md">
            {vehicle.category}
          </span>
        </div>
      </Link>

      {/* Card Content */}
      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <div className="flex items-start justify-between gap-2">
          <div>
            <Link
              to={`/vehicles/${vehicle.slug}`}
              className="font-display text-lg font-bold text-charcoal-900 transition-colors hover:text-brand-red sm:text-xl"
            >
              {vehicle.name}
            </Link>
            <p className="mt-0.5 text-xs font-medium text-charcoal-500">
              {vehicle.sampleModelHint}
            </p>
          </div>
        </div>

        <p className="mt-3 text-sm leading-relaxed text-charcoal-600 line-clamp-2">
          {vehicle.shortDescription}
        </p>

        {/* Specs Grid */}
        <dl className="mt-5 grid grid-cols-1 gap-2.5 rounded-xl border border-slate-200/90 bg-slate-100/75 p-3.5 text-xs text-charcoal-700">
          <div className="flex items-center gap-2.5">
            <Users className="h-4 w-4 shrink-0 text-brand-red" />
            <dt className="sr-only">Passenger capacity</dt>
            <dd className="font-medium">{vehicle.seats}</dd>
          </div>
          <div className="flex items-center gap-2.5">
            <Briefcase className="h-4 w-4 shrink-0 text-brand-red" />
            <dt className="sr-only">Luggage capacity</dt>
            <dd className="font-medium">{vehicle.luggage}</dd>
          </div>
          <div className="flex items-center gap-2.5">
            <Snowflake className="h-4 w-4 shrink-0 text-brand-red" />
            <dt className="sr-only">Air conditioning</dt>
            <dd className="font-medium">{vehicle.ac}</dd>
          </div>
          {showTransmission && vehicle.transmission && (
            <div className="flex items-center gap-2.5">
              <Settings2 className="h-4 w-4 shrink-0 text-brand-red" />
              <dt className="sr-only">Transmission</dt>
              <dd className="font-medium">{vehicle.transmission}</dd>
            </div>
          )}
        </dl>

        {/* Actions */}
        <div className="mt-5 flex items-center gap-2.5 pt-1">
          <Link
            to={`/vehicles/${vehicle.slug}`}
            className="glass-btn-secondary inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl px-3.5 py-2.5 text-sm font-semibold"
          >
            <span>Details</span>
            <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>

          <Link
            to="/booking"
            state={{
              prefill: {
                vehicleCategory: vehicle.filterCategory,
                preferredVehicle: vehicle.name,
              },
            }}
            className="inline-flex flex-1 items-center justify-center rounded-xl bg-brand-red px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition-all duration-200 hover:bg-brand-red-dark"
          >
            Enquire Now
          </Link>
        </div>
      </div>
      </motion.article>
    </Tilt3DCard>
  );
}
